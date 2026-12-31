import test from 'node:test';
import assert from 'node:assert/strict';
import { Script } from 'node:vm';
import { courses } from 'abhyas-nest/courses';
import { makePhysicsBank } from 'abhyas-nest/physics';
import { grade, summarize } from 'abhyas-nest';
import { createPractice } from 'abhyas-nest/sdk';
import { practiceDirectory } from 'abhyas-nest/practice';
import { chemistry, maths, biology, buildSdkExample } from '../tools/build.js';

const physics = makePhysicsBank(courses);
const current = physics.index.get('current');
const hard = current.questions.filter(q => q.difficulty === 'Hard');
const perfect = hard.map(q => ({ id: q.id, answer: q.key }));
const mixed = hard.map((q, i) => ({ id: q.id, answer: [0, 0, null][i] }));

test('v0.4 public exports preserve NEET Current electricity IDs, options and practice scores', () => {
  assert.equal(current.paths.neet.title, 'Current electricity');
  assert.deepEqual(hard.map(q => q.id), ['p04-current-08', 'p04-current-09', 'p04-current-10']);
  assert.deepEqual(hard.map(q => q.options), [
    ['2.25', '2.5', '3.75', '1.5'],
    ['122.222', '80.2083', '40.1042', '55'],
    ['(42, 4)', '(30, 6)', '(12, 6)', '(18, 10)']
  ]);
  for (const [answers, score] of [[perfect, 12], [mixed, 3]]) {
    const result = summarize(grade([], 'neet', answers, physics));
    assert.equal(result.score, score);
    assert.equal(result.max, 12);
  }
});

const neet = createPractice('neet');
const jee = createPractice('jee');
const advanced = createPractice('advanced');
const target = { subject: 'Physics', targetId: 'current' };

test('SDK discovery, selection and worked review agree with v0.4 public modules', () => {
  const [set] = neet.findSets({ subject: 'Physics', query: 'CURRENT electricity', limit: 1 });
  assert.equal(set.targetId, 'current');
  const questions = neet.getQuestions(set, { difficulty: 'Hard' });
  assert.deepEqual(questions.map(q => q.id), hard.map(q => q.id));
  assert.deepEqual(questions.map(q => q.options), hard.map(q => q.options));
  for (const answers of [perfect, mixed]) {
    const result = neet.submit(answers);
    const grades = grade([], 'neet', answers, physics);
    assert.equal(result.exam, 'neet');
    assert.deepEqual(result.summary, summarize(grades));
    assert.deepEqual(result.items, grades.map((row, i) => ({
      ...questions[i], ...row, key: hard[i].key, solution: hard[i].solution
    })));
  }
});

test('every SDK question and retry matches its exam path, including planner extras', () => {
  const banks = { Physics: physics, Chemistry: chemistry, Mathematics: maths, Biology: biology };
  const seen = new Set();
  for (const [api, count] of [[jee, 375], [advanced, 375], [neet, 856]]) {
    const course = courses[api.exam];
    assert.deepEqual(api.listSubjects(), course.subjects);
    const expected = practiceDirectory(course, banks).sets;
    const sets = api.findSets();
    assert.equal(sets.length, count);
    assert.equal(sets.filter(s => s.scope === 'Planner extra').length, api === neet ? 87 : 0);
    for (const [i, set] of sets.entries()) {
      const entry = expected[i];
      assert.deepEqual(set, {
        exam: api.exam, subject: entry.subject, targetId: entry.target.id,
        nodeId: entry.nodeId, chapter: entry.chapter, title: entry.title, scope: entry.scope,
        branch: entry.target.branch ?? null, questionCount: 10
      });
      const questions = api.getQuestions(set);
      assert.equal(questions.length, 10);
      for (const [j, q] of questions.entries()) {
        const original = entry.target.questions[j];
        // The complete public shape excludes keys, solutions, raw targets and other exam paths.
        assert.deepEqual(q, {
          exam: api.exam, subject: set.subject, targetId: set.targetId, topic: set.title,
          id: original.id, difficulty: original.difficulty, prompt: original.prompt, options: original.options
        });
        assert.deepEqual(api.setForQuestion(q.id), set);
        seen.add(q.id);
      }
      const result = api.submit(entry.target.questions.map(q => ({ id: q.id, answer: q.key })));
      assert.equal(result.summary.score, 40);
      assert.ok(result.items.every(q => q.topic === set.title && q.targetId === set.targetId && q.solution));
    }
  }
  assert.equal(seen.size, 10520);
});

test('shared IDs use the selected exam title and chapter, even during grading', () => {
  const shared = 'p04-t01-01-01';
  const [main, medical] = [jee, neet].map(api => api.setForQuestion(shared));
  assert.equal(main.title, 'Physical quantities');
  assert.equal(medical.title, 'Physical quantities and their units');
  assert.equal(jee.setForQuestion('m04-t41-09-01').nodeId, 'limits');
  assert.equal(advanced.setForQuestion('m04-t41-09-01').nodeId, 'functions');
  assert.throws(() => neet.getQuestions(main), /another exam/);
  for (const [api, set] of [[jee, main], [neet, medical]]) {
    const [q] = api.getQuestions(set);
    assert.equal(q.topic, set.title);
    assert.equal(api.submit([{ id: shared, answer: null }]).items[0].topic, set.title);
  }
});

