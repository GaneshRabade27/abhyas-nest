// Rebuild the comparison sheet from the very same records the learner sees.
import {courses} from '../core/catalog.js';
import {scopeLabels} from '../core/subtopics.js';
import {writeFileSync} from 'node:fs';
const refs = Object.values(courses).map(c=>({course:c, rows:new Map(c.scope.map(t=>[t.id,t]))}));
const fields=['Status','Subject section','PDF pages','Reference link','Scope note'];
const rows=[['ID','Area','Chapter','Subtopic',...['JEE Main 2027','JEE Advanced 2026 (provisional)','NEET UG 2026 (provisional)'].flatMap(name=>fields.map(field=>name+' · '+field))]];
for (const t of courses.jee.scope) {
  const comparisons=refs.flatMap(({course:c,rows})=>{
    const r=rows.get(t.id);
    if (!r) return [scopeLabels.na,'','','','Mathematics is outside NEET UG.'];
    const page=r.pages ? '#page='+parseInt(r.pages) : '';
    return [scopeLabels[r.status],r.unit?r.subject+' · '+r.unit+' · '+r.section:'',r.pages?'p. '+r.pages:'',c.pdf+page,r.note];
  });
  rows.push([t.id,t.area,t.chapter,t.title,...comparisons]);
}
const csv=rows.map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n');
writeFileSync(process.argv[2] || 'SubtopicReview.csv','\uFEFF'+csv+'\r\n');
