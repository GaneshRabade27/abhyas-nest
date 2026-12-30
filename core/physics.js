import {physicsModels} from './physics-models.js';
import {physicsConcepts,resistorProblems} from './physics-concepts.js';

// These are versioned draft questions. Keep the ordering of each set stable
// across releases so saved answers continue to refer to the same options.
export const physicsMix = {Easy:4, Medium:3, Hard:3};
const fmtP = n => String(Number(n.toPrecision(6)));
function uniqueP(list) {
  return [...new Set(list)];
}
function randomP(id) {
  let state=2027;
  for(const ch of id) state=(Math.imul(state,31)+ch.charCodeAt(0))>>>0;
  return n=>{
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    return Math.floor(state/4294967296*n);
  };
}
function shuffleP(items,random) {
  const out=[...items];
  for(let i=out.length-1;i>0;i--) {
    const j=random(i+1);
    [out[i],out[j]]=[out[j],out[i]];
  }
  return out;
}
function exerciseP(random,prompt,answer,alternatives,solution) {
  const others=uniqueP(alternatives).filter(v=>v!==answer);
  if(others.length<3) throw Error('Not enough distinct choices for '+prompt);
  const options=shuffleP([answer,...others.slice(0,3)],random);
  return {prompt,options,key:options.indexOf(answer),solution};
}

