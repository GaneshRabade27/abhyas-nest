import { courses } from '../core/catalog.js';
import { check, tracks } from '../core/index.js';
import { createPractice } from '../core/sdk.js';
import { readJson, RequestError } from './request.js';

const practices = new Map(Object.keys(courses).map(exam => [exam, createPractice(exam)]));

function requireMethod(req, method) {
  if (req.method !== method) throw new RequestError(405, 'Use ' + method + ' for this route.', method);
}

function filters(params, allowed) {
  const values = Object.create(null);
  for (const [key, value] of params) {
    check(allowed.includes(key), 'Unknown query parameter "' + key + '".');
    check(!Object.hasOwn(values, key), 'Repeated query parameter "' + key + '".');
    if (key === 'limit' || key === 'offset') {
      const number = Number(value);
      check(/^(0|[1-9][0-9]*)$/.test(value) && Number.isSafeInteger(number) && (key === 'offset' || number > 0),
        key === 'limit' ? 'Use a positive integer for limit.' : 'Use a non-negative integer for offset.');
      values[key] = number;
    } else {
      values[key] = value;
    }
  }
  return values;
}

// The caller enforces the same host and origin rules as the student app.
// These routes never open or update a profile, even if a browser sends a cookie.
export async function practiceRequest(req) {
  const { pathname, searchParams } = new URL(req.url, 'http://localhost');
  if (pathname === '/api/v1/practice') {
    requireMethod(req, 'GET');
    filters(searchParams, []);
    return {
      exams: Array.from(practices, ([exam, practice]) => {
        const { sourceYear, targetYear, provisional } = courses[exam];
        return { exam, name: tracks[exam], subjects: practice.listSubjects(), sourceYear, targetYear, provisional };
      })
    };
  }

  const match = /^\/api\/v1\/practice\/([a-z]+)\/(sets|questions|grade|analytics)(?:\/([a-z0-9._-]+))?$/.exec(pathname);
  if (!match) throw new RequestError(404, 'Unknown practice route.');
  const [, exam, resource, id] = match;
  const practice = practices.get(exam);
  if (!practice) throw new RequestError(404, 'Unknown exam. Choose jee, advanced or neet.');
  if (id && resource !== 'questions') throw new RequestError(404, 'Unknown practice route.');
  requireMethod(req, resource === 'grade' || resource === 'analytics' ? 'POST' : 'GET');

  if (resource === 'sets') {
    const { offset = 0, limit, ...search } = filters(searchParams, ['subject', 'query', 'limit', 'offset']);
    const matches = practice.findSets(search);
    const sets = matches.slice(offset, limit === undefined ? undefined : offset + limit);
    const end = offset + sets.length;
    return { exam, total: matches.length, offset, nextOffset: end < matches.length ? end : null, sets };
  }

  if (resource === 'questions') {
    if (id) {
      filters(searchParams, []);
      const set = practice.setForQuestion(id);
      const question = practice.getQuestions(set).find(q => q.id === id);
      return { set, question };
    }
    const { subject, targetId, ...selection } = filters(searchParams, ['subject', 'targetId', 'difficulty', 'limit']);
    check(subject && targetId, 'Supply subject and targetId from a practice set.');
    const questions = practice.getQuestions({ subject, targetId }, selection);
    return { exam, subject, targetId, questions };
  }

  filters(searchParams, []);
  const body = await readJson(req);
  if (resource === 'analytics') return practice.analyze(body);
  check(Array.isArray(body?.answers) && Object.keys(body).length === 1, 'Supply a JSON object with only an answers array.');
  return practice.submit(body.answers);
}
