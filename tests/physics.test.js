import test from 'node:test';
import assert from 'node:assert/strict';
import {courses} from '../core/catalog.js';
import {grade,validatePack,validateState,newState,reviewQueue} from '../core/index.js';
import {makePhysicsBank,physicsTargetId} from '../core/physics.js';
import {physicsModels} from '../core/physics-models.js';
import {physics,starter} from '../tools/build.js';

const pack=questions=>({version:1,title:'Draft',creator:'Abhyas Nest',license:'MIT',questions});
const answer=q=>({id:q.id,answer:q.key,seconds:35});
test('every mapped Physics topic and subtopic has 4 Easy, 3 Medium and 3 Hard items',()=>{
  const counts={};
  for(const course of Object.values(courses)){
    let n=0;
    for(const node of course.nodes.filter(n=>n.subject==='Physics')){
      for(const sub of [null,...node.subtopics]){
        const t=physics.index.get(physicsTargetId(node.id,sub?.id));
        const exam=course.exam;
        assert.deepEqual(t.paths[exam],{nodeId:node.id,title:sub?.title||node.name});
        assert.deepEqual(t.questions.map(q=>q.difficulty),
          ['Easy','Easy','Easy','Easy','Medium','Medium','Medium','Hard','Hard','Hard']);
        validatePack(pack(t.questions),starter.questions);
        const items=grade(starter.questions,exam,t.questions.map(answer),physics);
        assert.ok(items.every(i=>i.status==='correct' && i.topic===t.paths[exam].title));
        n++;
      }
    }
    counts[course.exam]=n;
  }
  assert.deepEqual(counts,{jee:137,advanced:113,neet:262});
  assert.equal([...physics.index.values()].filter(t=>!t.subtopicId).length,33);
  assert.equal(physics.index.size,279);
});
test('the bank is deterministic with distinct stems, reserved ids and pending review',()=>{
  assert.equal(physics.questions.length,2790);
  assert.equal(physics.byId.size,2790);
  assert.equal(new Set(physics.questions.map(q=>q.prompt.toLowerCase())).size,2790);
  assert.ok(physics.questions.every(q=>q.reviewStatus==='pending' && !/NaN|undefined|Infinity/.test(JSON.stringify(q))));
  assert.deepEqual(makePhysicsBank(courses).questions,physics.questions);
  const state=newState();
  state.packs.push(pack([physics.questions[0]]));
  assert.throws(()=>validateState(state,starter.questions,physics),/already used/);
});
test('a NEET-only draft is reviewable and survives restore without expanding the starter bank',()=>{
  const q=physics.index.get('n-fluid-08').questions[0];
  const attempt=[{...answer(q),answer:(q.key+1)%4}];
  assert.throws(()=>grade([], 'jee',attempt,physics),/outside/);
  const state=newState(), at=Date.now();
  const items=grade([], 'neet',attempt,physics);
  state.history.push({uid:'trial',name:'Physics',kind:'practice',exam:'neet',at,items});
  const saved=JSON.parse(JSON.stringify(state));
  assert.equal(validateState(saved,starter.questions,physics).length,64);
  assert.equal(reviewQueue(saved.history,'neet',at)[0].id,q.id);
  assert.deepEqual(reviewQueue(saved.history,'jee',at),[]);
  saved.history[0].items[0].status='correct';
  assert.throws(()=>validateState(saved,starter.questions,physics),/inconsistent/);
});
test('each numeric model has positive finite values and strict trends throughout the sampled grid',()=>{
  for(const [id,[,,,,dx,dy,f]] of Object.entries(physicsModels)){
    const a=new Set(),b=new Set();
    for(let i=2;i<=7;i++) for(let j=2;j<=7;j++){
      const z=f(dx*i,dy*j);
      assert.ok(Number.isFinite(z)&&z>0,id);
      if(i<7) a.add(Math.sign(f(dx*(i+1),dy*j)-z));
      if(j<7) b.add(Math.sign(f(dx*i,dy*(j+1))-z));
    }
    for(const direction of [a,b])assert.ok(direction.size===1&&!direction.has(0),id);
    const rows=physics.index.get(id).questions;
    const [x,y]=rows[0].prompt.match(/For x = ([\d.]+), y = ([\d.]+),/).slice(1).map(Number);
    const z=f(x,y);
    assert.ok(Math.abs(Number(rows[0].options[rows[0].key])/z-1)<0.00001,id);
    const corners=[3,5].flatMap(i=>[4,6].map(j=>f(dx*i,dy*j)));
    const span=100*(Math.max(...corners)-Math.min(...corners))/f(4*dx,5*dy);
    assert.ok(Math.abs(Number(rows[8].options[rows[8].key])/span-1)<0.00001,id);
  }
});
test('reference calculations include unit conversions, thermal mixing and radioactive decay',()=>{
  for(const [id,x,y,expected] of [
    ['t05-01',15,6,18],['n-fluid-08',40,2,40],['t13-02',80,40,333.15],
    ['n-therm-01',60,2,298.15],['t23-06',100,1,265.5],['n-thermallab-01',5,5,343.4],
    ['current',24,8,2],['t24-02',8,20,8*Math.PI],['n-mechlab-04',0.2,25,25],
    ['n-dual-05',3,10,0.0221],['t33-02',400,4,25],['em-t32-04',0.6,50,100]
  ]) assert.ok(Math.abs(physicsModels[id][6](x,y)-expected)<1e-8,id);
});

