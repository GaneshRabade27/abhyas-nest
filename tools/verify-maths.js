// Check final prompts and options with separate reference calculations.
// The four quantities and their parameter domain are shared design inputs.
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {maths,starter,physics,chemistry,drafts} from './build.js';
import {courses} from '../core/catalog.js';
import {grade,validatePack} from '../core/index.js';
import {reference,challenges} from './maths-reference.js';

const inputs=[2,3,4,5,6,7];
function integer(x,id) {
  // Reference trig, quadrature and finite difference results can be approximate.
  assert.ok(Number.isFinite(x)&&Math.abs(x-Math.round(x))<1e-5,id+' noninteger result '+x);
  return +Math.round(x).toFixed(0);
}
function parse(prompt,pattern){
  const match=prompt.match(pattern);
  assert.ok(match,'Missing numerical clue in '+prompt);
  return match.slice(1);
}
function checkGrid(id) {
  return inputs.map(n=>reference[id](n).map(v=>integer(v,id)));
}
export function resolveMaths(q){
  const {prompt,mathsTarget:id}=q;
  const slot=Number(q.id.slice(-2));
  const grid=checkGrid(id);
  const values=i=>grid.map(row=>row[i]);
  let expected,method,evidence;
  const unique=(column,y)=>{
    const ns=inputs.filter(n=>column[n-2]===y);
    assert.equal(ns.length,1,q.id+' ambiguous inverse');
    return ns[0];
  };
  const read=(n,j)=>grid[n-2][j];
  if([1,2,3,5].includes(slot)){
    const n=+parse(prompt,/ Take n = (\d+)\. Find /)[0];
    const j=slot===5?3:slot-1;
    expected=read(n,j);
    method='Direct calculation';
    evidence='n = '+n+' gives '+expected;
  } else if([4,6,7].includes(slot)){
    const y=+parse(prompt,/ equals (-?\d+), find /)[0];
    const j=slot===4?0:slot===6?1:2;
    const n=unique(values(j),y);
    expected=slot===4?n:read(n,slot===6?2:0);
    method=slot===4?'Recover input':'Recover and substitute';
    evidence='For n = 2…7, outputs are '+values(j).join(', ')+'. Only n = '+n+' produces '+y+'.';
    assert.ok(q.solution.includes('Only n = '+n+' fits.'),q.id);
  } else if(slot===8){
    const y=+parse(prompt,/R₁ \+ R₂ = (-?\d+), find /)[0];
    const sums=grid.map(([a,b])=>a+b);
    const n=unique(sums,y);
    expected=read(n,3);
    method='Two quantities and an inverse';
    evidence='Sums for n = 2…7 are '+sums.join(', ')+'. Recover n = '+n+', then obtain '+expected;
    assert.ok(q.solution.includes('Only n = '+n+' fits.'),q.id);
  } else if(slot===9){
    const [lo,op,hi]=parse(prompt,/R₁ ≥ (-?\d+) and R₂ ([≤≥]) (-?\d+), compute /);
    const ns=inputs.filter(n=>read(n,1)>=+lo&&(op==='≤'?read(n,3)<=+hi:read(n,3)>=+hi));
    assert.ok([2,3].includes(ns.length),q.id);
    const terms=ns.map(n=>read(n,2));
    expected=terms.reduce((s,x)=>s+x,0);
    method='Intersect constraints and sum';
    evidence='Eligible inputs '+ns.join(', ')+' give terms '+terms.join(', ')+'. Total '+expected;
    assert.ok(q.solution.includes('Keep {'+ns.join(', ')+'}')&&q.solution.includes('Add the values '+terms.join(', ')+'.'),q.id);
  } else {
    assert.equal(slot,10);
    const raw=challenges[id]();
    expected=integer(raw,id);
    method='Individual challenge';
    evidence='Reference result ≈ '+Number(raw.toPrecision(10))+'. Check: '+String(challenges[id]).slice(4);
  }
  assert.ok(Number.isSafeInteger(expected)&&q.options.length===4,q.id);
  assert.ok(q.options.every(x=>/^-?\d+$/.test(x)),q.id);
  assert.equal(new Set(q.options.map(Number)).size,4,q.id+' duplicate option');
  const matches=q.options.flatMap((o,i)=>Number(o)===expected?[i]:[]);
  assert.equal(matches.length,1,q.id+' needs one correct choice');
  assert.equal(matches[0],q.key,q.id+' bad key');
  assert.ok(q.solution.endsWith('Answer: '+expected+'.'),q.id+' solution mismatch');
  return {method,evidence,expected};
}
function path(t,exam) {
  const info=t.paths[exam];
  if(!info)return '';
  const topic=courses[exam].nodes.find(n=>n.id===info.nodeId);
  assert.equal(topic.subject,'Mathematics');
  return t.subtopicId?topic.name+' > '+info.title:topic.name;
}
export function reviewMaths(){
  const rows=[],seen=[...starter.questions,...physics.questions,...chemistry.questions];
  const ids=[...maths.index.keys()].sort();
  assert.deepEqual(Object.keys(reference).sort(),ids);
  assert.deepEqual(Object.keys(challenges).sort(),ids);
  for(let i=0;i<maths.questions.length;i+=400){
    const part=maths.questions.slice(i,i+400);
    validatePack({version:1,title:'Maths',license:'MIT',creator:'Abhyas Nest',questions:part},seen);
    seen.push(...part);
  }
  for(const t of maths.index.values()){
    const jee=path(t,'jee'),advanced=path(t,'advanced');
    assert.ok((jee||advanced)&&!t.paths.neet);
    const expected=['Easy','Easy','Easy','Easy','Medium','Medium','Medium','Hard','Hard','Hard'];
    assert.deepEqual(t.questions.map(q=>q.difficulty),expected);
    for(const exam of Object.keys(t.paths)){
      const attempts=t.questions.map(q=>({id:q.id,answer:q.key}));
      assert.ok(grade(starter.questions,exam,attempts,drafts).every(r=>r.status==='correct'&&r.topic===t.paths[exam].title));
    }
    for(const q of t.questions){
      assert.equal(q.reviewStatus,'pending');
      assert.equal(q.aiReviewStatus,'ai_reviewed');
      assert.doesNotMatch(JSON.stringify(q),/NaN|undefined|Infinity/);
      rows.push({q,jee,advanced,kind:t.subtopicId?'Subtopic':'Topic',...resolveMaths(q)});
    }
  }
  assert.equal(rows.length,1110);
  return rows;
}
function cell(v){
  const s=String(v);
  const safe=/^\s*[=+@-]/.test(s)&&!Number.isFinite(+s)?"'"+s:s;
  return '"'+safe.replaceAll('"','""')+'"';
}
export function mathsCSV(rows) {
  const line=xs=>xs.map(cell).join(',')+'\r\n';
  let csv='\uFEFF'+line(['Question ID','Target ID','Type','JEE Main','JEE Advanced','Difficulty',
    'Question','A','B','C','D','Key','Answer','Solution','AI status','Check method','Reference answer',
    'Verification evidence','Result','Teacher status','Reviewer','Comments']);
  for(const {q,kind,jee,advanced,method,expected,evidence} of rows)csv+=line([q.id,q.mathsTarget,kind,jee,advanced,
    q.difficulty,q.prompt,...q.options,'ABCD'[q.key],q.options[q.key],q.solution,q.aiReviewStatus,method,
    expected,evidence,'Pass',q.reviewStatus,'','']);
  return csv;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const rows=reviewMaths();
  if(process.argv.includes('--json'))process.stdout.write(JSON.stringify(rows,null,2)+'\n');
  else process.stdout.write(mathsCSV(rows));
}
