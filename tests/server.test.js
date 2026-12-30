import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { makeServer } from '../server.js';
async function open(t, path) {
  const server = makeServer(path).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    if (server.listening) await new Promise(r => server.close(r));
  });
  const root = 'http://127.0.0.1:' + server.address().port;
  const send = (path, method = 'GET', body, cookie = '', extra = {}) => fetch(root + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      cookie,
      ...extra
    },
    body: body && JSON.stringify(body)
  });
  return {
    send,
    server
  };
}
test('server exposes identical assets, grade and mock API', async t => {
  const {
    send
  } = await open(t);
  assert.ok((await (await send('/')).text()).includes('"withApi":true'));
  assert.equal((await (await send('/api/v1/bank')).json()).questions.length, 64);
  const a = await send('/api/v1/grade', 'POST', {
    exam: 'jee',
    answers: [{
      id: 'phy-motion-1',
      answer: 1
    }]
  });
  assert.equal((await a.json()).summary.score, 4);
  const m = await send('/api/v1/analyze', 'POST', {
    exam: 'neet',
    csv: readFileSync('examples/mock.csv', 'utf8')
  });
  assert.equal((await m.json()).summary.score, 6);
});
test('SQLite persists across restarts and profiles remain separate', async t => {
  const tmp = mkdtempSync(join(tmpdir(), 'nest-')),
    file = join(tmp, 'db.sqlite');
  const {
    server,
    send
  } = await open(t, file);
  const path = '/api/v1/state',
    opened = await send(path),
    cookie = opened.headers.get('set-cookie').split(';')[0];
  const body = await opened.json();
  body.state.packs.push(JSON.parse(readFileSync('examples/teacher-pack.json')));
  const write = await send(path, 'PUT', body, cookie);
  assert.equal((await write.json()).revision, 1);
  assert.equal((await send(path, 'PUT', body, cookie)).status, 409);
  assert.equal((await (await send(path)).json()).state.packs.length, 0);
  await new Promise(r => server.close(r));
  const second = await open(t, file);
  const stored = await (await second.send(path, 'GET', null, cookie)).json();
  assert.equal(stored.state.packs[0].questions[0].id, 'demo-circuit-01');
  const graded = await second.send('/api/v1/grade', 'POST', {
    exam: 'neet',
    answers: [{
      id: 'demo-circuit-01',
      answer: 1
    }]
  }, cookie);
  assert.equal((await graded.json()).summary.score, 4);
  await new Promise(r => second.server.close(r));
  rmSync(tmp, {
    recursive: true,
    force: true
  });
});
test('local state refuses missing profile, invalid data, foreign origin and non-JSON writes', async t => {
  const {
    send
  } = await open(t);
  const path = '/api/v1/state',
    cookie = (await send(path)).headers.get('set-cookie').split(';')[0];
  assert.equal((await send(path, 'PUT', {})).status, 401);
  assert.equal((await send(path, 'PUT', {
    revision: 0,
    state: {}
  }, cookie)).status, 400);
  assert.equal((await send(path, 'PUT', {}, cookie, {
    origin: 'https://example.com'
  })).status, 403);
  assert.equal((await send(path, 'PUT', {}, cookie, {
    'content-type': 'text/plain'
  })).status, 415);
  assert.equal((await send('/unknown')).status, 404);
});
test('syllabus and path endpoints agree and reject invalid cross-track requests', async t => {
  const {
    send
  } = await open(t);
  const course = await (await send('/api/v1/syllabus/advanced')).json();
  assert.equal(course.sourceYear, 2026);
  assert.equal(course.units.length, 53);
  const route = await (await send('/api/v1/syllabus/neet/path/dna')).json();
  assert.equal(route.path.at(-1).id, 'dna');
  assert.ok(route.path.some(n => n.id === 'cells'));
  for (const miss of ['jee/path/dna', 'advanced/path/unknown', 'invalid', 'constructor', 'jee/path/current/unexpected']) {
    assert.equal((await send('/api/v1/syllabus/' + miss)).status, 404);
  }
});
test('saved syllabus progress is isolated and a stale tab cannot overwrite it', async t => {
  const {
    send
  } = await open(t);
  const route = '/api/v1/state',
    first = await send(route),
    cookie = first.headers.get('set-cookie').split(';')[0];
  const snapshot = await first.json();
  const physics = await (await send('/api/v1/syllabus/jee')).json();
  const goal = physics.nodes.find(n => n.id === 'current').skills[0];
  snapshot.state.syllabus = {
    jee: {
      current: [goal]
    }
  };
  assert.equal((await send(route, 'PUT', snapshot, cookie)).status, 200);
  assert.equal((await send(route, 'PUT', snapshot, cookie)).status, 409);
  const after = await (await send(route, 'GET', null, cookie)).json();
  assert.deepEqual(after.state.syllabus, snapshot.state.syllabus);
  after.state.syllabus.jee.current.push(goal);
  assert.equal((await send(route, 'PUT', after, cookie)).status, 400);
  assert.equal((await (await send(route)).json()).state.syllabus, undefined);
});

