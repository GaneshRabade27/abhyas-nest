// Independent re-solve of the rendered beta 3 items. No production calculator
// or answer index is used to select a numerical option. Concept checks use
// the AI-reviewed association tables and parse the actual student-facing text.
import {formulaP,formulaC,referenceSteps} from './review-formulas.js';
import {appliedChecks,circuitChecks} from './review-answers.js';
import {physicsConcepts} from '../core/physics-concepts.js';
import {chemFacts} from '../core/chemistry-data.js';
import {physics,chemistry,starter} from './build.js';
import {courses} from '../core/catalog.js';
import {previousEditions} from '../core/previous-editions.js';
import {reviewNotes} from './review-notes.js';
import {grade,validatePack,tracks} from '../core/index.js';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const nums=s=>s.match(/[+-]?\d*\.?\d+(?:e[+-]?\d+)?/gi)?.map(Number)||[];
const fmt=v=>String(+v.toPrecision(6));
const near=(a,b,t=6e-6)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t*Math.max(1e-10,Math.abs(a),Math.abs(b));
const number=(v,note)=>[o=>near(+o,v),note+' → '+fmt(v)];
const literal=(v,note)=>[o=>o===v,note];
function from(prompt,marker) {
  const tail=prompt.split(marker);
  assert.equal(tail.length,2,marker+' in '+prompt);
  return nums(tail[1]);
}
// Test every value on the input grid against the two reported outputs.
function hidden(f,xKnown,yKnown,zA,zB,dx,dy) {
  const solve=(step,fn,z)=>{
    const candidates=Array.from({length:6},(_,i)=>+fmt((i+2)*step)).filter(v=>near(fn(v),z));
    assert.equal(candidates.length,1,'ambiguous hidden input '+z);
    return candidates[0];
  };
  const x=solve(dx,t=>f(t,yKnown),zA);
  const y=solve(dy,t=>f(xKnown,t),zB);
  return number(f(x,y),'Back-substitution gives x = '+x+', y = '+y);
}
function physical(q,i,f,dx,dy) {
  const read=s=>from(q.prompt,s);
  switch(i) {
    case 1: return number(f(...read('For x = ')),'Direct calculation in displayed units');
    case 2: {
      const [y,z]=read('At y = ');
      return [o=>near(f(+o,y),z),'At y = '+y+' only one proposed x gives '+z];
    }
    case 3: {
      const [x,a,b]=read('Keep x = ');
      return number(f(x,b)/f(x,a),'Divide final by initial at fixed x');
    }
    case 4: {
      const [x,y]=read('Start at x = ');
      const base=f(x,y);
      const pair=[f(2*x,y),f(x,2*y)];
      return literal(pair.map(v=>v>base?'rises':'falls').join(' / '),'Base '+fmt(base)+', separate trials '+pair.map(fmt).join(', '));
    }
    case 5:{
      const [a,b,x,y]=read('A trial changes from ');
      return number(100*(f(x,y)/f(a,b)-1),'Signed percent change, relative to the initial output');
    }
    case 6:{
      const [x,observed,bias]=read('At x = ');
      const target=observed/(1+(q.prompt.includes('% above')?1:-1)*bias/100);
      return [o=>near(f(x,+o),target),'Corrected reading ≈ '+fmt(target)+' at x = '+x];
    }
    case 7: return [o=>{const [x,y,z]=nums(o);return !near(f(x,y),z);},'Recomputed the four records. Exactly one differs.'];
    case 8:{
      const [y,za,x,zb]=read('Trial A has y = ');
      return hidden(f,x,y,za,zb,dx,dy);
    }
    case 9:{
      const [x,y,a,b]=read('Nominal inputs are x = ');
      const v=[x-a,x+a].flatMap(u=>[y-b,y+b].map(w=>f(u,w)));
      const max=Math.max(...v),min=Math.min(...v);
      return number(100*(max-min)/f(x,y),'Extremes '+fmt(min)+' to '+fmt(max)+' relative to nominal '+fmt(f(x,y)));
    }
    case 10:{
      const [offset,x,y,cal,reading]=read('D = k·z + ');
      const gain=(cal-offset)/f(x,y);
      return [o=>near(offset+gain*f(...nums(o)),reading,1.6e-5),'Infer gain ≈ '+fmt(gain)+' and check the second reading for all four pairs.'];
    }
  }
}
function chemical(q,i,f,dx,dy) {
  const read=s=>from(q.prompt,s);
  switch(i) {
    case 1:return number(f(...read('For x = ')),'Substitution in displayed units');
    case 2:case 3:{
      const [fixed,z]=read(i===2?'When y = ':'When x = ');
      return [o=>near(i===2?f(+o,fixed):f(fixed,+o),z),'Substitute each proposed input and compare with z = '+z];
    }
    case 4:{
      const [x,a,b]=read('At x = ');
      return number(f(x,b)-f(x,a),'Final minus initial, using unrounded outputs');
    }
    case 5:return [o=>{const [x,y,z]=nums(o);return !near(f(x,y),z);},'Recomputed each pair and found exactly one inconsistent output.'];
    case 6:{
      const [a,b,c,d]=read('Two independent samples have ');
      return number((f(a,b)+f(c,d))/2,'Mean of the two outputs, not of the inputs');
    }
    case 7:{
      const [shown,bias,y]=read('The reported x is ');
      const x=shown/(1+bias/100);
      return number(f(x,y),'Correct the first reading to '+fmt(x));
    }
    case 8:{
      const [y,za,x,zb]=read('A has y = ');
      return hidden(f,x,y,za,zb,dx,dy);
    }
    case 9:{
      const [a,b,c,d]=read('The allowed x values are ');
      const values=[f(a,c),f(a,d),f(b,c),f(b,d)].sort((x,y)=>x-y);
      return number(values[3]-values[0],'Span of '+values.map(fmt).join(', '));
    }
    case 10:{
      const [total,x,y]=read('The sum of z across two independent records is ');
      return [o=>near(f(x,y)+f(...nums(o)),total),'Subtract known record from total. Required output ≈ '+fmt(total-f(x,y))];
    }
  }
}
const description=(pair)=>pair.join(' → ');
function association(q,i,key,isP){
  const pairs=isP?physicsConcepts[key].slice(1):chemFacts[key][1];
  const map=new Map(pairs);
  assert.equal(pairs.length,map.size);
  if(isP){
    const left=i<=4?[q.prompt.split('Choose the result for ').at(-1).slice(0,-1)]:q.prompt.split('what results fit ').at(-1).slice(0,-1).split(' / ');
    // Some labels themselves contain a slash without the separator spaces.
    const expected=left.map(l=>{assert.ok(map.has(l),l);return map.get(l)});
    for(const label of left) {
      const join=i<=4?' corresponds to ':' → ';
      assert.ok(q.solution.includes(label+join+map.get(label)+'.'),q.id);
    }
    return literal(expected.join(' / '),left.map(l=>description([l,map.get(l)])).join(' | '));
  }
  if(i<=4){
    const label=q.prompt.split('“')[1].split('”')[0];
    assert.ok(map.has(label),label);
    assert.ok(q.solution.includes(description([label,map.get(label)])+'.'),q.id);
    return literal(map.get(label),description([label,map.get(label)]));
  }
  const valid=new Set(pairs.map(description));
  const checkRelation=s=>{
    const label=pairs.map(p=>p[0]).find(l=>s===l||s.startsWith(l+' → '));
    assert.ok(map.has(label) && q.solution.includes(description([label,map.get(label)])+'.'),q.id);
  };
  if(i===5||i===6){
    q.options.forEach(checkRelation);
    const pick=o=>valid.has(o)===(i===5);
    const chosen=q.options.find(pick);
    const entry=pairs.find(([a])=>chosen?.startsWith(a+' → '));
    assert.ok(entry);
    return [pick,(i===5?'Only valid record. ':'Only invalid record. Correct relation is ')+description(entry)];
  }
  const entries=q.prompt.split(/ \([1-6]\) /).slice(1).map(s=>s.trim());
  entries.forEach(checkRelation);
  if(i===7||i===9) {
    assert.equal(entries.length,i===7?3:4);
    assert.ok(entries.every(v=>map.has(v)));
    return literal(entries.map(v=>map.get(v)).join('  /  '),entries.map(v=>description([v,map.get(v)])).join(' | '));
  }
  const good=[],bad=[];
  entries.forEach((v,k)=>(valid.has(v)?good:bad).push(k+1));
  assert.equal(entries.length,i===8?4:6);
  if(i===8)assert.equal(good.length,2);
  return literal(i===8?good.join(' and '):String(bad.length),'Incorrect record positions: '+bad.join(', '));
}
export function solveOne(q,i,k,subject,step){
  const phys=subject==='Physics';
  const f=(phys?formulaP:formulaC)[k];
  let mode,decision,calculations=0;
  if(phys&&k==='t22-03'){
    mode='Circuit analysis';
    decision=literal(...circuitChecks[i-1]);
  } else if(!phys&&i===10&&Object.hasOwn(appliedChecks,k)){
    mode='Applied case';
    decision=literal(...appliedChecks[k]);
  } else if(f){
    mode='Numerical re-solve';
    decision=(phys?physical:chemical)(q,i,f,...step);
    // Independently check every worked substitution as well as the final key.
    const substitutions=/x = ([-+.\de]+), y = ([-+.\de]+) gives z ≈ ([-+.\de]+?)(?=\. |[.]$|,| |$)/g;
    for(const [,x,y,z] of q.solution.matchAll(substitutions)) {
      assert.ok(near(f(+x,+y),+z),q.id+' incorrect substitution for '+[x,y,z]);
      calculations++;
    }
    const count=phys?[1,4,2,3,2,4,4,3,4,5]:[1,4,4,2,4,2,1,3,4,5];
    assert.equal(calculations,count[i-1],q.id+' missing calculation');
  } else {
    mode='Concept and option review';
    decision=association(q,i,k,phys);
  }
  const [pick,evidence]=decision;
  const matches=q.options.flatMap((o,j)=>pick(o)?[j]:[]);
  assert.equal(matches.length,1,q.id+' candidates '+JSON.stringify(matches)+' '+evidence);
  assert.equal(matches[0],q.key,q.id+' key disagrees with '+evidence);
  return {mode,evidence,answer:q.options[matches[0]],calculations};
}

