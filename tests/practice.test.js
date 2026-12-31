import test from 'node:test';
import assert from 'node:assert/strict';
import {courses} from '../core/catalog.js';
import {practiceDirectory,findPracticeSets} from '../core/practice.js';
import {physics,chemistry,maths,biology,drafts} from '../tools/build.js';

const banks={Physics:physics,Chemistry:chemistry,Mathematics:maths,Biology:biology};
test('the dashboard links all 10,520 questions to their own exam-specific sets',()=>{
  const seen=new Set();
  for(const [exam,count] of [['jee',375],['advanced',375],['neet',856]]){
    const directory=practiceDirectory(courses[exam],banks);
    assert.equal(directory.sets.length,count);
    assert.equal(directory.byQuestion.size,count*10);
    for(const q of drafts.byId.values()){
      const entry=directory.byQuestion.get(q.id);
      if(!q.paths[exam]){
        assert.equal(entry,undefined);
        continue;
      }
      assert.equal(entry.subject,q.subject);
      assert.equal(entry.nodeId,q.paths[exam].nodeId);
      assert.equal(entry.title,q.paths[exam].title);
      assert.ok(entry.target.questions.includes(q));
      seen.add(q.id);
    }
  }
  assert.equal(seen.size,10520);
  assert.equal(new Set([...drafts.byId.values()].map(q=>q.prompt.trim().toLowerCase())).size,10520);
});
test('search separates repeated titles and filters subjects and planner extras',()=>{
  const advanced=practiceDirectory(courses.advanced,banks);
  const neet=practiceDirectory(courses.neet,banks);
  const ids=(...args)=>findPracticeSets(...args).map(e=>e.target.id);
  assert.deepEqual(ids(advanced,'mole concept','Chemistry').slice(0,2),['mole','t67-11']);
  assert.deepEqual(ids(advanced,'tangents and normals').slice(0,2),['t45-04','t60-01']);
  assert.deepEqual(ids(neet,'dosage compensation','Biology'),['px-genetics-11']);
  assert.deepEqual(ids(neet,'dosage compensation','Physics'),[]);
  assert.deepEqual(ids(advanced,'dosage compensation'),[]);
  assert.deepEqual(ids(neet,'  '),[]);
  assert.equal(ids(neet,'Hardy-Weinberg')[0],'n-evolution-07');
  assert.equal(ids(neet,'botany planner extra').length,43);
});
