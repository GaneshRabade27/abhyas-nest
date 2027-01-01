import { check, reasons, reviewQueue } from './index.js';
import { gradePractice } from './practice-data.js';
import { planDefaults, mistakeReport, weeklyPlan } from './planner.js';
import { validateProgress } from './syllabus.js';

function fields(value, allowed, label) {
  check(value && typeof value === 'object' && !Array.isArray(value), 'Expected a ' + label + ' object.');
  for (const key of Object.keys(value)) {
    check(allowed.includes(key), 'Unknown ' + label + ' field "' + key + '".');
  }
}

function checkTime(value, label) {
  check(Number.isSafeInteger(value) && value > 0 && value < 8640000000000000,
    'Supply ' + label + ' as a positive timestamp in milliseconds.');
}

function practiceHistory(course, attempts, now) {
  check(Array.isArray(attempts), 'Supply an attempts array.');
  const ids = new Set();
  const history = [];
  for (const attempt of attempts) {
    fields(attempt, ['uid', 'at', 'exam', 'answers'], 'practice attempt');
    const { uid, at, exam = course.exam, answers } = attempt;
    check(exam === course.exam, 'Attempt belongs to another exam.');
    check(typeof uid === 'string' && /^[a-z0-9-]{1,64}$/.test(uid) && !ids.has(uid),
      'Invalid or duplicate attempt uid.');
    ids.add(uid);
    checkTime(at, 'at');
    const items = gradePractice(course, answers);
    for (const [i, row] of answers.entries()) {
      fields(row, ['id', 'answer', 'seconds', 'reason'], 'response');
      if (row.reason !== undefined) {
        check(reasons.includes(row.reason), 'Unknown mistake reason.');
        if (items[i].status !== 'correct') items[i].reason = row.reason;
      }
    }
    // reviewQueue consumes events in order and does not apply its own as-of cutoff.
    if (at <= now) history.push({ uid, at, exam, kind: 'practice', items });
  }
  return history.sort((a, b) => a.at - b.at);
}

// No persisted state, submitted grades, answer keys or profile lookups are needed.
export function analyzePractice(course, input) {
  fields(input, ['attempts', 'now', 'days', 'settings', 'syllabus', 'subtopics'], 'study request');
  const { attempts, now = Date.now(), days = 30, settings = {}, syllabus = {}, subtopics = [] } = input;
  checkTime(now, 'now');
  check(days === 7 || days === 30, 'Choose a 7 or 30 day window.');
  fields(settings, ['minutes', 'weekdays', 'target', 'focus'], 'planner settings');
  const { exam } = course;
  const preferences = { ...planDefaults(), ...settings };
  // Return a detached settings array. Materialize sparse entries before validation.
  if (Array.isArray(preferences.weekdays)) preferences.weekdays = [...preferences.weekdays];
  const state = {
    syllabus: { [exam]: syllabus },
    subtopics: { [exam]: subtopics },
    planner: { [exam]: preferences }
  };
  validateProgress(state, { [exam]: course });
  state.history = practiceHistory(course, attempts, now);
  return {
    exam,
    report: mistakeReport(state, course, now, days),
    reviews: reviewQueue(state.history, exam, now),
    plan: weeklyPlan(state, course, now)
  };
}