test('numerical answers agree with the displayed givens and calibration readings',()=>{
  const close=(value,expected)=>Math.abs(value/expected-1)<0.0001;
  const numbers=s=>s.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/g).map(Number);
  for(const [id,[,,,,dx,dy,f]] of Object.entries(physicsModels)){
    const rows=physics.index.get(id).questions;
    const key=i=>rows[i].options[rows[i].key];
    const inputs=(i,marker)=>numbers(rows[i].prompt.split(marker).at(-1));
    const [y,z]=inputs(1,'At y = ');
    assert.ok(close(f(Number(key(1)),y),z),id);
    const [fixed,y1,y2]=inputs(2,'Keep x = ');
    assert.ok(close(Number(key(2)),f(fixed,y2)/f(fixed,y1)),id);
    const [a,b]=inputs(3,'Start at ');
    const compare=v=>v>f(a,b)?'rises':'falls';
    assert.equal(key(3),compare(f(2*a,b))+' / '+compare(f(a,2*b)),id);
    const [x0,y0,xf,yf]=inputs(4,'A trial changes from ');
    assert.ok(close(Number(key(4)),100*(f(xf,yf)/f(x0,y0)-1)),id);
    const [x,reading,bias]=inputs(5,'At x = ');
    const factor=1+(rows[5].prompt.includes('% above')?bias:-bias)/100;
    assert.ok(close(f(x,Number(key(5)))*factor,reading),id);
    const invalid=rows[6].options.filter(option=>{
      const [x,y,z]=numbers(option);
      return !close(f(x,y),z);
    });
    assert.deepEqual(invalid,[key(6)],id);
    const [ay,az,bx,bz]=inputs(7,'Trial A has y = ');
    const grid=[2,3,4,5,6,7];
    const ax=grid.map(i=>i*dx).find(v=>close(f(v,ay),az));
    const by=grid.map(i=>i*dy).find(v=>close(f(bx,v),bz));
    assert.ok(close(Number(key(7)),f(ax,by)),id);
    const [offset,rx,ry,display,target]=inputs(9,'D = k·z + ');
    const k=(display-offset)/f(rx,ry);
    const matches=rows[9].options.filter(option=>close(k*f(...numbers(option))+offset,target));
    assert.deepEqual(matches,[key(9)],id);
  }
});
