import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { get } from 'node:http';
import pack from '../examples/teacher-pack.json' with { type: 'json' };
import spec from '../docs/practice.openapi.json' with { type: 'json' };
import { createPractice } from 'abhyas-nest/sdk';
import { makeServer } from '../server.js';

let server, origin;
const path = '/api/v1/practice';
before(async () => {
  server = makeServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
});
after(() => new Promise(resolve => server.close(resolve)));

function post(body, headers = {}) {
  return { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) };
}
async function call(route, options, expected = 200) {
  const response = await fetch(origin + path + route, options);
  assert.equal(response.status, expected, route);
  assert.match(response.headers.get('content-type'), /^application\/json/);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(response.headers.get('set-cookie'), null);
  assert.equal(response.headers.get('access-control-allow-origin'), null);
  const data = await response.json();
  if (expected !== 200) {
    assert.deepEqual(Object.keys(data), ['error']);
    assert.ok(data.error);
  }
  return data;
}

test('practice discovery and every exam-specific set agree with the public SDK', async () => {
  const { exams } = await call('');
  assert.deepEqual(exams.map(t => [t.exam, t.sourceYear, t.provisional]), [
    ['jee', 2027, false], ['advanced', 2026, true], ['neet', 2026, true]
  ]);
  const ids = new Set();
  for (const { exam, subjects } of exams) {
    const sdk = createPractice(exam);
    assert.deepEqual(subjects, sdk.listSubjects());
    const page = await call('/' + exam + '/sets');
    assert.equal(page.exam, exam);
    assert.equal(page.total, exam === 'neet' ? 856 : 375);
    assert.equal(page.offset, 0);
    assert.equal(page.nextOffset, null);
    assert.deepEqual(page.sets, sdk.findSets());
    for (const set of page.sets) {
      const { subject, targetId } = set;
      const query = new URLSearchParams({ subject, targetId });
      const result = await call('/' + exam + '/questions?' + query);
      assert.deepEqual(result, { exam, subject, targetId, questions: sdk.getQuestions(set) });
      for (const q of result.questions) {
        assert.ok(!('key' in q || 'solution' in q || 'paths' in q));
        ids.add(q.id);
      }
    }
  }
  assert.equal(ids.size, 10520);
});

test('ranked search and pagination keep subjects, chapters and planner extras separate', async () => {
  for (const [exam, subject, query] of [
    ['advanced', 'Mathematics', 'Tangents and normals'],
    ['neet', 'Biology', 'botany planner extra'],
    ['neet', 'Biology', 'Hardy–Weinberg'],
    ['jee', 'Chemistry', 'mole concept'],
    ['neet', 'Physics', 'dosage compensation'],
    ['jee', 'Physics', '  ']
  ]) {
    const sdk = createPractice(exam);
    const matches = sdk.findSets({ subject, query });
    const params = new URLSearchParams({ subject, query, limit: 2 });
    const route = '/' + exam + '/sets?';
    const first = await call(route + params);
    assert.equal(first.total, matches.length);
    assert.deepEqual(first.sets, sdk.findSets({ subject, query, limit: 2 }));
    assert.equal(first.nextOffset, matches.length > 2 ? 2 : null);
    if (first.nextOffset !== null) {
      params.set('offset', first.nextOffset);
      const second = await call(route + params);
      assert.deepEqual(second.sets, matches.slice(2, 4));
      assert.equal(second.offset, 2);
    }
    params.set('offset', matches.length);
    const last = await call(route + params);
    assert.deepEqual(last.sets, []);
    assert.equal(last.nextOffset, null);
  }
});

test('difficulty precedes limit, canonical answers and worked reviews match SDK and legacy scores', async () => {
  const sdk = createPractice('neet');
  const set = { subject: 'Physics', targetId: 'current' };
  for (const [difficulty, limit] of [['Easy', 1], ['Medium', 2], ['Hard', 25]]) {
    const params = new URLSearchParams({ ...set, difficulty, limit });
    const { questions } = await call('/neet/questions?' + params);
    assert.deepEqual(questions, sdk.getQuestions(set, { difficulty, limit }));
  }
  const { questions } = await call('/neet/questions?subject=Physics&targetId=current&difficulty=Hard');
  assert.deepEqual(questions.map(q => q.id), ['p04-current-08', 'p04-current-09', 'p04-current-10']);
  for (const [choices, score] of [[[0, 0, null], 3], [[0, 1, 1], 12], [[null, null, null], 0]]) {
    const answers = questions.map(({ id }, i) => ({ id, answer: choices[i], seconds: i + 1 }));
    const attempt = await call('/neet/grade', post({ answers }));
    assert.deepEqual(attempt, sdk.submit(answers));
    assert.equal(attempt.summary.score, score);
    assert.equal(attempt.summary.max, 12);
    const old = await (await fetch(origin + '/api/v1/grade', post({ exam: 'neet', answers }))).json();
    assert.deepEqual(old.summary, attempt.summary);
    assert.ok(old.items.every(item => !('key' in item || 'solution' in item)));
  }
});

