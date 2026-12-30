import test from 'node:test';
import assert from 'node:assert/strict';
import neet from '../data/neet.json' with {type:'json'};
import data from '../data/subtopics.json' with {type:'json'};
import curriculum from '../data/syllabus.json' with {type:'json'};
import {courses} from '../core/catalog.js';
import {newState,parseMock} from '../core/index.js';
import {buildCourses,matchingNodes,validateProgress} from '../core/syllabus.js';
import {attachSubtopics,upgradeNeet} from '../core/subtopics.js';
import {mistakeReport,planDefaults,validatePlanner} from '../core/planner.js';

const c=courses.neet;
const topics=c.syllabusTopics;
const unitCounts={
  Physics:[8,17,10,9,10,7,19,6,8,14,21,13,15,13,6,18,5,7,5,18],
  Chemistry:[8,14,15,14,9,18,15,10,5,12,8,8,7,16,20,5,22,5,10,15],
  Biology:[17,19,19,21,43,22,31,13,6,16]
};
test('NEET 2026 has page references for all 50 units and every parent',()=>{
  assert.equal(c.sourceYear,2026);
  assert.equal(c.provisional,true);
  assert.equal(c.checked,'2026-12-30');
  assert.equal(topics.length,672);
  assert.equal(new Set(topics.map(t=>t.id)).size,topics.length);
  for(const [subject,expected] of Object.entries(unitCounts)) {
    const counts=c.units.filter(u=>u.subject===subject).map(u=>
      topics.filter(t=>t.subject===subject && t.unit===u.unit).length);
    assert.deepEqual(counts,expected);
  }
  for(const n of c.nodes) {
    assert.ok(n.subtopics.length);
    for(const t of n.subtopics) {
      const row=topics.find(r=>r.id===t.id);
      assert.equal(row.nodeId,n.id);
      assert.equal(row.subject,n.subject);
      assert.equal(row.unit,n.unit);
      assert.ok(row.pages);
    }
  }
  for(const course of [courses.jee,courses.advanced])
    assert.ok(!course.nodes.some(n=>n.subtopics.some(t=>t.id.startsWith('n-'))));
});
test('practicals, source limits and the NTA Biology clarification are retained',()=>{
  const inNode=id=>topics.filter(t=>t.nodeId===id).map(t=>t.title+' '+t.note).join(' ');
  for(const [id,pattern] of [['lightlab',/travelling microscope/],['diodelab',/breakdown/],
    ['rate',/without derivation/],['chemlab',/Insoluble salts are excluded/],
    ['purify',/Basic estimation/],['organ',/Insect morphology.*Frog morphology/],
    ['plants',/at least two examples/],['conservation',/Sacred groves/]])
    assert.match(inNode(id),pattern);
  assert.match(c.faq,/#page=81$/);
  assert.equal(topics.find(t=>t.title.includes('photophosphorylation')).pages,'15-16');
  assert.equal(c.scope.filter(t=>t.status==='partial').length,62);
  assert.match(c.scope.find(t=>t.id==='t93-06').note,/except oxygen/);
  assert.ok(!topics.some(t=>/radioactive decay|compound pendulum|pseudo-first/i.test(t.title)));
});
test('NEET decisions survive changes to JEE labels, limits and mappings',()=>{
  const altered=structuredClone(data);
  for(const chapter of altered.chapters) for(const row of chapter.items) {
    row.jee=row.advanced='unlisted';
    row.limit='JEE-specific note';
  }
  const rebuilt=attachSubtopics(buildCourses(curriculum),altered,neet);
  assert.deepEqual(rebuilt.neet,c);
});
test('reject stale editions, uncovered parents, bad pages, missing IDs and invalid matches',()=>{
  for(const edit of [n=>n.year++,n=>n.groups.shift(),n=>n.groups[0].pages='16',
    n=>n.groups[0].unit++,n=>n.groups[0].subject='Biology',
    n=>delete n.groups[0].topics['t01-01'],n=>n.groups.push(n.groups[0]),
    n=>n.groups[0].topics['t03-02']='Invalid focus']) {
    const altered=structuredClone(neet);
    edit(altered);
    assert.throws(()=>attachSubtopics(buildCourses(curriculum),data,altered),/NEET/);
  }
});
test('all old NEET target changes keep valid backups without assigning new credit',()=>{
  for(const [focus,target] of Object.entries(neet.legacy)) {
    const s={...newState(),planner:{neet:{...planDefaults(),focus,target}},
      subtopics:{neet:[focus,'t22-04'],jee:['t22-04']}};
    upgradeNeet(s,c);
    validatePlanner(s,courses);
    validateProgress(s,courses);
    const row=topics.find(t=>t.id===focus);
    assert.equal(s.planner.neet.target,row?.nodeId || target);
    assert.equal(s.planner.neet.focus,row?focus:'');
    if(!row) assert.deepEqual(s.neetArchive,{focus,checks:[focus]});
    assert.deepEqual(s.subtopics.neet,row?[focus,'t22-04']:['t22-04']);
    assert.deepEqual(s.subtopics.jee,['t22-04']);
    const backup=structuredClone(s);
    assert.deepEqual(upgradeNeet(s,c),backup);
  }
});
test('NEET mock mistakes and searches resolve independently in all three subjects',()=>{
  const now=Date.parse('2026-12-30T08:00:00+05:30');
  for(const [subject,title,node] of [['Physics','Eddy currents','induction'],
    ['Chemistry','Haloform reaction','carbonyl'],['Biology','Double fertilisation','flower'],
    ['Physics','Wheatstone bridge','current'],['Chemistry','Concentration terms','solution']]) {
    assert.ok(matchingNodes(c,title).some(n=>n.id===node));
    const s=newState();
    const items=parseMock('subject,topic,status\n'+subject+','+title+',wrong','neet');
    s.history.push({uid:'a',kind:'mock',exam:'neet',name:'Example',at:now,items});
    assert.equal(mistakeReport(s,c,now).topics[0].nodeId,node);
  }
});
