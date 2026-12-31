import pkg from '../package.json' with {type:'json'};
import {chemistry} from './build.js';
import {courses} from '../core/catalog.js';
import {tracks} from '../core/index.js';

if (process.argv.includes('--json')) {
  process.stdout.write(JSON.stringify({subject:'Chemistry',version:pkg.version,aiReviewStatus:'ai_reviewed',reviewStatus:'pending',sets:[...chemistry.index.values()]},null,2)+'\n');
} else {
  // Preserve the fixed option order in the review sheet. The app shuffles options.
  const cell = value => {
    const s=String(value);
    const safe=/^\s*[=+@-]/.test(s) && !Number.isFinite(Number(s)) ? "'"+s : s;
    return '"'+safe.replaceAll('"','""')+'"';
  };
  const row=values=>values.map(cell).join(',')+'\r\n';
  let csv='\uFEFF'+row(['Question ID','Target ID','Type',...Object.values(tracks),'Difficulty','Question',
    'A','B','C','D','Key','Answer','Solution','AI status','Teacher status','Reviewer','Comments']);
  for (const t of chemistry.index.values()) {
    const paths=Object.keys(tracks).map(exam=>{
      const path=t.paths[exam];
      if(!path) return '';
      const parent=courses[exam].nodes.find(n=>n.id===path.nodeId);
      return t.subtopicId ? parent.name+' > '+path.title : parent.name;
    });
    for(const q of t.questions) csv+=row([q.id,t.id,t.subtopicId?'Subtopic':'Topic',...paths,q.difficulty,
      q.prompt,...q.options,'ABCD'[q.key],q.options[q.key],q.solution,q.aiReviewStatus,q.reviewStatus,'','']);
  }
  process.stdout.write(csv);
}
