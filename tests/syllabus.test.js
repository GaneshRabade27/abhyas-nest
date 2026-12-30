import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import curriculum from '../data/syllabus.json' with { type: 'json' };
import { courses } from '../core/catalog.js';
import { newState, validateState, parseMock, subjects } from '../core/index.js';
import { buildCourse, buildCourses, topicNode, studyPath, matchingNodes, validateProgress, updateProgress, topicStatus, syllabusStats } from '../core/syllabus.js';
import { starter, build } from '../tools/build.js';
const expected = {
  jee: [20, 20, 14],
  advanced: [7, 37, 9],
  neet: [20, 20, 10]
};
for (const [id, c] of Object.entries(courses)) {
  test(id + ' maps every source section and only in-scope subjects', () => {
    assert.deepEqual(c.subjects, subjects[id]);
    assert.deepEqual(c.subjects.map(s => c.units.filter(u => u.subject === s).length), expected[id]);
    assert.ok(c.units.every(u => u.topicIds.length));
    assert.deepEqual(c.units.flatMap(u => u.topicIds), c.nodes.map(n => n.id));
    for (const q of starter.questions.filter(q => subjects[id].includes(q.subject))) {
      assert.ok(c.nodes.some(n => n.practice === q.topic && n.subject === q.subject), q.id);
    }
    assert.equal(c.provisional, id !== 'jee');
    assert.equal(c.sourceYear, id === 'jee' ? 2027 : 2026);
  });
  test(id + ' prerequisite paths are unique and every predecessor comes first', () => {
    assert.equal(c.nodes.length, new Set(c.order).size);
    const paths = new Map(c.nodes.map(n => [n.id, studyPath(c, n.id).map(a => a.id)]));
    for (const n of c.nodes) {
      const path = paths.get(n.id);
      assert.equal(new Set(path).size, path.length);
      assert.equal(path.at(-1), n.id);
      for (const sub of path) {
        for (const parent of topicNode(c, sub).requires) {
          assert.ok(path.includes(parent) && path.indexOf(parent) < path.indexOf(sub));
          assert.ok(topicNode(c, parent).unlocks.includes(sub));
        }
      }
    }
    assert.equal(c.edges.length, c.nodes.flatMap(n => n.unlocks).length);
  });
  test(id + ' progress can cover every topic and be reversed', () => {
    const state = newState();
    for (const n of c.nodes) updateProgress(state, c, n.id);
    validateProgress(state, courses);
    const stats = syllabusStats(state, c);
    assert.equal(stats.topics, stats.complete);
    assert.equal(stats.skills, stats.checked);
    assert.deepEqual(stats.ready, []);
    updateProgress(state, c, 'measure');
    assert.deepEqual(syllabusStats(state, c).ready, ['measure']);
  });
}
test('unique scope, alias and subtopic search', () => {
  assert.equal(matchingNodes(courses.jee, 'solid state').length, 0);
  assert.equal(matchingNodes(courses.advanced, 'solid state')[0].id, 'solid');
  assert.equal(matchingNodes(courses.neet, 'hardy')[0].id, 'evolution');
  assert.ok(matchingNodes(courses.jee, 'Kirchhoff').some(n => n.id === 'current'));
  assert.ok(matchingNodes(courses.advanced, 'Carnot').some(n => n.id === 'therm'));
  assert.equal(matchingNodes(courses.advanced, 'Semiconductor').length, 0);
  assert.throws(() => studyPath(courses.jee, 'evolution'));
  assert.equal(parseMock('subject,topic,status\nMaths,Limits,correct', 'advanced')[0].subject, 'Mathematics');
});
test('source rejects cycles, missing dependencies, duplicate IDs and orphan units', () => {
  const bad = fn => {
    const d = structuredClone(curriculum);
    fn(d);
    return d;
  };
  assert.throws(() => buildCourses(bad(d => d.topics[0].requires = ['forces'])), /cycle/);
  assert.throws(() => buildCourses(bad(d => d.topics[0].requires = ['xyz'])), /Missing/);
  assert.throws(() => buildCourses(bad(d => d.topics.push(d.topics[1]))), /duplicate/);
  assert.throws(() => buildCourses(bad(d => d.exams.jee.units.Mathematics.push('Empty'))), /Empty/);
  assert.throws(() => buildCourse(curriculum, 'constructor'), /Unknown exam/);
});
test('a v0.1 backup accepts new progress without rewriting practice history', () => {
  const state = {
    version: 1,
    packs: [],
    history: [{
      uid: 's1',
      at: 1700000000000,
      exam: 'jee',
      name: 'Demo',
      kind: 'mock',
      items: parseMock('subject,topic,status\nPhysics,Kinematics,wrong', 'jee')
    }]
  };
  const before = structuredClone(state.history);
  validateProgress(state, courses);
  updateProgress(state, courses.jee, 'measure', 0);
  assert.equal(syllabusStats(state, courses.jee).checked, 1);
  assert.equal(syllabusStats(state, courses.advanced).checked, 0);
  assert.equal(syllabusStats(state, courses.neet).checked, 0);
  assert.ok(!syllabusStats(state, courses.jee).ready.includes('motion'));
  updateProgress(state, courses.jee, 'measure');
  assert.ok(syllabusStats(state, courses.jee).ready.includes('motion'));
  const backup = JSON.parse(JSON.stringify(state));
  validateProgress(backup, courses);
  validateState(backup, starter.questions);
  assert.ok(topicStatus(backup, courses.jee, topicNode(courses.jee, 'measure')).complete);
  assert.deepEqual(backup.history, before);
  updateProgress(backup, courses.jee, 'measure', 1);
  assert.equal(syllabusStats(backup, courses.jee).complete, 0);
});
test('invalid progress cannot be credited', () => {
  for (const syllabus of [null, [], {
    jee: {
      cells: []
    }
  }, {
    retired: {}
  }, {
    advanced: {
      forces: ['Unknown']
    }
  }, {
    neet: {
      motion: 123
    }
  }]) {
    assert.throws(() => validateProgress({
      syllabus
    }, courses));
  }
  assert.throws(() => updateProgress(newState(), courses.jee, 'current', 999));
});
test('portable build contains all three courses and English-only materials', () => {
  const html = build();
  assert.doesNotMatch(html, /[\u0900-\u097f]/);
  for (const c of Object.values(courses)) assert.ok(html.includes(c.url));
  assert.ok(html.includes('View study path'));
  assert.ok(html.includes('v' + JSON.parse(readFileSync('package.json', 'utf8')).version));
});
test('CLI returns the same route as the library', () => {
  const result = execFileSync(process.execPath, ['tools/cli.js', 'path', 'advanced', 'spin'], {
    encoding: 'utf8'
  });
  assert.deepEqual(JSON.parse(result).map(o => o.id), studyPath(courses.advanced, 'spin').map(n => n.id));
});
test('student abbreviations and punctuation resolve to the right topics', () => {
  assert.ok(matchingNodes(courses.jee, 'NLM').some(n => n.id === 'forces'));
  assert.ok(matchingNodes(courses.advanced, 'AOD').some(n => n.id === 'apps'));
  assert.ok(matchingNodes(courses.neet, 'Hardy-Weinberg').some(n => n.id === 'evolution'));
});
