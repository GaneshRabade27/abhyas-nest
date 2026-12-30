// Export exactly the NEET study entries available to the planner.
import {writeFileSync} from 'node:fs';
import {courses} from '../core/catalog.js';

const c=courses.neet;
const rows=[['Subject','Unit','Unit name','Study group','Study entry','Entry ID',
  'Reference year','PDF page(s)','Official PDF','Scope note','Clarification','Checked']];
for (const t of c.syllabusTopics) {
  rows.push([t.subject,t.unit,t.section,t.chapter,t.title,t.id,c.sourceYear,t.pages,
    c.pdf+'#page='+parseInt(t.pages),t.note,t.nodeId==='organ'?c.faq:'',c.checked]);
}
const csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
writeFileSync(process.argv[2] || 'NEET-UG-2026.csv','\uFEFF'+csv+'\r\n');
