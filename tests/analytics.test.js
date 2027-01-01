import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createPractice } from 'abhyas-nest/sdk';
import { dayOf, grade, reviewQueue, newState, validateState } from 'abhyas-nest';
import { courses } from 'abhyas-nest/courses';
import { mistakeReport, planDefaults, weeklyPlan } from 'abhyas-nest/planner';
import { studyPath } from 'abhyas-nest/syllabus';
import { drafts, starter } from '../tools/build.js';

const now = Date.parse('2026-12-31T10:00:00+05:30');
const day = 86400000;
const start = Date.parse('2026-12-31T00:00:00+05:30');
const neet = createPractice('neet');
const row = (answer, extras = {}) => ({ id: 'p04-current-09', answer, ...extras });
const entry = (uid, at, ...answers) => ({ uid, at, answers });

for (const [exam, extra] of [['jee', 'c04-mole-01'], ['advanced', 'm04-t60-01-01'], ['neet', 'b04-flower-01']]) {
  test(exam + ' SDK report, queue and full plan agree with the original v1 engine', () => {
    const course = courses[exam];
    const sdk = createPractice(exam);
    const attempts = [
      entry('first', now - 8 * day, row(1), { id: extra, answer: null }),
      entry('second', now - day, row(0, { reason: 'Calculation', seconds: 40 }), { id: 'p04-current-10', answer: null }),
      entry('third', now, row(1), { id: extra, answer: null })
    ];
    const settings = { minutes: 30, weekdays: [1, 3, 5], target: 'current' };
    const state = newState();
    state.planner = { [exam]: { ...planDefaults(), ...settings } };
    state.history = attempts.map(({ uid, at, answers }) => {
      const items = grade(starter.questions, exam, answers, drafts);
      if (uid === 'second') items[0].reason = 'Calculation';
      return { exam, uid, at, items, name: 'Synthetic practice', kind: 'practice' };
    });
    validateState(state, starter.questions, drafts);
    const input = { now, attempts: [...attempts].reverse(), settings, days: 7 };
    const copy = structuredClone(input);
    const result = sdk.analyze(input);
    assert.deepEqual(result.report, mistakeReport(state, course, now, 7));
    assert.deepEqual(result.reviews, reviewQueue(state.history, exam, now));
    assert.deepEqual(result.plan, weeklyPlan(state, course, now));
    assert.equal(result.report.summary.score, 3);
    assert.equal(result.report.previous.n, 2);
    assert.equal(result.report.topics.find(t => t.nodeId === 'current').medianSeconds, 40);
    assert.equal(result.plan.dates.length, 7);
    assert.ok(result.plan.dates.every(d => d.minutes <= (d.active ? settings.minutes : 0)));
    assert.deepEqual(result.plan.dates[0].tasks, []); // Thursday is a rest day.
    assert.doesNotMatch(JSON.stringify(result), /"solution":|"options":|"prompt":|"key":[0-3]/);
    result.plan.settings.weekdays.pop();
    result.report.summary.n = -1;
    assert.deepEqual(input, copy);
    assert.deepEqual(sdk.analyze(input).plan, weeklyPlan(state, course, now));
    assert.equal(sdk.analyze({ now, attempts: [] }).report.summary.n, 0);
  });
}

test('India midnight, prior window and future cutoff apply consistently', () => {
  const attempts = [
    entry('prior', start - 6 * day - 1, row(1)),
    entry('first', start - 6 * day, row(0, { seconds: 81, reason: 'Calculation' })),
    entry('second', now, row(null, { reason: 'Time pressure', seconds: 51 })),
    entry('future', now + 1, row(1))
  ];
  const { report, reviews, plan } = neet.analyze({ now, attempts, days: 7 });
  assert.equal(report.today, dayOf(start));
  assert.equal(report.summary.n, 2);
  assert.equal(report.previous.n, 1);
  assert.equal(report.accuracyChange, -100);
  assert.equal(report.repeated, 1);
  assert.equal(report.topics[0].lastMiss.uid, 'second');
  assert.equal(report.topics[0].medianSeconds, 66);
  assert.deepEqual(report.reasons.map(r => [r.name, r.gap]), [['Calculation', 5], ['Time pressure', 4]]);
  assert.equal(reviews[0].misses, 2);
  assert.equal(reviews[0].due, dayOf(now));
  assert.equal(plan.dates[0].tasks[0].kind, 'retry');
  const month = neet.analyze({ now, attempts });
  assert.equal(month.report.days, 30);
  assert.equal(month.report.summary.n, 3);
  assert.deepEqual(month.plan, plan);
  assert.deepEqual(month.reviews, reviews);
});