test('a single question carries its exact retry path, even with shared IDs and repeated titles', async () => {
  for (const [exam, id] of [
    ['advanced', 'm04-t45-04-01'], ['advanced', 'm04-t60-01-01'],
    ['jee', 'm04-t41-09-01'], ['advanced', 'm04-t41-09-01'],
    ['jee', 'p04-t01-01-01'], ['neet', 'p04-t01-01-01'],
    ['neet', 'b04-px-genetics-11-06'], ['jee', 'c04-mole-01']
  ]) {
    const sdk = createPractice(exam);
    const { set, question } = await call('/' + exam + '/questions/' + id);
    assert.deepEqual(set, sdk.setForQuestion(id));
    assert.deepEqual(question, sdk.getQuestions(set).find(q => q.id === id));
    const answers = [{ id, answer: null }];
    assert.deepEqual(await call('/' + exam + '/grade', post({ answers })), sdk.submit(answers));
  }
});

test('invalid filters fail explicitly and unknown or out-of-track resources stay unavailable', async () => {
  for (const route of [
    '?exam=neet', '/jee/sets?subject=Biology', '/neet/sets?subject=Mathematics',
    '/jee/sets?query=a&query=b', '/jee/sets?limit=1&%6cimit=2', '/jee/sets?offset=-1',
    '/jee/sets?toString=1', '/neet/sets?__proto__=1', '/neet/sets?difficulty=Easy',
    '/neet/questions', '/neet/questions?subject=Physics', '/neet/questions?targetId=current',
    '/neet/questions?subject=Physics&targetId=current&difficulty=hard',
    '/neet/questions?subject=Physics&targetId=current&key=true',
    '/advanced/questions?subject=Biology&targetId=flower',
    '/neet/questions/p04-current-08?solution=1'
  ]) await call(route, undefined, 400);
  for (const value of ['', '0', '-1', '1.2', '1e1', '0x10', '010', '9007199254740992']) {
    await call('/neet/sets?limit=' + value, undefined, 400);
    await call('/neet/questions?subject=Physics&targetId=current&limit=' + value, undefined, 400);
  }
  for (const route of [
    '/constructor/sets', '/invalid/questions', '/jee/unknown', '/neet/sets/extra', '/jee/questions/b04-flower-01',
    '/neet/questions/m04-t45-04-01', '/neet/questions/phy-motion-1', '/neet/questions/missing',
    '/jee/questions?subject=Physics&targetId=n-fluid-08', '/neet/questions?subject=Chemistry&targetId=current'
  ]) await call(route, undefined, 404);
});

test('grading validates the whole request, JSON, size, response count, IDs and choices', async () => {
  const row = { id: 'p04-current-08', answer: 0 };
  for (const body of [
    null, {}, { answers: null }, { answers: [row], exam: 'jee' }, { answers: [] },
    { answers: [row, row] }, { answers: new Array(251).fill(row) }, { answers: [null] },
    { answers: [row, { ...row, id: 'm04-t45-04-01' }] }, { answers: [{ ...row, id: 'missing' }] },
    { answers: [{ ...row, answer: 4 }] }, { answers: [{ ...row, seconds: -1 }] }
  ]) await call('/neet/grade', post(body), 400);
  await call('/neet/grade?exam=jee', post({ answers: [row] }), 400);
  await call('/neet/grade', { ...post({}), body: '{' }, 400);
  await call('/neet/grade', post({}, { 'Content-Type': 'text/plain' }), 415);
  await call('/neet/grade', post({ answers: ['x'.repeat(4_000_000)] }), 413);
  for (const [route, method, allowed] of [['/neet/grade', 'GET', 'POST'], ['/jee/sets', 'POST', 'GET']]) {
    const res = await fetch(origin + path + route, { method });
    assert.equal(res.status, 405);
    assert.equal(res.headers.get('allow'), allowed);
  }
});

test('local host and origin restrictions cover discovery, questions and grading', async () => {
  assert.equal(server.address().address, '127.0.0.1');
  const answers = [{ id: 'p04-current-08', answer: 0 }];
  for (const headers of [{ origin: 'https://example.com' }, { origin: 'null' }, { 'sec-fetch-site': 'cross-site' }]) {
    await call('', { headers }, 403);
    await call('/neet/questions/p04-current-08', { headers }, 403);
    await call('/neet/grade', post({ answers }, headers), 403);
  }
  await call('/neet/grade', post({ answers }, { origin }));
  const status = await new Promise((resolve, reject) => {
    get(origin + path, { headers: { host: 'example.com' } }, response => {
      response.resume();
      resolve(response.statusCode);
    }).on('error', reject);
  });
  assert.equal(status, 403);
});

