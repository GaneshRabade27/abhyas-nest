import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createHash} from 'node:crypto';
import {courses} from '../core/catalog.js';
import {grade,newState,summarize,validateState,reviewQueue} from '../core/index.js';
import {makeBiologyBank} from '../core/biology.js';
import {biologyCases} from '../core/biology-cases.js';
import {biologyExtras,biologyLectures,biologyFacts} from '../core/biology-data.js';
import {biologyReference} from '../tools/biology-reference.js';
import {drafts,biology,starter} from '../tools/build.js';
import {resolveBiology,reviewBiology,biologyCSV} from '../tools/verify-biology.js';
import {makeServer} from '../server.js';

const answer=q=>({id:q.id,answer:q.key,seconds:13});
test('all mapped NEET Biology targets and distinct planner extras have ten usable items',()=>{
  const ids=new Set();
  const nodes=courses.neet.nodes.filter(n=>n.subject==='Biology');
  assert.equal(nodes.length,32);
  for(const node of nodes)for(const part of [null,...node.subtopics]){
    const id=part?.id||node.id;
    const t=biology.index.get(id);
    assert.equal(t.scope,part?'Subtopic':'Topic');
    assert.equal(t.paths.neet.nodeId,node.id);
    assert.equal(t.paths.neet.title,part?.title||node.name);
    ids.add(id);
  }
  assert.equal(ids.size,239);
  assert.equal(Object.keys(biologyExtras).length,87);
  for(const [id,extra] of Object.entries(biologyExtras)){
    assert.ok(!ids.has(id)&&biologyLectures[id].length);
    assert.deepEqual(biology.index.get(id).paths.neet,extra);
    assert.equal(biology.index.get(id).scope,'Planner extra');
    ids.add(id);
  }
  for(const data of [biologyCases,biologyFacts,biologyReference])assert.deepEqual(new Set(Object.keys(data)),ids);
  assert.equal(biology.index.size,326);
  assert.equal(biology.byId.size,3260);
  for(const t of biology.index.values()){
    assert.deepEqual(Object.keys(t.paths),['neet']);
    assert.equal(t.questions.map(q=>q.difficulty[0]).join(''),'EEEEMMMHHH');
    assert.ok(t.questions.every(q=>q.branch===t.branch&&q.aiReviewStatus==='ai_reviewed'&&q.reviewStatus==='pending'));
    assert.equal(summarize(grade([],'neet',t.questions.map(answer),drafts)).score,40);
  }
  assert.deepEqual(makeBiologyBank(courses).questions,biology.questions);
});
test('both lecture plans are covered, with no duplicate set IDs or courses',()=>{
  for(const [branch,topics,subs,extras,total] of [['Botany',17,112,43,62],['Zoology',15,95,44,63]]){
    const targets=[...biology.index.values()].filter(t=>t.branch===branch);
    assert.deepEqual(['Topic','Subtopic','Planner extra'].map(s=>targets.filter(t=>t.scope===s).length),[topics,subs,extras]);
    assert.deepEqual(new Set(targets.flatMap(t=>t.lectures)),new Set(Array.from({length:total},(_,i)=>i+1)));
  }
});
test('Biology choice and solution audit covers all 3,260 questions',()=>{
  const rows=reviewBiology();
  assert.equal(rows.filter(r=>r.method==='Application scenario').length,326);
  assert.equal(biologyCSV(rows).trimEnd().split('\r\n').length,3261);
  for(const {q} of rows)assert.throws(()=>resolveBiology({...q,key:(q.key+1)%4}),/bad key/);
  const digest=createHash('sha256').update(JSON.stringify(biology.questions)).digest('hex');
  assert.equal(digest,'165918ccc0abf3ae7be3c22ef0177384e8b30f8f947ce6345b9259c26680d8eb','Review changes before updating the snapshot');
});
test('exercise validation catches duplicate options, altered clues and solutions',()=>{
  const set=biology.index.get('animals').questions;
  assert.equal(set[9].options[set[9].key],'Chordata');
  for(const q of set){
    const options=[...q.options];
    options[1]=options[0];
    assert.throws(()=>resolveBiology({...q,options}),/duplicate option/);
    assert.throws(()=>resolveBiology({...q,solution:q.solution+' extra'}),/solution mismatch/);
  }
  assert.throws(()=>resolveBiology({...set[0],prompt:set[0].prompt.replace(/“.*”/,'“invalid”')}),/unknown clue/);
});
test('NEET history and mistake book survive backup and restore without entering JEE',()=>{
  const q=biology.index.get('px-human-01').questions[9];
  const state=newState();
  const items=grade([],'neet',[{id:q.id,answer:(q.key+1)%4}],drafts);
  state.history.push({uid:'biology',at:15,exam:'neet',name:'Biology practice',kind:'practice',practiceEdition:5,items});
  validateState(JSON.parse(JSON.stringify(state)),starter.questions,drafts);
  assert.equal(reviewQueue(state.history,'neet',15)[0].id,q.id);
  for(const exam of ['jee','advanced'])assert.throws(()=>grade([],exam,[answer(q)],drafts),/outside/);
});
test('Biology API returns and grades topics, subtopics and planner extras only on NEET',async t=>{
  const server=makeServer().listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>server.close());
  const url='http://127.0.0.1:'+server.address().port+'/api/v1/';
  for(const id of ['flower','n-evolution-07','px-human-01']){
    const set=await (await fetch(url+'biology/neet/'+id)).json();
    assert.equal(set.questions.length,10);
    const graded=await (await fetch(url+'grade',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({exam:set.exam,answers:set.questions.map(answer)})})).json();
    assert.equal(graded.summary.score,40);
  }
  for(const route of ['biology/jee/flower','biology/advanced/human','biology/neet/sets','physics/neet/flower'])
    assert.equal((await fetch(url+route)).status,404);
});