test('equal titles resolve to distinct chapters and retry sets by question ID', () => {
  const sets = advanced.findSets({ query: 'tangents and normals', subject: 'Mathematics', limit: 2 });
  assert.deepEqual(sets.map(s => [s.targetId, s.chapter]), [
    ['t45-04', 'Circles'], ['t60-01', 'Applications of derivatives']
  ]);
  for (const set of sets) {
    const qs = advanced.getQuestions(set);
    const attempt = advanced.submit([{ id: qs[5].id, answer: null }]);
    const retry = advanced.setForQuestion(attempt.items[0].id);
    assert.deepEqual(advanced.getQuestions(retry), qs);
  }
});

test('filters apply before limits, preserve order and never pad short results', () => {
  assert.equal(neet.findSets({ query: '  ' }).length, 856);
  assert.equal(neet.findSets({ subject: 'Biology', limit: 500 }).length, 326);
  assert.deepEqual(neet.findSets({ query: 'dosage compensation', subject: 'Physics' }), []);
  const [extra] = neet.findSets({ query: 'dosage compensation', subject: 'Biology' });
  assert.equal(extra.scope, 'Planner extra');
  assert.equal(extra.targetId, 'px-genetics-11');
  const all = neet.getQuestions(target);
  assert.deepEqual(neet.getQuestions(target, { limit: 2 }), all.slice(0, 2));
  assert.deepEqual(neet.getQuestions(target, { difficulty: 'Easy' }), all.slice(0, 4));
  assert.deepEqual(neet.getQuestions(target, { difficulty: 'Medium', limit: 2 }), all.slice(4, 6));
  assert.deepEqual(neet.getQuestions(target, { difficulty: 'Hard', limit: 100 }), all.slice(7));
});

test('reject invalid exams, subjects, targets and filters without broadening the selection', () => {
  for (const exam of [undefined, 'NEET', 'toString', '__proto__', ['jee']]) {
    assert.throws(() => createPractice(exam), /jee, advanced or neet/);
  }
  for (const [api, subject] of [[jee, 'Biology'], [advanced, 'Biology'], [neet, 'Mathematics'], [neet, 'All']]) {
    assert.throws(() => api.findSets({ subject }), /subject/);
    assert.throws(() => api.getQuestions({ subject, targetId: 'current' }), /subject/);
  }
  for (const targetId of ['missing', 'n-fluid-08', 'mole', null, undefined, 'constructor']) {
    assert.throws(() => jee.getQuestions({ subject: 'Physics', targetId }), /targetId/);
  }
  assert.throws(() => neet.getQuestions(), /subject and targetId/);
  assert.throws(() => neet.findSets({ query: 0 }), /query/);
  assert.throws(() => neet.getQuestions(target, { difficulty: 'hard' }), /difficulty/);
  for (const filters of [null, [], 'x', { typo: 1 }]) {
    assert.throws(() => neet.findSets(filters), /filter/);
    assert.throws(() => neet.getQuestions(target, filters), /filter/);
  }
  for (const limit of [0, -1, 1.5, '1', null, NaN, Infinity, 2 ** 53]) {
    assert.throws(() => neet.findSets({ limit }), /limit/);
    assert.throws(() => neet.getQuestions(target, { limit }), /limit/);
  }
});

test('reject malformed, duplicate, unknown and out-of-track responses', () => {
  for (const id of ['missing', 'phy-motion-1', 'p04-n-fluid-08-01', 'b04-flower-01']) {
    assert.throws(() => jee.setForQuestion(id), /Unknown question/);
    assert.throws(() => jee.submit([{ id, answer: null }]), /Unknown/);
  }
  const [row] = mixed;
  assert.throws(() => neet.submit([row, row]), /repeated/);
  for (const rows of [null, [], new Array(251).fill(row)]) assert.throws(() => neet.submit(rows), /1–250/);
  for (const rows of [[null], [{}], new Array(1)]) assert.throws(() => neet.submit(rows), /ID/);
  for (const answer of [undefined, '0', -1, 4, true, 1.5]) {
    assert.throws(() => neet.submit([{ ...row, answer }]), /option index/);
  }
  for (const seconds of [null, -1, 1.5, 86401]) {
    assert.throws(() => neet.submit([{ ...row, seconds }]), /duration/);
  }
});

test('public data is detached, mixed submissions preserve order and skips are explicit', () => {
  const [first] = neet.getQuestions(target);
  const other = neet.getQuestions({ subject: 'Biology', targetId: 'flower' })[0];
  const answers = [{ id: other.id, answer: null, seconds: 8 }, { id: first.id, answer: null }];
  const { items, summary } = neet.submit(answers);
  assert.equal(summary.accuracy, null);
  assert.equal(summary.seconds, 8);
  assert.deepEqual(items.map(q => q.id), answers.map(a => a.id));
  first.options.reverse();
  items[1].options[0] = 'edited';
  const set = neet.setForQuestion(first.id);
  set.title = 'edited';
  neet.listSubjects().pop();
  const fresh = createPractice('neet');
  assert.deepEqual(fresh.listSubjects(), ['Physics', 'Chemistry', 'Biology']);
  assert.equal(fresh.setForQuestion(first.id).title, 'Current electricity');
  assert.deepEqual(fresh.getQuestions(target)[0].options, current.questions[0].options);
});

test('standalone example embeds the SDK and catalog without external imports or Node services', () => {
  const html = buildSdkExample();
  assert.doesNotMatch(html, /<script[^>]+src=|<link[^>]+href=|node:fs|node:sqlite|\bfetch\s*\(/i);
  const [, script] = html.match(/<script type="module">([^]*?)<\/script>/);
  new Script(script); // A dangling ESM import or duplicate binding fails here.
  assert.match(script, /function createPractice\(exam\)/);
  assert.match(script, /const courses = attachSubtopics/);
  assert.match(html, /MIT License/);
});
