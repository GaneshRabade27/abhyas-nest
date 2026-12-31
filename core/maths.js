import {mathsCases} from './maths-data.js';
export const mathsMix={Easy:4,Medium:3,Hard:3};
const mathRange=[2,3,4,5,6,7];
function mathItems(id) {
  const [scene,...rows]=mathsCases[id];
  const [problem,answer,proof]=rows.pop();
  let seed=97;
  for(const ch of id)seed=(Math.imul(seed,131)+ch.charCodeAt(0))>>>0;
  function pick(n) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(seed/2**32*n);
  }
  const sample=a=>a[pick(a.length)];
  const shuffle=a=>{
    for(let i=a.length-1;i>0;i--){const j=pick(i+1);[a[i],a[j]]=[a[j],a[i]];}
    return a;
  };
  const result=[];
  function add(prompt,value,reason,others=[]){
    if(!Number.isSafeInteger(value))throw Error('Invalid answer '+id+' '+value);
    const offset=Math.max(2,Math.round(Math.abs(value)/8));
    const nearby=shuffle([1,-1,2,-2,offset,-offset,offset+1,-offset-1].map(d=>value+d));
    const wrong=[...new Set([...others,...nearby])].filter(x=>Number.isSafeInteger(x)&&x!==value&&(value<0||x>=0));
    const options=shuffle([value,...wrong.slice(0,3)]).map(String);
    result.push({prompt,options,key:options.indexOf(String(value)),solution:reason+' Answer: '+value+'.'});
  }
  const name=j=>rows[j][0];
  const f=(j,n)=>rows[j][2](n);
  const formula=j=>String(rows[j][2]).split('=>')[1].trim()
    .replaceAll('**','^').replaceAll('*',' × ').replaceAll('choose(','C(').replaceAll('fact(','factorial(')
    .replaceAll('^2','²').replaceAll('^3','³').replaceAll('^4','⁴')
    .replaceAll('+',' + ').replaceAll('-',' − ').replaceAll('/',' / ').trim();
  const explain=j=>rows[j][1]+'. For '+name(j)+', use '+formula(j)+'.';
  const sub=(j,n)=>explain(j)+' At n = '+n+' this gives '+f(j,n)+'.';
  const range=scene+' Assume n is an integer from 2 to 7 inclusive. ';
  const values=j=>mathRange.map(n=>f(j,n));
  const list=a=>a.join(', ');
  const direct=j=>{
    const n=sample(mathRange);
    add(scene+' Take n = '+n+'. Find '+name(j)+'.',f(j,n),sub(j,n),
      [f(j,n>2?n-1:n+1),...shuffle(values(j))]);
  };
  for(const j of [0,1,2])direct(j);
  function inverse(a,b){
    const v=values(a);
    const n=sample(mathRange.filter(k=>v.indexOf(f(a,k))===v.lastIndexOf(f(a,k))));
    if(!n)throw Error('No unique input '+id);
    const clue='If '+name(a)+' equals '+f(a,n)+', ';
    const explainInput=explain(a)+' At n = 2 through 7 the values are '+list(v)+', respectively. Only n = '+n+' fits.';
    if(b===undefined)add(range+clue+'find n.',n,explainInput,shuffle([...mathRange]));
    else add(range+clue+'find '+name(b)+' for the same n.',f(b,n),explainInput+' '+sub(b,n),shuffle(values(b)));
  }
  inverse(0);
  direct(3);
  inverse(1,2);
  inverse(2,0);
  const totals=mathRange.map(n=>f(0,n)+f(1,n));
  const n=sample(mathRange.filter(k=>totals.indexOf(totals[k-2])===totals.lastIndexOf(totals[k-2])));
  if(!n)throw Error('Ambiguous total '+id);
  add(range+'Let R₁ be '+name(0)+' and R₂ be '+name(1)+'. If R₁ + R₂ = '+totals[n-2]+', find '+name(3)+'.',
    f(3,n),explain(0)+' '+explain(1)+' For n = 2 through 7 the sums are '+list(totals)+', respectively. Only n = '+n+' fits. '+sub(3,n),shuffle(values(3)));
  // Retain two or three admissible inputs, with each restriction doing useful work.
  const pairs=[];
  for(const lower of values(1))for(const upper of values(3))for(const sign of [1,-1]){
    const eligible=mathRange.filter(k=>f(1,k)>=lower);
    const other=mathRange.filter(k=>sign*f(3,k)<=sign*upper);
    const both=eligible.filter(k=>other.includes(k));
    if([2,3].includes(both.length)&&both.length<Math.min(eligible.length,other.length))pairs.push({lower,upper,sign,both,eligible,other});
  }
  if(!pairs.length)throw Error('Missing joint constraints '+id);
  const {lower,upper,sign,both,eligible,other}=sample(pairs);
  const terms=both.map(k=>f(2,k)),total=terms.reduce((a,b)=>a+b,0);
  add(range+'Let R₁ be '+name(1)+' and R₂ be '+name(3)+'. For each n satisfying both R₁ ≥ '+lower+' and R₂ '+(sign===1?'≤':'≥')+' '+upper+', compute '+name(2)+'. Find the sum of these results.',
    total,explain(1)+' '+explain(3)+' The first condition gives n in {'+list(eligible)+'} and the second gives {'+list(other)+'}. Keep {'+list(both)+'}. '+explain(2)+' Add the values '+list(terms)+'.',
    [total-terms[0],total-terms.at(-1),total+f(2,other.find(k=>!both.includes(k)))]);
  add(problem,answer,proof);
  return result;
}
// Three conics share a subtopic label. Keep progress and selectors unambiguous.
export function mathsTitle(node,sub){
  if(!sub)return node.name;
  return node.id==='conics' ? sub.chapter+' · '+sub.title :
    node.name===sub.title ? sub.title+' · Subtopic' : sub.title;
}
export function makeMathsBank(courses){
  const index=new Map(),questions=[];
  for(const course of Object.values(courses))for(const node of course.nodes){
    if(node.subject!=='Mathematics')continue;
    for(const sub of [null,...node.subtopics]){
      const id=sub?.id||node.id;
      if(!index.has(id))index.set(id,{id,subtopicId:sub?.id||null,paths:{}});
      const t=index.get(id);
      if(t.paths[course.exam])throw Error('Duplicate mathematics target '+id);
      t.paths[course.exam]={nodeId:node.id,title:mathsTitle(node,sub)};
    }
  }
  for(const t of index.values()){
    t.questions=mathItems(t.id).map((q,i)=>({...q,id:'m04-'+t.id+'-'+String(i+1).padStart(2,'0'),
      subject:'Mathematics',topic:Object.values(t.paths)[0].title,mathsTarget:t.id,
      difficulty:i<4?'Easy':i<7?'Medium':'Hard',reviewStatus:'pending',aiReviewStatus:'ai_reviewed',paths:t.paths}));
    questions.push(...t.questions);
  }
  return {index,questions,byId:new Map(questions.map(q=>[q.id,q]))};
}