function numericP(id) {
  const random=randomP(id);
  const [scene,xName,yName,zName,dx,dy,calc,law]=physicsModels[id];
  const intro=scene+' Use x = '+xName+', y = '+yName+' and z = '+zName+'. ';
  const run=(i,j)=>{
    const x=Number(fmtP(dx*i)), y=Number(fmtP(dy*j)), z=calc(x,y);
    if(!Number.isFinite(z) || z<=0) throw Error('Invalid domain for '+id);
    return {x,y,z,pair:'('+x+', '+y+')',given:'x = '+x+', y = '+y};
  };
  const answer=(task,value,solution,choices=[])=>{
    const distractors=shuffleP([0.5,2,1.5,0.75,1.25,0.25,3],random).map(k=>k*value);
    return exerciseP(random,intro+task,fmtP(value),[...choices,...distractors].map(fmtP),law+' '+solution);
  };
  const evaluate=r=>r.given+' gives z ≈ '+fmtP(r.z);
  const values=rs=>rs.map(evaluate).join('. ')+'.';
  const pick=()=>2+random(6);
  const out=[];
  const a=run(pick(),pick());
  out.push(answer('For '+a.given+', find z.',a.z,evaluate(a)+'.',[]));
  const xs=[2,3,4,6].map(i=>run(i,3));
  const b=xs[random(4)];
  out.push(answer('At y = '+b.y+', z ≈ '+fmtP(b.z)+'. Which x fits?',b.x,
    'Test the proposed first inputs. '+values(xs),xs.map(r=>r.x)));
  const lo=run(3,2), hi=run(3,4);
  const ratios=[hi.z/lo.z,lo.z/hi.z,1,2,0.5,4,0.25,3];
  out.push(answer('Keep x = '+lo.x+' and change y from '+lo.y+' to '+hi.y+'. Find the ratio of final z to initial z.',ratios[0],
    values([lo,hi])+' Divide the second result by the first to get '+fmtP(ratios[0])+'.',ratios.slice(1)));
  const base=run(3,3), xTrial=run(6,3), yTrial=run(3,6);
  const direction=t=>t.z>base.z?'rises':'falls';
  const trends=['rises','falls'].flatMap(x=>['rises','falls'].map(y=>x+' / '+y));
  out.push(exerciseP(random,intro+'Start at '+base.given+'. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?',
    direction(xTrial)+' / '+direction(yTrial),trends,law+' '+values([base,xTrial,yTrial])+' Compare each new output with '+fmtP(base.z)+'.'));
  const c=run(5,2),d=Math.abs(run(2,6).z-c.z)<1e-9 ? run(2,5) : run(2,6);
  const percent=100*(d.z-c.z)/c.z;
  if(Math.abs(percent)<0.0001) throw Error('Degenerate comparison '+id);
  out.push(answer('A trial changes from ('+c.x+', '+c.y+') to '+d.pair+' in (x, y). What is the signed percentage change in z? Give a positive value for an increase.',
    percent,values([c,d])+' Use 100(final − initial)/initial = '+fmtP(percent)+'%.',
    [-percent,100*(d.z-c.z)/d.z,100*d.z/c.z]));
  const ys=[2,3,5,7].map(j=>run(6,j)), e=ys[random(ys.length)];
  const factor=[1.1,1.2,0.9,0.8][random(4)];
  const bias=Math.round(100*(factor-1));
  out.push(answer('At x = '+e.x+', the displayed value of z is '+fmtP(factor*e.z)+'. The instrument consistently reads '+Math.abs(bias)+'% '+(bias>0?'above':'below')+' the true value. Which y fits the corrected result? Allow for rounding.',e.y,
    'Divide the reading by '+factor+' to get z ≈ '+fmtP(e.z)+'. Substitute each proposed y. '+values(ys),ys.map(r=>r.y)));
  const table=[run(2,4),run(4,7),run(6,3),run(7,6)];
  const wrong=random(4);
  const entries=table.map((r,i)=>r.pair+' → '+fmtP(r.z*(i===wrong?1.2:1)));
  out.push(exerciseP(random,intro+'One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding.',
    entries[wrong],entries,law+' '+values(table)+' The reported value for '+table[wrong].pair+' is 20% too high.'));
  // Infer two missing inputs from independent observations before combining them.
  const first=run(random(2)?3:6,4),second=run(5,random(2)?2:7);
  const joined=run(Math.round(first.x/dx),Math.round(second.y/dy));
  out.push(answer('Trial A has y = '+first.y+' and z ≈ '+fmtP(first.z)+'. Trial B has x = '+second.x+' and z ≈ '+fmtP(second.z)+'. A third trial takes x from A and y from B. Predict its z to the precision of the choices.',
    joined.z,'Recover x from A and y from B. '+values([first,second])+' Recombine the recovered inputs. '+evaluate(joined)+'.',
    [first.z,second.z,calc(second.x,first.y)]));
  // For these particular models each partial derivative has constant sign in this interval.
  const corners=[run(3,4),run(3,6),run(5,4),run(5,6)];
  const zs=corners.map(r=>r.z), min=Math.min(...zs), max=Math.max(...zs);
  const nominal=run(4,5);
  const span=100*(max-min)/nominal.z;
  out.push(answer('Nominal inputs are '+nominal.given+'. Independently x may deviate by up to '+dx+' and y by up to '+dy+'. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation.',
    span,'The model is monotone in each input here. Check the four corners. '+values(corners)+' Nominal z ≈ '+fmtP(nominal.z)+'. Compute 100(max − min)/nominal = '+fmtP(span)+'%.',
    [span/2,100*(max-min)/max,100*(max-min)/min]));
  const trials=shuffleP([run(2,7),run(3,5),run(5,3),run(7,2),run(6,6),run(4,2),run(2,3),run(4,7)],random);
  const ref=run(4,4);
  const distinct=trials.filter((t,i)=>trials.findIndex(v=>fmtP(v.z)===fmtP(t.z))===i && fmtP(t.z)!==fmtP(ref.z)).slice(0,4);
  const target=distinct[random(4)];
  const scale=1.5+random(4)/2;
  const offset=Number(fmtP((2+random(8))*Math.min(1,10**Math.floor(Math.log10(ref.z)))));
  const reading=r=>fmtP(scale*r.z+offset);
  out.push(exerciseP(random,intro+'A sensor displays D = k·z + '+offset+' with an unknown constant k. A calibration run at '+ref.given+' displays '+reading(ref)+'. The next display is '+reading(target)+'. Which (x, y) pair produced it? Allow for rounding.',
    target.pair,distinct.map(t=>t.pair),law+' '+evaluate(ref)+'. Subtract '+offset+' before dividing by this output to obtain k ≈ '+scale+'. The second display implies z ≈ '+fmtP(target.z)+'. '+values(distinct)));
  return out;
}

