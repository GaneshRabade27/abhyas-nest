import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { byTopic, grade, selectSet, validatePack, parseMock, analyzeMock, reviewQueue, summarize, dayOf, newState, validateState, subjects } from '../core/index.js';
import { starter, build } from '../tools/build.js';
const bank = starter.questions;
const pack = JSON.parse(readFileSync('examples/teacher-pack.json'));
const csv = readFileSync('examples/mock.csv', 'utf8');
const DAY = 86400000,
  start = Date.parse('2026-12-27T08:00:00+05:30');
const session = (day, answer, uid = 's' + day) => ({
  exam: 'jee',
  name: 'Test',
  kind: 'practice',
  at: start + DAY * day,
  uid,
  items: grade(bank, 'jee', [{
    id: bank[0].id,
    answer
  }])
});
test('starter has unique, English MCQs with valid keys', () => {
  assert.equal(validatePack(starter).length, 64);
  assert.equal(new Set(bank.map(q => q.topic)).size, 16);
  assert.doesNotMatch(JSON.stringify(bank), /[\u0900-\u097f]/);
  for (const track of ['jee', 'advanced', 'neet']) {
    const qs = bank.filter(q => subjects[track].includes(q.subject));
    assert.equal(qs.length, 48);
    const results = grade(bank, track, qs.map(q => ({
      id: q.id,
      answer: q.key
    })));
    assert.equal(summarize(results).score, 192);
  }
});
test('independent answer check for representative problems across subjects', () => {
  const expected = {
    'phy-motion-1': '40 km/h',
    'phy-work-1': '20 J',
    'phy-electric-3': 'Q/(6ε₀)',
    'chem-eqm-1': '1.48',
    'chem-rate-4': '49.9 kJ/mol',
    'math-diff-3': '−4/5',
    'math-prob-4': '8/11',
    'bio-cell-1': '12 and 24',
    'bio-gen-3': '32%'
  };
  for (const [id, option] of Object.entries(expected)) {
    const q = bank.find(q => q.id === id);
    assert.equal(q.options[q.key], option);
  }
});
test('reject duplicate ids and incorrect answer indices in new packs', () => {
  assert.equal(validatePack(pack, bank).length, 1);
  assert.throws(() => validatePack(pack, [...bank, ...pack.questions]), /duplicate/);
  const p = structuredClone(pack);
  p.questions[0].key = 4;
  assert.throws(() => validatePack(p), /key/);
  p.questions[0].key = 1;
  p.questions[0].options[2] = '10 J';
  assert.throws(() => validatePack(p), /different/);
});
test('grade rejects mismatched track, repeated question, missing answer or negative time', () => {
  for (const answers of [[{
    id: 'bio-cell-1',
    answer: 1
  }], [{
    id: 'phy-work-1',
    answer: 0
  }, {
    id: 'phy-work-1',
    answer: 1
  }], [{
    id: 'phy-work-1'
  }], [{
    id: 'phy-work-1',
    answer: 1,
    seconds: -1
  }]]) assert.throws(() => grade(bank, 'jee', answers));
});
test('quoted commas, CRLF, BOM, blank answers and real gap arithmetic', () => {
  const {
    items,
    summary,
    topics
  } = analyzeMock('\uFEFF' + csv.replaceAll('\n', '\r\n'), 'jee');
  assert.equal(items[2].topic, 'Work, energy and power');
  assert.deepEqual(summary, {
    n: 5,
    correct: 2,
    wrong: 2,
    skipped: 1,
    accuracy: 50,
    score: 6,
    max: 20,
    gap: 14,
    seconds: 428
  });
  assert.equal(topics[0].gap, 10);
  assert.equal(topics[0].topic, 'Current electricity');
});
test('status CSV recognises Maths and disambiguates ties', () => {
  const results = parseMock('subject,topic,status\nMaths,Limits,wrong\nPhysics,Waves,skipped', 'jee');
  assert.equal(results[0].subject, 'Mathematics');
  assert.equal(byTopic(results)[0].topic, 'Limits');
  assert.equal(summarize(results).score, -1);
  assert.equal(summarize(results.slice(1)).accuracy, null);
});
test('malformed or ambiguous mock sheets are rejected before import', () => {
  for (const s of ['subject,topic,status\nBiology,Ecology,wrong', 'subject,topic,status\nPhysics,"unclosed,correct', 'subject,topic,answer,key\nPhysics,Force,E,C', 'subject,topic,status,status\nPhysics,Force,wrong,correct', 'subject,topic,question,status\nPhysics,Force,1,correct\nPhysics,Gravitation,1,wrong', 'subject,topic,status,answer,key\nPhysics,Motion,wrong,A,A', 'email,subject,topic,status\nx,Physics,Waves,wrong']) assert.throws(() => parseMock(s, 'jee'));
});
test('initial set is reproducible, balanced, varied and track-specific', () => {
  for (const exam of ['jee', 'advanced', 'neet']) {
    const qs = selectSet(bank, exam, [], start);
    assert.deepEqual(qs, selectSet(bank, exam, [], start));
    assert.equal(new Set(qs.map(q => q.topic)).size, 6);
    for (const s of subjects[exam]) assert.equal(qs.filter(q => q.subject === s).length, 2);
    assert.equal(selectSet(bank, exam, [], start, 250).length, 48);
  }
});
test('open failures and mock gaps take priority over random picks', () => {
  const past = [session(0, null)];
  assert.equal(selectSet(bank, 'jee', past, start)[0].id, bank[0].id);
  const mock = {
    exam: 'jee',
    uid: 'm',
    at: start,
    items: parseMock(csv, 'jee')
  };
  assert.equal(selectSet(bank, 'jee', [mock], start)[0].topic, 'Current electricity');
  mock.items[0].done = mock.items[4].done = true;
  assert.equal(reviewQueue([mock], 'jee', start).length, 1);
});
test('spaced reviews at 1, 3 and 7 days, early success does not advance', () => {
  const right = bank[0].key,
    history = [session(0, null), session(0, right, 'second')];
  const q = d => reviewQueue(history, 'jee', start + DAY * d);
  assert.equal(q(0)[0].inDays, 1);
  history.push(session(0, right, 'early'));
  assert.equal(q(0)[0].stage, 1);
  history.push(session(1, right));
  assert.equal(q(1)[0].inDays, 3);
  history.push(session(4, right));
  assert.equal(q(4)[0].inDays, 7);
  history.push(session(11, right));
  assert.equal(q(11).length, 0);
});
test('new mistakes reset the schedule without crossing exams', () => {
  const history = [session(0, 0), session(1, bank[0].key), session(2, 0)];
  const [q] = reviewQueue(history, 'jee', start + DAY * 2);
  assert.equal(q.stage, 0);
  assert.equal(q.misses, 2);
  assert.equal(reviewQueue(history, 'neet', start).length, 0);
});
test('IST calendar rollover', () => {
  assert.equal(dayOf(Date.parse('2026-12-27T18:30Z')) - dayOf(Date.parse('2026-12-27T18:29Z')), 1);
});
test('portable backup restoration checks score integrity', () => {
  const s = newState();
  s.packs.push(pack);
  s.history.push(session(0, 1));
  assert.equal(validateState(JSON.parse(JSON.stringify(s)), bank).length, 65);
  s.history[0].items[0].status = 'wrong';
  assert.throws(() => validateState(s, bank), /inconsistent/);
});
test('standalone artifact has no external scripts or stylesheet links', () => {
  const html = build();
  assert.doesNotMatch(html, /<script[^>]*src=|<link[^>]*href=|__APP__|__CSS__/);
  assert.ok(html.includes('"withApi":false'));
  assert.ok(html.includes('MIT License'));
});