const sequence=['Easy','Easy','Easy','Easy','Medium','Medium','Medium','Hard','Hard','Hard'];
const label=i=>'ABCD'[i];
const exams=Object.keys(tracks);
function pathFor(target,exam) {
  const path=target.paths[exam];
  if (!path) return '';
  const parent=courses[exam].nodes.find(n=>n.id===path.nodeId);
  assert.ok(parent);
  return target.subtopicId ? parent.name+' > '+path.title : parent.name;
}
export function audit() {
  const seen=[...starter.questions], rows=[];
  for(const bank of [physics,chemistry]){
    for(let j=0;j<bank.questions.length;j+=500){
      const part=bank.questions.slice(j,j+500);
      validatePack({title:'Practice review',license:'MIT',version:1,creator:'Abhyas Nest',questions:part},seen);
      seen.push(...part);
    }
    for(const [k,t] of bank.index) {
      assert.deepEqual(t.questions.map(q=>q.difficulty),sequence,k);
      const paths=exams.map(exam=>pathFor(t,exam));
      assert.ok(paths.some(Boolean));
      for(const exam of Object.keys(t.paths)) {
        const results=grade(starter.questions,exam,t.questions.map(q=>({id:q.id,answer:q.key})),bank);
        assert.ok(results.every(r=>r.status==='correct' && r.topic===t.paths[exam].title));
      }
      t.questions.forEach((q,i)=>{
        assert.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(q)),q.id);
        assert.equal(q.aiReviewStatus,'ai_reviewed');
        assert.equal(q.reviewStatus,'pending');
        const {mode,evidence,answer,calculations}=solveOne(q,i+1,k,q.subject,referenceSteps[k]);
        const old=previousEditions[q.id];
        const was=old?.options?.[q.key]??answer;
        const change=!old?'Unchanged':was!==answer?'Answer text or value':old.options?'Other options':'Question or explanation';
        if(old) {
          assert.ok(reviewNotes[k]);
          for(const field of Object.keys(old))assert.notDeepEqual(old[field],q[field],q.id);
        }
        const f=(q.subject==='Physics'?formulaP:formulaC)[k];
        const equation=calculations?'z = '+String(f).split('=>').at(-1).trim():'';
        rows.push({q,k,paths,kind:t.subtopicId?'Subtopic':'Topic',mode,equation,evidence,answer,change,old,calculations,
          previousAnswer:old?was:'',note:old?reviewNotes[k]:''});
      });
    }
  }
  assert.equal(rows.length,6150);
  assert.equal(new Set(rows.map(r=>r.q.id)).size,rows.length);
  assert.equal(rows.filter(r=>r.old).length,Object.keys(previousEditions).length);
  return rows;
}
function cell(v) {
  const s=String(v);
  const safe=/^\s*[=+@-]/.test(s) && !Number.isFinite(Number(s)) ? "'"+s : s;
  return '"'+safe.replaceAll('"','""')+'"';
}
const line=values=>values.map(cell).join(',')+'\r\n';
export function auditCsv(rows) {
  const header=['Question ID','Subject','Target ID','Type','Difficulty','AI review','Teacher review',
    'Change from beta 2','Reason for revision','Check method','Check result','Verification evidence',
    'Worked substitutions checked','Reference calculation (JS)','Question','A','B','C','D','Key','Answer','Solution',...Object.values(tracks),
    'Previous answer if revised','Changed fields','Previous question if edited','Previous A','Previous B',
    'Previous C','Previous D','Previous solution if edited','Teacher name','Teacher comments'];
  let csv='\uFEFF'+line(header);
  for(const {q,k,paths,kind,mode,equation,evidence,answer,change,old,previousAnswer,note,calculations} of rows){
    csv+=line([q.id,q.subject,k,kind,q.difficulty,q.aiReviewStatus,q.reviewStatus,change,note,mode,'Pass',
      evidence,calculations,equation,q.prompt,...q.options,label(q.key),answer,q.solution,...paths,previousAnswer,
      Object.keys(old||{}).join(', '),old?.prompt||'',...(old?.options||['','','','']),old?.solution||'','','']);
  }
  return csv;
}
if (process.argv[1]===fileURLToPath(import.meta.url)) process.stdout.write(auditCsv(audit()));
