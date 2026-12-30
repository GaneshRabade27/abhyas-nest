import {fileURLToPath} from 'node:url';
import {biology} from './build.js';
import {validatePack} from '../core/index.js';
import {biologyFacts} from '../core/biology-data.js';
import {biologyCases} from '../core/biology-cases.js';
import {biologyReference} from './biology-reference.js';

// Resolve the displayed question before reading its key. This checks consistency
// against the reviewed associations, not the scientific truth of the table.
export function resolveBiology(q){
  function requireThat(ok,what){if(!ok)throw Error(q.id+' · '+what);}
  const facts=biologyFacts[q.biologyTarget];
  const descriptions=new Map(facts),terms=new Map(facts.map(([t,d])=>[d,t]));
  requireThat(descriptions.size===5&&terms.size===5,'ambiguous concepts');
  requireThat(q.options.length===4&&new Set(q.options).size===4,'duplicate option');
  const number=Number(q.id.slice(-2));
  const parts=q.prompt.split(/ \([1-5]\) /);
  const stem=parts.shift();
  const unique=(a,n)=>a.length===n&&new Set(a).size===n;
  const matchPair=s=>{
    const [name,d,...rest]=s.split(' — ');
    requireThat(!rest.length&&descriptions.has(name)&&terms.has(d),'unknown pairing');
    return descriptions.get(name)===d;
  };
  let method,expected,evidence;
  const seq=a=>a.join(' → ');
  if(number<=4){
    method='Concept lookup';
    const value=stem.match(/“([^”]+)”\?$/)?.[1];
    const byName=stem.includes('Which description best fits');
    requireThat(byName||stem.includes('Which entry best fits'),'unknown stem');
    expected=(byName?descriptions:terms).get(value);
    requireThat(expected&&q.options.every(o=>(byName?terms:descriptions).has(o)),'unknown clue');
    const name=byName?value:expected;
    evidence=name+' — '+descriptions.get(name);
    requireThat(q.solution.startsWith('Match “'+name+'” with “'+descriptions.get(name)+'”.'),'bad explanation');
  }else if(number<=6){
    const positive=stem.endsWith('Which pairing gives the most precise match?');
    requireThat(positive||stem.endsWith('Which pairing needs correction to give the most precise match?'),'unknown comparison');
    method=positive?'Find one match':'Find one mismatch';
    const hits=q.options.filter(o=>matchPair(o)===positive);
    requireThat(hits.length===1,'ambiguous pairing');
    expected=hits[0];
    evidence=q.options.map(s=>matchPair(s)?'matched':'mismatched').join(' / ');
  }else if(number===7){
    method='Order three terms';
    const names=parts.map(d=>terms.get(d));
    requireThat(unique(names,3)&&names.every(Boolean),'invalid sequence');
    requireThat(q.options.every(s=>unique(s.split(' → '),3)&&s.split(' → ').every(t=>names.includes(t))),'invalid permutation');
    expected=seq(names);
    evidence='Clues map to '+expected;
  }else if(number===8){
    method='Evaluate four pairs';
    const flags=parts.map(matchPair);
    requireThat(flags.length===4&&flags.filter(Boolean).length===2,'expected two valid pairs');
    const hits=flags.flatMap((yes,i)=>yes?[i+1]:[]);
    expected=hits.join(' and ');
    evidence=flags.map((ok,i)=>(i+1)+(ok?' ✓':' ✗')).join('  ');
    requireThat(q.options.every(s=>/^[123] and [234]$/.test(s)&&s[0]<s.at(-1)),'invalid positions');
  }else if(number===9){
    method='Match all five';
    const list=stem.match(/in the order shown\. (.*)\. Which term numbers/)?.[1]?.split(' • ')||[];
    requireThat(unique(list,5)&&list.every(t=>descriptions.has(t))&&unique(parts,5),'invalid matching list');
    const mapping=parts.map(d=>list.indexOf(terms.get(d))+1);
    requireThat(mapping.every(Boolean)&&q.options.every(s=>s.split(' → ').sort().join('')==='12345'),'invalid matching choice');
    expected=seq(mapping);
    evidence=seq(parts.map(d=>terms.get(d)));
  }else{
    method='Application scenario';
    const [problem,,why]=biologyCases[q.biologyTarget];
    expected=biologyReference[q.biologyTarget];
    requireThat(number===10&&q.prompt.endsWith(problem)&&q.options.every(o=>descriptions.has(o)),'invalid case');
    requireThat(q.solution===why+' Answer: '+expected+'.','case solution mismatch');
    evidence='Reviewed answer label · '+expected+' — '+descriptions.get(expected);
  }
  const hits=q.options.flatMap((o,i)=>o===expected?[i]:[]);
  requireThat(hits.length===1,'no single answer');
  requireThat(hits[0]===q.key,'bad key');
  requireThat(q.solution.endsWith(' Answer: '+expected+'.'),'solution mismatch');
  if(number<10){
    const reason=q.solution.split(' Answer: ')[0];
    const cited=facts.filter(([name,desc])=>reason.includes(name+' — '+desc+'.'));
    const required=[0,1,1,1,1,3,2,3,4,5][number];
    requireThat(cited.length>=required&&cited.every(([name,desc])=>descriptions.get(name)===desc),'incomplete associations');
  }
  return {q,method,expected,evidence};
}

export function reviewBiology(){
  const rows=[];
  for(const t of biology.index.values()){
    if(t.questions.map(q=>q.difficulty[0]).join('')!=='EEEEMMMHHH')throw Error('Bad difficulty mix '+t.id);
    for(const q of t.questions)rows.push({t,...resolveBiology(q)});
  }
  for(let i=0;i<rows.length;i+=500)validatePack({version:1,title:'Biology',creator:'Abhyas Nest',license:'MIT',
    questions:rows.slice(i,i+500).map(r=>r.q)},rows.slice(0,i).map(r=>r.q));
  return rows;
}
export function biologyCSV(rows){
  const escape=s=>'"'+String(s).replace(/^([=+\-@\t\r])/,"'$1").replaceAll('"','""')+'"';
  const header=['Question ID','Set ID','Branch','Scope','Chapter','Topic','Exam','Planner lectures','Difficulty','Question',
    'A','B','C','D','Key','Answer','Explanation','AI status','Method','Check evidence','Check result','Teacher status','Reviewer','Comments'];
  return '\uFEFF'+[header,...rows.map(({q,t,method,expected,evidence})=>[
    q.id,t.id,t.branch,t.scope,t.chapter,q.topic,'NEET UG',t.lectures.join(', '),q.difficulty,q.prompt,...q.options,
    'ABCD'[q.key],expected,q.solution,'AI reviewed',method,evidence,'Pass','Pending','',''
  ])].map(row=>row.map(escape).join(',')).join('\r\n')+'\r\n';
}
if(process.argv[1]===fileURLToPath(import.meta.url))process.stdout.write(biologyCSV(reviewBiology()));
