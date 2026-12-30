import neet from "../data/neet.json" with {type:"json"};
import test from 'node:test';
import assert from 'node:assert/strict';
import data from '../data/subtopics.json' with {type:'json'};
import curriculum from '../data/syllabus.json' with {type:'json'};
import {courses} from '../core/catalog.js';
import {attachSubtopics,toggleSubtopic} from '../core/subtopics.js';
import {buildCourses,validateProgress,syllabusStats,updateProgress,matchingNodes} from '../core/syllabus.js';
import {newState,parseMock} from '../core/index.js';
import {planDefaults,weeklyPlan,validatePlanner,mistakeReport} from '../core/planner.js';

const now = Date.parse('2026-12-29T08:30:00+05:30');
const all = data.chapters.flatMap(ch=>ch.items);
const get = (c,id) => c.scope.find(t=>t.id===id);
test('all 734 labels have decisions and references, with no NEET maths',()=>{
  assert.equal(data.chapters.length,99);
  assert.equal(all.length,734);
  assert.equal(new Set(all.map(t=>t.id)).size,734);
  for (const [exam,c] of Object.entries(courses)) {
    assert.equal(c.scope.length,exam==='neet'?505:734);
    assert.equal(c.scope.filter(t=>t.status==='direct').length, {jee:289,advanced:282,neet:226}[exam]);
    for (const row of c.scope) {
      assert.ok(c.subjects.includes(row.subject));
      if (row.nodeId) assert.match(row.pages,/^\d+(-\d+)?$/);
      if (['review','partial','excluded'].includes(row.status)) assert.ok(row.note);
      assert.equal(c.nodes.some(n=>n.subtopics.some(t=>t.id===row.id)),row.status==='direct');
    }
  }
  assert.ok(!courses.neet.scope.some(t=>t.subject==='Mathematics'));
  assert.ok(courses.neet.nodes.some(n=>n.subject==='Biology'));
});
test('Advanced stereochemical exclusions and unresolved abbreviations cannot become targets',()=>{
  const c=courses.advanced;
  assert.deepEqual(c.scope.filter(t=>t.status==='excluded').map(t=>t.id),['t90-03','t91-03']);
  for (const id of ['t90-03','t91-03','t96-03','t98-02','t22-04','t89-01']) {
    const row=get(c,id);
    assert.throws(()=>toggleSubtopic({},c,id));
    assert.throws(()=>validatePlanner({planner:{advanced:{...planDefaults(),target:row.nodeId||'organic',focus:id}}},courses));
  }
});
test('exam-specific contrasts have different scope and source pages',()=>{
  assert.equal(get(courses.jee,'t22-04').pages,'5');
  assert.equal(get(courses.neet,'t22-04').pages,'6');
  assert.equal(get(courses.advanced,'t33-02').status,'direct');
  assert.equal(get(courses.jee,'t33-02').status,'unlisted');
  assert.equal(get(courses.advanced,'t34-04').status,'unlisted');
  assert.equal(get(courses.jee,'t34-04').status,'direct');
  assert.equal(get(courses.neet,'t03-08').status,'direct');
  assert.equal(get(courses.jee,'t03-08').status,'related');
});
test('invalid mappings, duplicate IDs and stale source years fail at load',()=>{
  for(const breakIt of [x=>x.sources.jee.year--,x=>x.chapters[0].items[0].jee='direct:organic',
    x=>x.chapters[0].items[0].id='t01-02',x=>x.chapters[0].items[0].neet='na',
    x=>x.chapters[0].items[0].advanced='direct:devices']) {
    const copy=structuredClone(data);
    breakIt(copy);
    assert.throws(()=>attachSubtopics(buildCourses(curriculum),copy,neet));
  }
});
test('backup round trip preserves separate checks without changing grades or goals',()=>{
  const s=newState();
  const c=courses.jee;
  validateProgress(s,courses);
  updateProgress(s,c,'measure',0);
  const before=syllabusStats(s,c);
  toggleSubtopic(s,c,'t22-04');
  s.planner={jee:{...planDefaults(),target:'current',focus:'t22-02'}};
  const backup=JSON.parse(JSON.stringify(s));
  validateProgress(backup,courses);
  validatePlanner(backup,courses);
  assert.deepEqual(backup,s);
  assert.deepEqual(backup.subtopics,{jee:['t22-04']});
  assert.deepEqual(backup.history,[]);
  assert.deepEqual(syllabusStats(backup,c),before);
  for (const subtopics of [null,[],{jee:['bad']},{advanced:['t22-04']},{jee:['t22-04','t22-04']},{neet:['t49-01']}])
    assert.throws(()=>validateProgress({subtopics},courses));
});
test('every eligible focus reaches a seven-day plan and respects its budget',()=>{
  for (const c of Object.values(courses)) {
    const s=newState();
    for(const n of c.nodes)updateProgress(s,c,n.id);
    for(const n of c.nodes)for(const t of n.subtopics){
      s.planner={[c.exam]:{...planDefaults(),minutes:15,target:n.id,focus:t.id}};
      const plan=weeklyPlan(s,c,now);
      assert.ok(plan.dates.every(d=>d.minutes<=15));
      assert.equal(plan.dates[0].tasks[0].subtopicId,t.id);
      toggleSubtopic(s,c,t.id);
      assert.ok(!weeklyPlan(s,c,now).dates.some(d=>d.tasks.some(x=>x.subtopicId===t.id)));
    }
  }
});
test('unique subtopic names in a mock route to the right prerequisite path',()=>{
  const c=courses.jee;
  assert.ok(matchingNodes(c,'Wheatstone bridge').some(n=>n.id==='current'));
  const s=newState();
  s.history.push({uid:'a',kind:'mock',exam:'jee',name:'Example',at:now,items:parseMock("subject,topic,status\nPhysics,Kirchhoff’s laws,wrong",'jee')});
  assert.equal(mistakeReport(s,c,now).topics[0].nodeId,'current');
  s.planner={jee:{...planDefaults(),target:'current',focus:'t22-04'}};
  const tasks=weeklyPlan(s,c,now).dates.flatMap(d=>d.tasks);
  assert.equal(tasks[0].kind,'mock');
  assert.ok(tasks.findIndex(t=>t.subtopicId==='t22-04')>tasks.findIndex(t=>t.nodeId==='measure'));
});