test('practice requests leave an existing profile and its revision untouched', async () => {
  const state = origin + '/api/v1/state';
  const first = await fetch(state);
  const cookie = first.headers.get('set-cookie').split(';')[0];
  const initial = await first.json();
  initial.state.packs.push(pack);
  const write = await fetch(state, { ...post(initial, { cookie }), method: 'PUT' });
  assert.equal(write.status, 200);
  const { revision } = await write.json();
  const snapshot = { revision, state: initial.state };
  const answers = [{ id: pack.questions[0].id, answer: 1 }];
  const legacy = await fetch(origin + '/api/v1/grade', post({ exam: 'neet', answers }, { cookie }));
  assert.equal((await legacy.json()).summary.score, 4);
  await call('/neet/questions/' + answers[0].id, { headers: { cookie } }, 404);
  await call('/neet/grade', post({ answers }, { cookie }), 400);
  await call('/neet/sets?limit=1', { headers: { cookie } });
  await call('/neet/grade', post({ answers: [{ id: 'b04-flower-01', answer: 0 }] }, { cookie }));
  const after = await fetch(state, { headers: { cookie } });
  assert.deepEqual(await after.json(), snapshot);
});

test('the OpenAPI example for every operation runs against the live local server', async () => {
  const base = new URL(spec.servers[0].url).pathname;
  assert.equal(Object.keys(spec.paths).length, 6);
  for (const [template, operations] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(operations)) {
      let route = base + template;
      const query = new URLSearchParams();
      for (const param of operation.parameters || []) {
        if (param.in === 'path') route = route.replace('{' + param.name + '}', param.example);
        else query.set(param.name, param.example);
      }
      const body = operation.requestBody?.content['application/json'].example;
      const res = await fetch(origin + route + (query.size ? '?' + query : ''),
        body ? post(body) : { method: method.toUpperCase() });
      assert.equal(res.status, 200, operation.operationId);
      const ref = operation.responses[200].content['application/json'].schema.$ref;
      const schema = spec.components.schemas[ref.split('/').at(-1)];
      const result = await res.json();
      assert.deepEqual(Object.keys(result).sort(), [...schema.required].sort());
      if (operation.operationId === 'gradePractice') assert.equal(result.summary.score, 3);
      if (operation.operationId === 'analyzePractice') assert.equal(result.report.summary.score, 3);
    }
  }
});

test('local analytics match the SDK on all tracks without opening or changing a profile', async () => {
  const input = spec.paths['/practice/{exam}/analytics'].post.requestBody.content['application/json'].example;
  const state = origin + '/api/v1/state';
  const initial = await fetch(state);
  const cookie = initial.headers.get('set-cookie').split(';')[0];
  const before = await initial.json();
  for (const exam of ['jee', 'advanced', 'neet']) {
    const route = '/' + exam + '/analytics';
    const result = await call(route, post(input));
    assert.deepEqual(result, createPractice(exam).analyze(input));
    assert.deepEqual(await call(route, post(input, { cookie })), result);
    assert.equal(result.reviews[0].inDays, -1);
    assert.equal(result.reviews[1].inDays, 1);
    assert.equal(result.plan.dates.length, 7);
  }
  assert.deepEqual(await (await fetch(state, { headers: { cookie } })).json(), before);
});

test('analytics require local JSON and reject bad history, cross-track inputs and malformed filters', async () => {
  const route = '/neet/analytics';
  const input = { attempts: [] };
  await call(route, undefined, 405);
  await call(route, post(input, { origin: 'https://example.com' }), 403);
  await call(route, post(input, { 'sec-fetch-site': 'cross-site' }), 403);
  await call(route, post(input, { 'Content-Type': 'text/plain' }), 415);
  await call(route + '?days=7', post(input), 400);
  await call('/invalid/analytics', post(input), 404);
  await call('/neet/analytics/extra', post(input), 404);
  for (const body of [null, {}, { ...input, days: 15 }, { ...input, settings: { minutes: 22 } },
    { attempts: [{ uid: 'a', at: 1, exam: 'jee', answers: [{ id: 'p04-current-09', answer: 1 }] }] },
    { attempts: [{ uid: 'a', at: 1, answers: [{ id: 'm04-t45-04-01', answer: null }] }] }
  ]) await call(route, post(body), 400);
});