test('miss, early retry, 1/3/7 day reviews, retirement and reset follow the original schedule', () => {
  const attempts = [entry('miss', now, row(0)), entry('retry', now, row(1))];
  const at = offset => neet.analyze({ attempts, now: now + offset * day });
  assert.equal(at(0).reviews[0].inDays, 1);
  assert.equal(at(0).plan.dates[1].tasks[0].kind, 'retry');
  attempts.push(entry('early', now + 1, row(1)));
  assert.equal(at(1).reviews[0].stage, 1);
  attempts.push(entry('second', now + day, row(1)));
  assert.equal(at(1).reviews[0].inDays, 3);
  attempts.push(entry('third', now + 4 * day, row(1)));
  assert.equal(at(4).reviews[0].inDays, 7);
  assert.equal(at(4).plan.remainingReviews, 1);
  const reset = neet.analyze({ now: now + 5 * day, attempts: [...attempts, entry('again', now + 5 * day, row(null))] });
  assert.equal(reset.reviews[0].stage, 0);
  assert.equal(reset.reviews[0].inDays, 0);
  attempts.push(entry('last', now + 11 * day, row(1)));
  assert.deepEqual(at(11).reviews, []);
});

test('empty history respects selected focus and checked prerequisites without inventing accuracy', () => {
  const course = courses.neet;
  const path = studyPath(course, 'current');
  const focus = path.at(-1).subtopics[0].id;
  const settings = { target: 'current', focus, minutes: 15 };
  const syllabus = Object.fromEntries(path.slice(0, -1).map(n => [n.id, n.skills]));
  const input = { attempts: [], now, settings, syllabus };
  const { report, plan } = neet.analyze(input);
  assert.equal(report.summary.accuracy, null);
  assert.equal(report.accuracyChange, null);
  assert.equal(plan.dates[0].tasks[0].subtopicId, focus);
  const checked = neet.analyze({ ...input, subtopics: [focus] });
  assert.equal(checked.plan.dates[0].tasks[0].subtopicId, undefined);
});

test('old misses stay due and equal titles preserve the underlying question IDs for retry', () => {
  const sdk = createPractice('advanced');
  const ids = ['m04-t45-04-01', 'm04-t60-01-01'];
  const attempts = [entry('past', now - 90 * day, ...ids.map(id => ({ id, answer: null })))];
  const { report, reviews, plan } = sdk.analyze({ attempts, now });
  assert.equal(report.summary.n, 0);
  assert.deepEqual(reviews.map(r => r.inDays), [-90, -90]);
  const refs = plan.dates[0].tasks[0].refs;
  assert.deepEqual(refs.map(r => sdk.setForQuestion(r.id).targetId), ['t45-04', 't60-01']);
});

test('reject invalid history, fabricated grades, wrong exams and invalid settings', () => {
  const session = entry('session', now, row(1));
  const analyze = options => neet.analyze({ now, attempts: [], ...options });
  for (const attempts of [
    null, {}, [null], [session, session], [{ ...session, exam: 'jee' }], [entry('X', now, row(1))],
    [entry('a', -1, row(1))], [entry('a', now)], [entry('a', now, row(1), row(0))],
    [entry('a', now, row('0'))], [entry('a', now, row(1, { status: 'correct' }))],
    [entry('a', now, row(1, { id: 'm04-t45-04-01' }))], [entry('a', now, row(1, { reason: 'invalid' }))],
    [entry('a', now, row(null, { seconds: null }))]
  ]) assert.throws(() => analyze({ attempts }));
  for (const options of [
    { days: 8 }, { now: NaN }, { now: 'today' }, { settings: null }, { settings: { minutes: 16 } },
    { settings: { target: 'circle' } }, { settings: { focus: 'missing' } }, { settings: { weekdays: [0, 0] } },
    { settings: { completed: [] } }, { syllabus: { current: ['made up'] } }, { subtopics: ['missing'] },
    { history: [] }
  ]) assert.throws(() => analyze(options));
});
