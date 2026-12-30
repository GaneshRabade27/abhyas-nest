import {biologyFacts, biologyExtras, biologyLectures, botanyTopics} from './biology-data.js';
import {biologyCases} from './biology-cases.js';

export const biologyMix={Easy:4,Medium:3,Hard:3};

// Reproducible option order for saved attempts. The browser reshuffles for display.
function biologyItems(id,title) {
  const facts=biologyFacts[id], scenario=biologyCases[id];
  if(facts?.length!==5 || !scenario) throw Error('Missing Biology content for '+id);
  const term=i=>facts[i][0], clue=i=>facts[i][1];
  let seed=27;
  for(const c of id)seed=(Math.imul(seed,131)+c.charCodeAt(0))>>>0;
  function shuffle(list){
    const a=list.slice();
    for(let i=a.length-1;i>0;i--){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const j=Math.floor(seed/4294967296*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  const all=[0,1,2,3,4], items=[];
  const pair=(i,j=i)=>term(i)+' — '+clue(j);
  const links=a=>a.map(i=>pair(i)+'.').join(' ');
  const numbered=a=>a.map((s,i)=>' ('+(i+1)+') '+s).join('');
  const heading=title+' · '+(id==='n-evolution-07'?'Assume Hardy–Weinberg equilibrium with allele frequencies p for A and q for a. ':'');
  function add(stem,right,others,reason){
    const options=shuffle([right,...others]);
    items.push({prompt:(items.length===9 && id!=='n-evolution-07'?'':heading)+stem,options,key:options.indexOf(right),solution:reason+' Answer: '+right+'.'});
  }
  function alternatives(i,field){
    return shuffle(all.filter(v=>v!==i)).slice(0,3).map(field);
  }
  const order=shuffle(all);
  for(const [pos,k] of order.slice(0,4).entries()){
    const reverse=pos%2;
    const field=reverse?clue:term;
    const stem=reverse?'Which description best fits “'+term(k)+'”?':'Which entry best fits “'+clue(k)+'”?';
    add(stem,field(k),alternatives(k,field),'Match “'+term(k)+'” with “'+clue(k)+'”. Compare this with '+pair(order[4])+'.');
  }
  {
    const [a,b,c,d]=shuffle(all);
    add('Which pairing gives the most precise match?',pair(a),[pair(b,c),pair(c,d),pair(d,b)],
      'Only the pairing for '+term(a)+' is correct. The other entries should read as follows. '+links([b,c,d]));
  }
  {
    const [a,b,c,d,e]=shuffle(all);
    add('Which pairing needs correction to give the most precise match?',pair(a,e),[pair(b),pair(c),pair(d)],
      'The description given for '+term(a)+' belongs to '+term(e)+'. '+links([a,e]));
  }
  {
    const [a,b,c]=shuffle(all);
    const sequence=arr=>arr.map(term).join(' → ');
    add('Which sequence matches the three clues in order?'+numbered([a,b,c].map(clue)),sequence([a,b,c]),
      shuffle([[b,a,c],[a,c,b],[c,b,a],[b,c,a],[c,a,b]]).slice(0,3).map(sequence),links([a,b,c]));
  }
  {
    const rows=shuffle(all).slice(0,4);
    const combinations=['1 and 2','1 and 3','1 and 4','2 and 3','2 and 4','3 and 4'];
    const [correct,...other]=shuffle(combinations);
    const wrong=rows.filter((_,i)=>!correct.includes(String(i+1)));
    const statements=rows.map(k=>pair(k,wrong.includes(k)?wrong[1-wrong.indexOf(k)]:k));
    add('Which two entries have their most precise matching descriptions?'+numbered(statements),correct,other.slice(0,3),
      'The two incorrect entries exchange the descriptions of '+term(wrong[0])+' and '+term(wrong[1])+'. '+links(rows));
  }
  {
    const rows=shuffle(all), names=shuffle(all);
    const positions=a=>a.map(k=>String(names.indexOf(k)+1)).join(' → ');
    const bad=new Set();
    while(bad.size<3){
      const candidate=positions(shuffle(rows));
      if(candidate!==positions(rows))bad.add(candidate);
    }
    add('Number these terms from 1 to 5 in the order shown. '+names.map(term).join(' • ')+'. Which term numbers match the five clues in order?'+numbered(rows.map(clue)),
      positions(rows),[...bad],links(rows));
  }
  const [prompt,i,reason]=scenario;
  add(prompt,term(i),alternatives(i,term),reason);
  return items;
}

export function makeBiologyBank(courses){
  const index=new Map(), questions=[];
  for(const node of courses.neet.nodes.filter(n=>n.subject==='Biology')){
    const branch=botanyTopics.includes(node.id)?'Botany':'Zoology';
    const sets=[{id:node.id,title:node.name,scope:'Topic'},
      ...node.subtopics.map(s=>({id:s.id,title:s.title,scope:'Subtopic'})),
      ...Object.entries(biologyExtras).filter(([,v])=>v.nodeId===node.id)
        .map(([id,v])=>({id,title:v.title,scope:'Planner extra'}))];
    for(const {id,title,scope} of sets){
      if(index.has(id))throw Error('Duplicate Biology target '+id);
      const paths={neet:{nodeId:node.id,title}};
      const lectures=biologyLectures[id]||[];
      const rows=biologyItems(id,title).map((q,i)=>({...q,id:'b04-'+id+'-'+String(i+1).padStart(2,'0'),
        subject:'Biology',topic:title,biologyTarget:id,branch,scope,lectures,
        difficulty:i<4?'Easy':i<7?'Medium':'Hard',reviewStatus:'pending',aiReviewStatus:'ai_reviewed',paths}));
      index.set(id,{id,branch,scope,lectures,chapter:node.name,subtopicId:scope==='Subtopic'?id:null,paths,questions:rows});
      questions.push(...rows);
    }
  }
  if(index.size!==Object.keys(biologyFacts).length)throw Error('Unmapped Biology practice content');
  return {index,questions,byId:new Map(questions.map(q=>[q.id,q]))};
}
