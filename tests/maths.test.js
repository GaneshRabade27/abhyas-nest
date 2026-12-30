import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createHash} from 'node:crypto';
import {courses} from '../core/catalog.js';
import {grade,newState,summarize,validateState,reviewQueue} from '../core/index.js';
import {makeMathsBank} from '../core/maths.js';
import {mathsCases} from '../core/maths-data.js';
import {drafts,maths,starter} from '../tools/build.js';
import {reference} from '../tools/maths-reference.js';
import {resolveMaths,reviewMaths,mathsCSV} from '../tools/verify-maths.js';
import {makeServer} from '../server.js';

const answer=q=>({id:q.id,answer:q.key,seconds:13});
test('all Mathematics paths give the correct 4/3/3 set with exam-specific grading',()=>{
  const counts={},seen=new Set();
  for(const [exam,course] of Object.entries(courses)){
    const nodes=course.nodes.filter(n=>n.subject==='Mathematics');
    counts[exam]=[nodes.length,0];
    for(const node of nodes){
      for(const part of [null,...node.subtopics]){
        if(part)counts[exam][1]++;
        const id=part?.id||node.id;
        seen.add(id);
        const t=maths.index.get(id);
        assert.equal(t.paths[exam].nodeId,node.id);
        assert.ok(t.paths[exam].title.includes(part?.title||node.name));
        const items=grade([],exam,t.questions.map(answer),drafts);
        assert.equal(summarize(items).score,40);
        assert.ok(items.every(r=>r.topic===t.paths[exam].title));
      }
    }
  }
  assert.deepEqual(counts,{jee:[21,53],advanced:[22,81],neet:[0,0]});
  assert.equal(seen.size,111);
  assert.deepEqual(Object.keys(mathsCases).sort(),[...seen].sort());
  assert.equal(maths.byId.size,1110);
  assert.equal([...maths.index.values()].filter(t=>t.paths.advanced&&t.paths.jee).length,66);
  const conics=['t46-05','t47-05','t48-05'].map(k=>maths.index.get(k).paths.advanced.title);
  assert.equal(new Set(conics).size,3);
});
test('all 2,664 quantity evaluations agree with reference calculations',()=>{
  for(const [k,rows] of Object.entries(mathsCases)){
    for(let n=2;n<=7;n++){
      const target=reference[k](n);
      for(let j=0;j<4;j++){
        const v=rows[j+1][2](n);
        assert.ok(Number.isSafeInteger(v)&&Math.abs(target[j]-v)<1e-6,k+' at n='+n+' column '+j);
      }
    }
  }
});
test('all 1,110 questions pass the answer review, including 111 individual challenges',()=>{
  const rows=reviewMaths();
  assert.equal(rows.filter(r=>r.kind==='Topic').length,220);
  assert.equal(rows.filter(r=>r.method==='Individual challenge').length,111);
  assert.equal(mathsCSV(rows).trimEnd().split('\r\n').length,1111);
  assert.deepEqual(makeMathsBank(courses).questions,maths.questions);
  const digest=createHash('sha256').update(JSON.stringify(maths.questions)).digest('hex');
  assert.equal(digest,'fff9f402e4bde03afcb943e8bd32c19af43ea3a5353abba58827624874d6f207','Review changed content before renewing the snapshot');
});
test('wrong keys, duplicate choices, altered inverse clues and conflicting solutions fail review',()=>{
  for(const q of maths.index.get('t58-10').questions){
    const wrong=(q.key+1)%4;
    assert.throws(()=>resolveMaths({...q,key:wrong}),/bad key/);
    const options=[...q.options];options[wrong]=options[q.key];
    assert.throws(()=>resolveMaths({...q,options}),/duplicate option/);
    assert.throws(()=>resolveMaths({...q,solution:q.solution+' Answer: 99999.'}),/solution mismatch/);
  }
  const q=maths.index.get('sets').questions[3];
  assert.throws(()=>resolveMaths({...q,prompt:q.prompt.replace(/equals \d+/,'equals 1000')}),/ambiguous inverse/);
});
test('Maths history and mistakes round trip without leaking to other exam paths',()=>{
  const q=maths.index.get('t65-07').questions[9];
  const state=newState();
  const items=grade([],'advanced',[{id:q.id,answer:(q.key+1)%4}],drafts);
  state.history.push({uid:'maths',at:15,exam:'advanced',name:'Maths practice',kind:'practice',practiceEdition:4,items});
  validateState(JSON.parse(JSON.stringify(state)),starter.questions,drafts);
  assert.equal(reviewQueue(state.history,'advanced',15)[0].id,q.id);
  for(const exam of ['jee','neet'])assert.throws(()=>grade([],exam,[answer(q)],drafts),/outside/);
});
test('both Maths endpoints, cross-exam guards and answer submission',async t=>{
  const server=makeServer().listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>server.close());
  const url='http://127.0.0.1:'+server.address().port+'/api/v1/';
  for(const route of ['maths/advanced/t47-05','mathematics/jee/sets']){
    const set=await (await fetch(url+route)).json();
    assert.equal(set.questions.length,10);
    const graded=await (await fetch(url+'grade',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({exam:set.exam,answers:set.questions.map(answer)})})).json();
    assert.equal(graded.summary.score,40);
  }
  for(const route of ['maths/neet/sets','maths/jee/t47-05','maths/jee/bond','physics/jee/sets'])
    assert.equal((await fetch(url+route)).status,404);
});
