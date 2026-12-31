// Browser-safe, synchronous practice. Only the generated content is cached.
import { courses } from './catalog.js';
import { check, grade, summarize } from './index.js';
import { findPracticeSets } from './practice.js';
import { bankFor, directoryFor, PracticeLookupError } from './practice-data.js';

function checkFilters(filters, allowed) {
  check(filters && typeof filters === 'object' && !Array.isArray(filters), 'Expected a filter object.');
  for (const key of Object.keys(filters)) {
    check(allowed.includes(key), 'Unknown filter "' + key + '". Use ' + allowed.join(', ') + '.');
  }
  const { limit } = filters;
  check(limit === undefined || (Number.isSafeInteger(limit) && limit > 0),
    'Use a positive integer for limit.');
}

export function createPractice(exam) {
  check(typeof exam === 'string' && Object.hasOwn(courses, exam), 'Choose jee, advanced or neet.');
  const course = courses[exam];
  function checkSubject(subject) {
    check(course.subjects.includes(subject), 'Invalid subject for ' + exam + '. Choose ' + course.subjects.join(', ') + '.');
  }

  // Project public fields explicitly. A directory entry holds the full bank, including keys.
  function describe({ subject, nodeId, chapter, title, scope, target }) {
    return {
      exam, subject, targetId: target.id, nodeId, chapter, title, scope,
      branch: target.branch ?? null, questionCount: target.questions.length
    };
  }
  function question(q, targetId) {
    return {
      exam, subject: q.subject, targetId, topic: q.paths[exam].title,
      id: q.id, difficulty: q.difficulty, prompt: q.prompt, options: [...q.options]
    };
  }

  function findSets(filters = {}) {
    checkFilters(filters, ['subject', 'query', 'limit']);
    const { subject, query = '', limit } = filters;
    if (subject !== undefined) checkSubject(subject);
    check(typeof query === 'string', 'Use text for the search query.');
    const directory = directoryFor(course);
    const matches = query.trim()
      ? findPracticeSets(directory, query, subject)
      : directory.sets.filter(entry => !subject || entry.subject === subject);
    return matches.slice(0, limit).map(describe);
  }

  function getQuestions(set, filters = {}) {
    check(set && typeof set === 'object' && !Array.isArray(set), 'Supply a set with subject and targetId.');
    check(set.exam === undefined || set.exam === exam, 'This set belongs to another exam.');
    const { subject, targetId } = set;
    checkSubject(subject);
    checkFilters(filters, ['difficulty', 'limit']);
    const { difficulty, limit } = filters;
    check(difficulty === undefined || ['Easy', 'Medium', 'Hard'].includes(difficulty),
      'Choose Easy, Medium or Hard for difficulty.');
    const target = bankFor(subject).index.get(targetId);
    if (!target?.paths[exam]) throw new PracticeLookupError('Unknown targetId for ' + exam + ' ' + subject + '.');
    return target.questions.filter(q => !difficulty || q.difficulty === difficulty)
      .slice(0, limit).map(q => question(q, target.id));
  }

  function setForQuestion(id) {
    const entry = directoryFor(course).byQuestion.get(id);
    if (!entry) throw new PracticeLookupError('Unknown question ID for ' + exam + '.');
    return describe(entry);
  }

  function submit(answers) {
    check(Array.isArray(answers) && answers.length > 0 && answers.length <= 250, 'Choose 1–250 questions.');
    // Reject holes too. Array.map would silently skip them when grading.
    for (const row of answers) {
      check(typeof row?.id === 'string', 'Each response needs a question ID.');
      check(row.seconds !== null, 'Invalid duration.');
    }
    const directory = directoryFor(course);
    const grades = grade([], exam, answers, directory);
    const items = grades.map(item => {
      const q = directory.byId.get(item.id);
      const { target } = directory.byQuestion.get(item.id);
      return { ...question(q, target.id), ...item, key: q.key, solution: q.solution };
    });
    return { exam, items, summary: summarize(grades) };
  }

  return { exam, listSubjects: () => [...course.subjects], findSets, getQuestions, setForQuestion, submit };
}