const conceptHints={
  't01-01':'Use impulse = force × time, pressure = force/area, charge = current × time, power = energy/time, potential = energy/charge, flux = field × normal area and frequency = 1/period.',
  't01-02':'Use k = 10³, c = 10⁻², m (milli) = 10⁻³, μ = 10⁻⁶ and n = 10⁻⁹. One litre is 10⁻³ m³ and one hour is 3600 s.',
  't01-03':'Start with speed L/T and force ML/T². Use force per area for pressure, force times distance for work, pressure times time for viscosity and momentum times distance for angular momentum.',
  't01-05':'Isolate k by division. Subtract the exponents of the denominator from those of the numerator. Force is MLT⁻², energy is ML²T⁻² and power is energy per time.',
  'n-measure-03':'Start from N = kg·m/s². Substitute into J = N·m, Pa = N/m², W = J/s, C = A·s, V = W/A, T = N/(A·m) and Ω = V/A as needed.',
  'n-measure-05':'Ignore the power of ten. Count from the first nonzero digit through the last recorded decimal place, including interior and trailing decimal zeros.',
  't25-03':'Diamagnets oppose the field. Paramagnets align weakly. Ferromagnets have spontaneous domain order, lost above the Curie point.',
  't34-04':'AND requires two ones. OR requires at least one. NAND and NOR invert those outputs. The original columns for A and B are 0011 and 0101.',
  'n-diodelab-03':'A resistor obeys Ohm’s law. A capacitor stores charge. Diodes favour forward conduction, with a visible LED also converting electrical energy into light.'
};
function matchingP(id) {
  const random=randomP(id);
  const [task,...facts]=physicsConcepts[id];
  const options=uniqueP(facts.map(r=>r[1]));
  if(options.length===3) options.push('None of these');
  const out=[];
  for(let i=0;i<4;i++){
    const [label,answer]=facts[i];
    out.push(exerciseP(random,task+' Choose the result for '+label+'.',answer,
      shuffleP(options,random),label+' corresponds to '+answer+'. '+conceptHints[id]));
  }
  for(const indices of [[4,1],[5,2],[6,7],[0,3,5],[4,6,1],[2,7,5,3]]) {
    const selected=indices.map(i=>facts[i]);
    const correct=selected.map(f=>f[1]);
    const choices=correct.map((v,i)=>correct.map((w,j)=>
      i===j?options.filter(o=>o!==v && o!=='None of these')[0]:w).join(' / '));
    choices.push(correct.map(v=>options.filter(o=>o!==v && o!=='None of these')[1]).join(' / '));
    out.push(exerciseP(random,task+' In the order given, what results fit '+selected.map(([label])=>label).join(' / ')+'?',
      correct.join(' / '),shuffleP(choices,random),selected.map(([a,b])=>a+' → '+b).join('. ')+'. '+conceptHints[id]));
  }
  return out;
}

// The same X-ray label belongs to two different units with different scope.
export function physicsTargetId(node,subtopic) {
  if (node==='em' && subtopic==='t32-04') return 'em-t32-04';
  return subtopic || node;
}

export function makePhysicsBank(courses) {
  const index=new Map();
  for (const course of Object.values(courses)) for (const n of course.nodes) {
    if (n.subject!=='Physics') continue;
    for (const t of [null,...n.subtopics]) {
      const id=physicsTargetId(n.id,t?.id);
      if (!index.has(id)) index.set(id,{id,subtopicId:t?.id||null,paths:{}});
      index.get(id).paths[course.exam]={nodeId:n.id,title:t?.title||n.name};
    }
  }
  const questions=[];
  for(const target of index.values()) {
    const id=target.id;
    const rows=id==='t22-03' ? resistorProblems.map(([prompt,options,key,solution])=>({prompt,options,key,solution}))
      : Object.hasOwn(physicsConcepts,id) ? matchingP(id) : numericP(id);
    target.questions=rows.map((q,i)=>({
      id:'p04-'+id+'-'+String(i+1).padStart(2,'0'),subject:'Physics',
      topic:Object.values(target.paths)[0].title,physicsTarget:id,
      difficulty:i<4?'Easy':i<7?'Medium':'Hard',reviewStatus:'pending',aiReviewStatus:'ai_reviewed',
      paths:target.paths,...q
    }));
    questions.push(...target.questions);
  }
  return {index,questions,byId:new Map(questions.map(q=>[q.id,q]))};
}
