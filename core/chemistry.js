import {chemFacts,chemModels,chemCases,chemExtras} from './chemistry-data.js';

export const chemistryMix = {Easy:4,Medium:3,Hard:3};

// Seeded permutations keep option keys consistent in saved sessions and CSVs.
function chemTools(id) {
  let seed=401;
  for(const c of id)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
  const pick=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296);};
  const permute=a=>{
    const b=a.slice();
    for(let i=b.length-1;i>0;i--){
      const j=pick(i+1);
      [b[i],b[j]]=[b[j],b[i]];
    }
    return b;
  };
  const mcq=(prompt,answer,others,solution)=>{
    const alternatives=[...new Set(others)].filter(v=>v!==answer);
    if(alternatives.length<3)throw Error('Check distractors for '+id+' '+prompt);
    const options=permute([answer,...alternatives.slice(0,3)]);
    return {prompt,options,key:options.indexOf(answer),solution};
  };
  return {pick,permute,mcq};
}

function conceptSet(id,{pick,permute,mcq}) {
  const [category,facts,note]=chemFacts[id];
  const lead=category[0].toUpperCase()+category.slice(1)+' · ';
  const A=i=>facts[i][0], B=i=>facts[i][1];
  const indices=[0,1,2,3,4,5];
  const explain=seq=>seq.map(i=>A(i)+' → '+B(i)).join('. ')+'. '+note;
  const rows=[];
  for(const i of [0,1,2,3]) {
    rows.push(mcq(lead+'Which option matches “'+A(i)+'”?',B(i),permute(indices.map(B)),explain([i])));
  }
  // All four records differ in the first two tasks. Each distractor comes
  // from the same six-item reference, so lengths cannot identify the key.
  function audit(seq,findError) {
    const other=indices.filter(x=>!seq.includes(x));
    const odd=pick(4);
    const records=seq.map((n,i)=>A(n)+' → '+B(((i===odd)===findError)?other[i%2]:n));
    // In the single-correct case cycle the three wrong outcomes to avoid repetition.
    if(!findError) {
      const wrong=[0,1,2,3].filter(v=>v!==odd);
      wrong.forEach((pos,i)=>records[pos]=A(seq[pos])+' → '+B(seq[wrong[(i+1)%3]]));
    }
    return mcq(lead+(findError?'One entry is incorrect. Which one needs correcting?':'Which entry is correctly matched?'),
      records[odd],records,explain(seq));
  }
  rows.push(audit([1,3,4,5],false));
  rows.push(audit([0,2,5,4],true));
  const paired=(seq,orders)=>{
    const answer=order=>order.map(i=>B(seq[i])).join('  /  ');
    const opts=orders.map(answer);
    return mcq(lead+'Which sequence matches these entries in order? '+seq.map((i,k)=>'('+(k+1)+') '+A(i)).join('   '),
      opts[0],opts,explain(seq));
  };
  rows.push(paired([4,2,5],[[0,1,2],[1,0,2],[0,2,1],[1,2,0]]));
  function statements(seq) {
    const choices=permute([[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]);
    const truePair=choices[0];
    const bad=[0,1,2,3].filter(x=>!truePair.includes(x));
    const replacements=permute(indices.filter(i=>!seq.includes(i)));
    const statements=seq.map((i,k)=>'('+(k+1)+') '+A(i)+' → '+B(truePair.includes(k)?i:replacements[bad.indexOf(k)])).join('   ');
    const labels=choices.map(pair=>pair.map(v=>v+1).join(' and '));
    return mcq(lead+'Exactly two reported matches are valid. Identify both. '+statements,
      labels[0],labels,explain(seq));
  }
  rows.push(statements(permute([1,2,4,5])));
  rows.push(paired(permute([0,3,4,5]),[[0,1,2,3],[1,0,2,3],[0,1,3,2],[1,0,3,2]]));
  const seq=permute(indices);
  const split=1+pick(5);
  const wrong=seq.slice(0,split+1);
  const mixed=permute(indices).map(i=>{
    const pos=wrong.indexOf(i);
    return A(i)+' → '+B(pos<0?i:wrong[(pos+1)%wrong.length]);
  });
  rows.push(mcq(lead+'How many of these six entries need correction? '+mixed.map((p,i)=>'('+(i+1)+') '+p).join('   '),
    String(wrong.length),permute(['2','3','4','5','6']),explain(seq)+' The incorrect entries concern '+wrong.map(A).join(', ')+'.'));
  return rows;
}

const chemFmt=v=>String(Number(v.toPrecision(6)));
function calculationSet(id,{pick,permute,mcq}) {
  const [scene,xLabel,yLabel,zLabel,dx,dy,fn,rule]=chemModels[id];
  const f=chemFmt;
  const intro=scene+' Use x = '+xLabel+', y = '+yLabel+' and z = '+zLabel+'. ';
  const run=(i,j)=>{
    const x=+f(dx*i),y=+f(dy*j),z=fn(x,y);
    if(!Number.isFinite(z))throw Error('Invalid Chemistry inputs '+id);
    return {x,y,z,pair:'('+x+', '+y+')',desc:'x = '+x+', y = '+y+' gives z ≈ '+f(z)};
  };
  const calc=(prompt,value,solution,choices=[])=>{
    const nums=[...choices,...permute([0.5,1.5,2,0.25,1.25,3,0.75]).map(k=>value===0?k:k*value)];
    return mcq(intro+prompt,f(value),nums.map(f),rule+' '+solution);
  };
  const show=trials=>trials.map(r=>r.desc).join('. ')+'.';
  const rows=[],a=run(2+pick(6),2+pick(6));
  rows.push(calc('For x = '+a.x+' and y = '+a.y+', what is z?',a.z,a.desc+'.'));
  for(const name of ['x','y']){
    const fixed=name==='x'?'y':'x';
    const cases=[2,3,5,7].map(i=>name==='x'?run(i,4):run(6,i));
    const b=cases[pick(4)];
    rows.push(calc('When '+fixed+' = '+b[fixed]+' and z ≈ '+f(b.z)+', which value of '+name+' fits?',b[name],
      'Test each possible '+name+'. '+show(cases),cases.map(v=>v[name])));
  }
  const b=run(4,2),c=run(4,5),d=run(3,7),e=run(6,3);
  rows.push(calc('At x = '+b.x+' the second input changes from '+b.y+' to '+c.y+'. What is the signed change in z (final minus initial)?',c.z-b.z,show([b,c])+' Subtract in that order to get '+f(c.z-b.z)+'.',[b.z-c.z,c.z,b.z]));
  const ps=[run(2,4),run(3,6),run(5,2),run(7,5)];
  const odd=pick(4);
  const records=ps.map((p,i)=>p.pair+' → '+f(i===odd?fn(p.x+dx,p.y):p.z));
  rows.push(mcq(intro+'Which (x, y) → z record is inconsistent? Allow for rounding.',records[odd],records,rule+' '+show(ps)+' Correct the value at '+ps[odd].pair+'.'));
  rows.push(calc('Two independent samples have (x, y) = '+d.pair+' and '+e.pair+'. What is the arithmetic mean of their z values?',(d.z+e.z)/2,show([d,e])+' Add and halve to get '+f((d.z+e.z)/2)+'.',[d.z,e.z,d.z+e.z]));
  const param=run(5,6);
  rows.push(calc('The reported x is '+f(param.x*1.25)+', which is 25% too high. The true y is '+param.y+'. Find z after correcting x.',param.z,
    'Divide the reported x by 1.25. '+param.desc+'.',[fn(param.x*1.25,param.y),fn(param.x*0.9375,param.y)]));
  const one=run(3,5),two=run(7,4),mix=run(3,4);
  rows.push(calc('A has y = '+one.y+' and z ≈ '+f(one.z)+'. B has x = '+two.x+' and z ≈ '+f(two.z)+'. Predict z using x from A and y from B.',mix.z,show([one,two])+' Recombine the missing inputs. '+mix.desc+'.',[one.z,two.z,fn(two.x,one.y)]));
  const corners=[run(3,3),run(3,7),run(6,3),run(6,7)];
  const sorted=corners.map(r=>r.z).sort((a,b)=>a-b);
  const span=sorted[3]-sorted[0];
  rows.push(calc('The allowed x values are '+corners[0].x+' and '+corners[2].x+'. The allowed y values are '+corners[0].y+' and '+corners[1].y+'. Find the range (maximum minus minimum) of z over all four combinations.',span,show(corners)+' Subtract '+f(sorted[0])+' from '+f(sorted[3])+' to obtain '+f(span)+'.',[sorted[3],sorted[0],span/2]));
  const table=[run(2,3),run(4,7),run(5,4),run(7,2),run(7,7),run(2,2),run(6,5),run(3,6)]
    .filter((r,i,all)=>all.findIndex(s=>f(s.z)===f(r.z))===i).slice(0,4);
  if(table.length!==4)throw Error('Need four distinct outcomes for '+id);
  const winner=pick(4);
  const target=table[winner];
  const hidden=run(6,6);
  const total=hidden.z+target.z;
  rows.push(mcq(intro+'The sum of z across two independent records is '+f(total)+'. One record uses '+hidden.pair+'. Which (x, y) pair belongs to the other record? Allow for rounding.',
    target.pair,table.map(t=>t.pair),rule+' '+hidden.desc+'. Subtract this from the sum to obtain '+f(target.z)+'. '+show(table)));
  return rows;
}

export function makeChemistryBank(courses) {
  const index=new Map();
  for(const c of Object.values(courses)) for(const node of c.nodes) {
    if(node.subject!=='Chemistry')continue;
    for(const sub of [null,...node.subtopics]) {
      const id=sub?.id||node.id;
      if(!index.has(id))index.set(id,{id,subtopicId:sub?.id||null,paths:{}});
      const target=index.get(id);
      if(target.paths[c.exam])throw Error('Duplicate Chemistry path '+id);
      target.paths[c.exam]={nodeId:node.id,title:sub?.title||node.name};
    }
  }
  const questions=[];
  for(const t of index.values()) {
    const id=t.id,tools=chemTools(id);
    const items=Object.hasOwn(chemModels,id)?calculationSet(id,tools):conceptSet(id,tools);
    if(!t.subtopicId || Object.hasOwn(chemExtras,id)) {
      const [prompt,answer,b,c,d,solution]=chemCases[id] || chemExtras[id];
      items[9]=tools.mcq(prompt,answer,[b,c,d],solution);
    }
    t.questions=items.map((q,i)=>({...q,id:'c04-'+id+'-'+String(i+1).padStart(2,'0'),
      subject:'Chemistry',topic:Object.values(t.paths)[0].title,chemistryTarget:id,
      difficulty:i<4?'Easy':i<7?'Medium':'Hard',reviewStatus:'pending',aiReviewStatus:'ai_reviewed',paths:t.paths}));
    questions.push(...t.questions);
  }
  return {index,questions,byId:new Map(questions.map(q=>[q.id,q]))};
}

export function combineDrafts(...banks) {
  const byId=new Map();
  for(const bank of banks) for(const [id,q] of bank.byId){
    if(byId.has(id))throw Error('Draft ID collision '+id);
    byId.set(id,q);
  }
  return {byId};
}