test('profile planner validates writes and keeps recommendations private to each local profile',async t=>{
  const {send}=await open(t);
  const route='/api/v1/planner/jee';
  assert.equal((await send(route)).status,401);
  assert.equal((await send('/api/v1/planner/invalid')).status,404);
  const initial=await send('/api/v1/state');
  const cookie=initial.headers.get('set-cookie').split(';')[0];
  const data=await initial.json();
  const pref={minutes:17,target:'current',weekdays:[0,1,2,3,4,5,6],day:0,completed:[]};
  data.state.planner={jee:pref};
  assert.equal((await send('/api/v1/state','PUT',data,cookie)).status,400);
  pref.minutes=75;
  assert.equal((await send('/api/v1/state','PUT',data,cookie)).status,200);
  const result=await (await send(route,'GET',null,cookie)).json();
  assert.equal(result.plan.dates[0].minutes,75);
  assert.equal(result.report.summary.n,0);
  const other=(await send('/api/v1/state')).headers.get('set-cookie').split(';')[0];
  assert.equal((await (await send(route,'GET',null,other)).json()).plan.settings.minutes,45);
});
test('SQLite state and planner API round-trip a subtopic and reject cross-exam checks',async t=>{
  const {send}=await open(t);
  const first=await send('/api/v1/state');
  const cookie=first.headers.get('set-cookie').split(';')[0];
  const snapshot=await first.json();
  const course=await (await send('/api/v1/syllabus/jee')).json();
  assert.equal(course.scope.length,734);
  snapshot.state.subtopics={jee:['t22-04']};
  snapshot.state.planner={jee:{minutes:45,target:'measure',focus:'t01-02',weekdays:[0,1,2,3,4,5,6],day:0,completed:[]}};
  assert.equal((await send('/api/v1/state','PUT',snapshot,cookie)).status,200);
  const read=await (await send('/api/v1/state','GET',null,cookie)).json();
  assert.deepEqual(read.state,snapshot.state);
  const {plan}=await (await send('/api/v1/planner/jee','GET',null,cookie)).json();
  assert.equal(plan.dates[0].tasks[0].subtopicId,'t01-02');
  read.state.subtopics.advanced=['t22-04'];
  assert.equal((await send('/api/v1/state','PUT',read,cookie)).status,400);
});
test('NEET API exposes Biology and schedules a selected unit with independent checks',async t=>{
  const {send}=await open(t);
  const first=await send('/api/v1/state');
  const cookie=first.headers.get('set-cookie').split(';')[0];
  const data=await first.json();
  const course=await (await send('/api/v1/syllabus/neet')).json();
  assert.equal(course.syllabusTopics.filter(t=>t.subject==='Biology').length,207);
  data.state.subtopics={neet:['n-living-01','t03-02']};
  data.state.planner={neet:{minutes:45,target:'living',focus:'n-living-03',weekdays:[0,1,2,3,4,5,6],day:0,completed:[]}};
  assert.equal((await send('/api/v1/state','PUT',data,cookie)).status,200);
  const {state}=await (await send('/api/v1/state','GET',null,cookie)).json();
  assert.deepEqual(state.neetArchive.checks,['t03-02']);
  assert.deepEqual(state.subtopics.neet,['n-living-01']);
  const {plan}=await (await send('/api/v1/planner/neet','GET',null,cookie)).json();
  assert.equal(plan.dates[0].tasks[0].subtopicId,'n-living-03');
});

test('Physics practice endpoints keep exam-specific paths separate', async t => {
  const {send}=await open(t);
  const set=await (await send('/api/v1/physics/neet/n-fluid-08')).json();
  assert.equal(set.questions.length,10);
  assert.equal(set.questions[0].reviewStatus,'pending');
  const {id,key}=set.questions[0];
  const answers=[{id,answer:key,seconds:12}];
  const graded=await (await send('/api/v1/grade','POST',{exam:'neet',answers})).json();
  assert.equal(graded.items[0].status,'correct');
  assert.equal(graded.items[0].topic,set.title);
  assert.equal((await send('/api/v1/grade','POST',{exam:'jee',answers})).status,400);
  assert.equal((await send('/api/v1/physics/jee/n-fluid-08')).status,404);
});
