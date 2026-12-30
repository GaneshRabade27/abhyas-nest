import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newState, dayOf, parseMock, grade, reviewQueue, validateState } from '../core/index.js';
import { courses } from '../core/catalog.js';
import { studyPath, updateProgress } from '../core/syllabus.js';
import { validatePlanner, mistakeReport, weeklyPlan, planDefaults } from '../core/planner.js';
import { starter } from '../tools/build.js';

const now = Date.parse('2026-12-29T05:00:00+05:30');
const day = 86400000;
const example=readFileSync('examples/mock.csv','utf8');
function mock(at=now, csv=example, exam='jee', uid='m') {
  return {uid,at,kind:'mock',name:'Mock',exam,items:parseMock(csv,exam)};
}
function manual(status,reason='',seconds=0) {
  return 'subject,topic,status,reason,seconds\nPhysics,Current electricity,'+status+','+reason+','+seconds;
}
function settings(override={}) {
  return {jee:{...planDefaults(),...override}};
}
test('5-row mock attributes the exact gap to mistakes and skips, with no history mutation',()=>{
  const s=newState();
  s.history.push(mock());
  const before=structuredClone(s);
  const r=mistakeReport(s,courses.jee,now);
  assert.equal(r.summary.gap,14);
  assert.equal(r.reasons.reduce((n,x)=>n+x.gap,0),14);
  assert.equal(r.topics[0].nodeId,'current');
  assert.equal(r.topics[0].gap,10);
  assert.equal(r.topics[0].medianSeconds,102);
  assert.equal(r.topics[0].missedSessions,1);
  assert.equal(r.repeated,0);
  assert.equal(r.accuracyChange,null);
  assert.equal(r.bySubject.reduce((n,x)=>n+x.n,0),5);
  assert.deepEqual(s,before);
});
test('repeated misses use separate sessions, with exact India period boundaries',()=>{
  const s=newState();
  const midnight=Date.parse('2026-12-29T00:00:00+05:30');
  s.history.push(mock(midnight-6*day-1,manual('correct'),'jee','prior'),
    mock(midnight-6*day,manual('wrong'),'jee','b'),
    mock(now,manual('skipped'),'jee','c'),
    mock(now+1,manual('wrong'),'jee','future'),
    mock(now,manual('wrong'),'advanced','adv'));
  const r=mistakeReport(s,courses.jee,now,7);
  assert.equal(r.summary.n,2);
  assert.equal(r.previous.n,1);
  assert.equal(r.accuracyChange,-100);
  assert.equal(r.repeated,1);
  assert.equal(r.topics[0].lastMiss.uid,'c');
  assert.equal(r.topics[0].medianSeconds,null);
  assert.equal(r.reasons[0].name,'Unlabelled');
  assert.equal(mistakeReport(s,courses.advanced,now).summary.n,1);
  assert.equal(mistakeReport(s,courses.neet,now).summary.n,0);
});
test('empty, all-correct and skip-only histories do not produce misleading accuracy',()=>{
  const s=newState();
  assert.equal(mistakeReport(s,courses.jee,now).summary.accuracy,null);
  s.history=[mock(now,manual('skipped','constructor'))];
  assert.equal(mistakeReport(s,courses.jee,now).summary.accuracy,null);
  assert.equal(typeof mistakeReport(s,courses.jee,now).reasons[0].tip,'string');
  s.history=[mock(now,manual('correct'))];
  assert.deepEqual(mistakeReport(s,courses.jee,now).topics,[]);
  assert.throws(()=>mistakeReport(s,courses.jee,now,10));
});
test('an unknown mock topic is reviewable without inventing a syllabus match',()=>{
  const s=newState();
  s.history=[mock(now,manual('wrong').replace('Current electricity','Paper-specific puzzle'))];
  const task=weeklyPlan(s,courses.jee,now).dates[0].tasks[0];
  assert.equal(task.kind,'mock');
  assert.equal(task.nodeId,null);
  assert.equal(task.refs[0].label,'Q1');
});
for (const [exam,c] of Object.entries(courses)) {
  test(exam+' plan is deterministic, follows the chosen path and skips checked topics',()=>{
    const s=newState();
    const target=exam==='neet'?'dna':'current';
    s.planner={[exam]:{...planDefaults(),minutes:30,target}};
    const path=studyPath(c,target);
    updateProgress(s,c,path[0].id);
    const snapshot=structuredClone(s);
    const plan=weeklyPlan(s,c,now);
    assert.deepEqual(weeklyPlan(s,c,now),plan);
    assert.deepEqual(s,snapshot);
    const ids=plan.dates.flatMap(d=>d.tasks.map(t=>t.nodeId));
    assert.deepEqual(ids.slice(0,path.length-1),path.slice(1).map(x=>x.id));
    assert.ok(!ids.includes(path[0].id));
    assert.equal(new Set(ids).size,ids.length);
    assert.equal(plan.dates.length,7);
    assert.ok(plan.dates.every(d=>d.minutes<=30));
  });
}
test('reviews respect selected weekdays, capacity and batch sizes',()=>{
  const s=newState();
  s.history=[mock(now,'subject,topic,status\n'+'Physics,Current electricity,wrong\n'.repeat(12))];
  s.planner=settings({minutes:15,weekdays:[3]});
  const plan=weeklyPlan(s,courses.jee,now);
  assert.equal(plan.dates[0].tasks.length,0);
  assert.equal(plan.dates[1].tasks[0].refs.length,5);
  assert.equal(plan.remainingReviews,7);
  assert.equal(plan.dates.flatMap(d=>d.tasks).length,1);
});
test('an early review is never assigned before it is due',()=>{
  const q=starter.questions.find(x=>x.subject==='Physics');
  const s=newState();
  s.history=[null,q.key].map((answer,i)=>({uid:'p'+i,kind:'practice',name:'Set',at:now,exam:'jee',
    items:grade(starter.questions,'jee',[{id:q.id,answer}])}));
  assert.equal(reviewQueue(s.history,'jee',now)[0].inDays,1);
  const plan=weeklyPlan(s,courses.jee,now);
  assert.ok(!plan.dates[0].tasks.some(t=>t.kind==='retry'));
  assert.equal(plan.dates[1].tasks[0].kind,'retry');
  assert.equal(plan.dates[1].tasks[0].refs[0].id,q.id);
});
test('checked blocks consume time and do not award grades, skills or review credit',()=>{
  const s=newState();
  s.history=[mock()];
  const t=weeklyPlan(s,courses.jee,now).dates[0].tasks[0];
  s.planner=settings({day:dayOf(now),completed:[{key:t.key,topic:t.topic,subject:t.subject,covered:t.refs.map(r=>'review:'+r.uid+':'+r.i)}]});
  const plan=weeklyPlan(s,courses.jee,now);
  assert.equal(plan.dates[0].tasks[0].done,true);
  assert.equal(plan.dates[0].minutes,45);
  assert.equal(plan.dates.flatMap(d=>d.tasks).filter(t=>t.kind==='mock').length,1);
  assert.equal(reviewQueue(s.history,'jee',now).length,3);
  assert.equal(s.syllabus,undefined);
  assert.equal(weeklyPlan(s,courses.jee,now+day).dates[0].tasks[0].kind,'mock');
  validateState(s,starter.questions);
  validatePlanner(JSON.parse(JSON.stringify(s)),courses);
});
test('legacy state, shifted dates, completed syllabus and invalid settings',()=>{
  const s=newState();
  validatePlanner(s,courses);
  for (const n of courses.jee.nodes) updateProgress(s,courses.jee,n.id);
  assert.equal(weeklyPlan(s,courses.jee,now).dates[0].tasks[0].kind,'mixed');
  for (const v of [null,[],{x:{}},settings({weekdays:[]}),settings({weekdays:[1,1]}),settings({minutes:31}),settings({target:'dna'}),settings({completed:[{key:'a'}]})]) {
    assert.throws(()=>validatePlanner({planner:v},courses));
  }
});
test('a completed retry still schedules the next spaced review for every question in the block',()=>{
  const s=newState();
  const q=starter.questions.filter(x=>x.subject==='Physics' && x.topic==='Current electricity').slice(0,2);
  assert.equal(q.length,2);
  for (const [uid,correct] of [['first',false],['retry',true]]) {
    s.history.push({uid,kind:'practice',name:'Set',at:now,exam:'jee',
      items:grade(starter.questions,'jee',q.map(x=>({id:x.id,answer:correct?x.key:null})))});
  }
  s.planner=settings({day:dayOf(now),completed:[{key:'review:first:0',topic:q[0].topic,
    subject:'Physics',covered:['review:first:0','review:first:1']}]});
  const plan=weeklyPlan(s,courses.jee,now);
  assert.equal(plan.dates[0].tasks[0].done,true);
  assert.ok(!plan.dates[0].tasks.some(t=>t.kind==='retry'));
  assert.equal(plan.dates[1].tasks[0].kind,'retry');
  assert.deepEqual(plan.dates[1].tasks[0].refs.map(x=>x.id),q.map(x=>x.id));
  assert.equal(plan.remainingReviews,0);
  s.planner.jee.weekdays=[(dayOf(now)+4)%7];
  assert.equal(weeklyPlan(s,courses.jee,now).remainingReviews,2);
});
test('a saved plan cannot record more work than its day allows',()=>{
  const day=dayOf(now);
  const completed=['a','b'].map(key=>({key,topic:'Kinematics',subject:'Physics'}));
  for (const options of [{minutes:15},{weekdays:[(day+5)%7]}])
    assert.throws(()=>validatePlanner({planner:settings({day,completed,...options})},courses,now));
  validatePlanner({planner:settings({day:day-1,completed,minutes:15})},courses,now);
});
