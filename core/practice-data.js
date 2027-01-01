// Internal catalog shared by the SDK, server and build tools. Never cache learner input here.
import { check, grade } from './index.js';
import { courses } from './catalog.js';
import { practiceDirectory } from './practice.js';
import { makePhysicsBank } from './physics.js';
import { makeChemistryBank } from './chemistry.js';
import { makeMathsBank } from './maths.js';
import { makeBiologyBank } from './biology.js';

const factories = {
  Physics: makePhysicsBank, Chemistry: makeChemistryBank,
  Mathematics: makeMathsBank, Biology: makeBiologyBank
};
const banks = Object.create(null);
const directories = new Map();

export function bankFor(subject) {
  return banks[subject] ??= factories[subject](courses);
}

export function directoryFor(course) {
  if (!directories.has(course.exam)) {
    for (const subject of course.subjects) bankFor(subject);
    const directory = practiceDirectory(course, banks);
    // grade() needs the questions themselves. Keep this index scoped to the exam.
    const byId = new Map();
    for (const { target } of directory.sets) {
      for (const q of target.questions) byId.set(q.id, q);
    }
    directories.set(course.exam, { ...directory, byId });
  }
  return directories.get(course.exam);
}

// Keep lookup failures distinct from invalid filters without coupling the SDK to HTTP.
export class PracticeLookupError extends Error {}

// Use the same canonical grading path for submission and historical analysis.
export function gradePractice(course, answers) {
  check(Array.isArray(answers) && answers.length > 0 && answers.length <= 250, 'Choose 1–250 questions.');
  // Reject holes too. Array.map would silently skip them when grading.
  for (const row of answers) {
    check(typeof row?.id === 'string', 'Each response needs a question ID.');
    check(row.seconds !== null, 'Invalid duration.');
  }
  return grade([], course.exam, answers, directoryFor(course));
}
