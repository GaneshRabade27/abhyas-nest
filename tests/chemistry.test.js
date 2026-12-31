import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {courses} from '../core/catalog.js';
import {grade,validatePack,validateState,newState,reviewQueue,summarize} from '../core/index.js';
import {chemModels,chemFacts,chemCases,chemExtras} from '../core/chemistry-data.js';
import {makeChemistryBank} from '../core/chemistry.js';
import {physics,chemistry,starter,drafts} from '../tools/build.js';
import {makeServer} from '../server.js';

const pack=questions=>({version:1,title:'Check',creator:'Abhyas Nest',license:'MIT',questions});
const answer=q=>({id:q.id,answer:q.key,seconds:25});
const solution=q=>q.options[q.key];

test('every mapped Chemistry path has ten gradable questions in the requested mix',()=>{
  const counts={};
  for(const course of Object.values(courses)){
    const exam=course.exam;
    counts[exam]=0;
    for(const n of course.nodes.filter(n=>n.subject==='Chemistry')) {
      for(const sub of [null,...n.subtopics]){
        const target=chemistry.index.get(sub?.id||n.id);
        assert.deepEqual(target.paths[exam],{nodeId:n.id,title:sub?.title||n.name});
        assert.deepEqual(target.questions.map(q=>q.difficulty),['Easy','Easy','Easy','Easy','Medium','Medium','Medium','Hard','Hard','Hard']);
        validatePack(pack(target.questions),starter.questions);
        const attempts=grade(starter.questions,exam,target.questions.map(answer),drafts);
        assert.equal(summarize(attempts).score,40);
        assert.ok(attempts.every(i=>i.topic===target.paths[exam].title));
        counts[exam]++;
      }
    }
  }
  assert.deepEqual(counts,{jee:164,advanced:159,neet:268});
  assert.equal(chemistry.index.size,336);
  assert.equal([...chemistry.index.values()].filter(t=>!t.subtopicId).length,42);
  assert.equal([...chemistry.index.values()].filter(t=>new Set(Object.values(t.paths).map(p=>p.nodeId)).size>1).length,7);
});
test('stable Chemistry IDs, unique questions and consistent pending review across subjects',()=>{
  assert.equal(drafts.byId.size,10520);
  assert.equal(chemistry.byId.size,3360);
  assert.equal(new Set(chemistry.questions.map(q=>q.prompt.toLowerCase().trim())).size,3360);
  assert.ok(chemistry.questions.every(q=>q.subject==='Chemistry' && q.reviewStatus==='pending' && !/NaN|Infinity|undefined/.test(JSON.stringify(q))));
  assert.deepEqual(makeChemistryBank(courses).questions,chemistry.questions);
  assert.equal(Object.keys(chemCases).length,42);
  for(const [id,c] of Object.entries({...chemCases,...chemExtras})){
    const q=chemistry.index.get(id).questions[9];
    assert.equal(q.prompt,c[0]);
    assert.equal(solution(q),c[1]);
  }
});
test('matching exercises have exactly one keyed correct or incorrect record',()=>{
  for(const [id,[,pairs]] of Object.entries(chemFacts)){
    const valid=new Set(pairs.map(p=>p.join(' → ')));
    assert.equal(new Set(pairs.map(p=>p[1])).size,6);
    assert.equal(new Set(pairs.map(p=>p[0])).size,6);
    const rows=chemistry.index.get(id).questions;
    for(let i=0;i<4;i++)assert.equal(solution(rows[i]),pairs[i][1]);
    for(const i of [4,5]){
      assert.deepEqual(rows[i].options.filter(v=>valid.has(v)===(i===4)),[solution(rows[i])],id);
    }
    const records=rows[7].prompt.split(/ \(\d\) /).slice(1).map(t=>t.trim());
    assert.equal(records.length,4);
    assert.equal(records.flatMap((v,i)=>valid.has(v)?[i+1]:[]).join(' and '),solution(rows[7]));
    if(!chemCases[id] && !chemExtras[id]){
      const all=rows[9].prompt.split(/ \(\d\) /).slice(1).map(t=>t.trim());
      assert.equal(all.length,6);
      assert.equal(all.filter(v=>!valid.has(v)).length,+solution(rows[9]));
    }
  }
});
test('computed items match displayed inputs including inverse problems, bias and choice tables',()=>{
  const near=(a,b)=>Math.abs(a-b)<=1e-5*Math.max(Math.abs(a),1e-9);
  const check=(q,v)=>assert.deepEqual(q.options.filter(n=>near(v,+n)),[solution(q)],q.id);
  for(const [id,[,,,,dx,dy,f]] of Object.entries(chemModels)){
    const r=chemistry.index.get(id).questions;
    const [,x,y]=r[0].prompt.match(/For x = ([\d.]+) and y = ([\d.]+)/);
    check(r[0],f(+x,+y));
    for(const i of [1,2]){
      const [,given,z]=r[i].prompt.match(/When . = ([\d.]+) and z ≈ ([-+\de.]+)/);
      const fits=r[i].options.filter(n=>near(+z,i===1?f(+n,+given):f(+given,+n)));
      assert.deepEqual(fits,[solution(r[i])],id);
    }
    check(r[3],f(4*dx,5*dy)-f(4*dx,2*dy));
    const wrong=r[4].options.filter(s=>{
      const [,x,y,z]=s.match(/\((.+), (.+)\) → (.+)/);
      return !near(f(+x,+y),+z);
    });
    assert.deepEqual(wrong,[solution(r[4])],id);
    check(r[5],(f(3*dx,7*dy)+f(6*dx,3*dy))/2);
    check(r[6],f(5*dx,6*dy));
    check(r[7],f(3*dx,4*dy));
    const z=[3,6].flatMap(i=>[3,7].map(j=>f(i*dx,j*dy)));
    check(r[8],Math.max(...z)-Math.min(...z));
    if(!chemCases[id] && !chemExtras[id]){
      const total=+r[9].prompt.match(/records is (.+?)\. One record/)[1];
      assert.deepEqual(r[9].options.filter(s=>{
        const [a,b]=s.slice(1,-1).split(', ').map(Number);
        return near(total,f(a,b)+f(6*dx,6*dy));
      }),[solution(r[9])],id);
    }
  }
});
test('reference calculations and selected chapter challenges use the intended units and keys',()=>{
  for(const [id,x,y,z] of [['mole',100,50,22],['structure',2,2,13.6],['solution',10,100,0.104],['electro',1,2,3.6],['ions',21,11,2],['enthalpy',10,300,14.9884],['eq',1,2,8],['redox',1,5,25]]){
    assert.ok(Math.abs(chemModels[id][6](x,y)-z)<1e-7);
  }
  assert.equal(solution(chemistry.index.get('mole').questions.at(-1)),(3.52/0.8/44*100/20*100).toFixed(0)+'%');
  assert.equal(solution(chemistry.index.get('bio').questions.at(-1)),(3*75+2*89-4*18)+' g/mol');
});
test('Chemistry and Physics mistakes survive restore without adding drafts to the starter pack',()=>{
  const state=newState(),at=Date.now();
  for(const q of [chemistry.index.get('mole').questions[0],physics.index.get('current').questions[1]]){
    const items=grade(starter.questions,'jee',[{...answer(q),answer:(q.key+1)%4}],drafts);
    state.history.push({uid:q.id,kind:'practice',name:q.subject,exam:'jee',items,at});
  }
  const restored=JSON.parse(JSON.stringify(state));
  assert.equal(validateState(restored,starter.questions,drafts).length,64);
  assert.equal(reviewQueue(restored.history,'jee',at).length,2);
  assert.equal(reviewQueue(restored.history,'neet',at).length,0);
  restored.history[0].items[0].status='correct';
  assert.throws(()=>validateState(restored,starter.questions,drafts),/inconsistent/);
});
test('built-in draft IDs cannot shadow imported questions or cross exam boundaries',()=>{
  const q=chemistry.index.get('solid').questions[0];
  assert.throws(()=>grade([], 'neet',[answer(q)],drafts),/outside/);
  const state=newState();
  state.packs.push(pack([q]));
  assert.throws(()=>validateState(state,starter.questions,drafts),/already used/);
});
test('HTTP provides track-specific Chemistry questions and grades while keeping Physics separate',async t=>{
  const server=makeServer().listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>server.close());
  const url='http://127.0.0.1:'+server.address().port+'/api/v1/';
  const set=await (await fetch(url+'chemistry/neet/bond')).json();
  assert.equal(set.questions.length,10);
  assert.equal((await fetch(url+'physics/neet/bond')).status,404);
  assert.equal((await fetch(url+'chemistry/neet/solid')).status,404);
  const graded=await (await fetch(url+'grade',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({exam:'neet',answers:set.questions.map(answer)})})).json();
  assert.equal(graded.summary.score,40);
});
