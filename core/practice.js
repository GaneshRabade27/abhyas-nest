// Keep each set tied to its exam-specific path even when two titles coincide.
export function practiceDirectory(course,banks){
  const chapters=new Map(course.nodes.map(n=>[n.id,n]));
  const sets=[], byQuestion=new Map();
  for(const subject of course.subjects){
    for(const target of banks[subject].index.values()){
      const path=target.paths[course.exam];
      if(!path)continue;
      const chapter=chapters.get(path.nodeId);
      if(chapter?.subject!==subject)throw Error('Invalid practice path '+target.id);
      const scope=target.scope||(target.subtopicId?'Subtopic':'Topic');
      const entry={subject,chapter:chapter.name,scope,target,...path};
      sets.push(entry);
      for(const q of target.questions){
        if(byQuestion.has(q.id))throw Error('Repeated practice question '+q.id);
        byQuestion.set(q.id,entry);
      }
    }
  }
  return {sets,byQuestion};
}

function practiceWords(value){
  return value.normalize('NFKC').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
export function findPracticeSets(directory,query,subject='All'){
  const phrase=practiceWords(query);
  if(!phrase)return [];
  const words=phrase.split(' ');
  const matches=[];
  for(const entry of directory.sets){
    if(subject!=='All'&&entry.subject!==subject)continue;
    const title=practiceWords(entry.title);
    const all=title+' '+practiceWords([entry.subject,entry.chapter,entry.target.branch,entry.scope].join(' '));
    if(words.every(w=>all.includes(w))){
      const rank=title===phrase?0:title.startsWith(phrase)?1:title.includes(phrase)?2:3;
      matches.push({entry,rank});
    }
  }
  return matches.sort((a,b)=>a.rank-b.rank).map(row=>row.entry);
}
