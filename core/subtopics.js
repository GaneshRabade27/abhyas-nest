// The official document defines the scope. These decisions belong to Abhyas Nest.
export const scopeLabels = {
  direct: 'Direct match', partial: 'Partial match', related: 'Supporting material',
  unlisted: 'Not identified', excluded: 'Explicitly excluded', review: 'Needs review',
  na: 'Not applicable'
};

export function attachSubtopics(courses, data) {
  for (const c of Object.values(courses)) {
    const ref = data.sources[c.exam];
    if (c.sourceYear !== ref.year || data.checked !== c.checked || !ref.pdf.startsWith('https://'))
      throw Error('Recheck subtopics against the selected syllabus.');
    const byId = new Map(c.nodes.map(n => [n.id, n]));
    for (const n of c.nodes) n.subtopics = [];
    const seen = new Set();
    c.scope = [];
    c.pdf = ref.pdf;
    for (const {area,chapter,items} of data.chapters) {
      const subject = area.endsWith('Chemistry') ? 'Chemistry' : area;
      for (const item of items) {
        const {id,title} = item;
        const [status,nodeId,extra] = item[c.exam].split(':');
        const linked = ['direct','partial','related','excluded'].includes(status);
        const node = byId.get(nodeId);
        if (!/^t\d\d-\d\d$/.test(id) || seen.has(id) || !title.trim() ||
            !Object.hasOwn(scopeLabels,status) || extra !== undefined ||
            (c.subjects.includes(subject) === (status === 'na')) ||
            (linked ? node?.subject !== subject : nodeId !== undefined))
          throw Error('Invalid subtopic mapping: '+c.exam+' '+id);
        seen.add(id);
        if (status === 'na') continue;
        const pages = node ? ref.pages[subject]?.[node.unit-1] : null;
        const note = ['partial','excluded','review'].includes(status) ? item.limit : '';
        if ((node && !pages) || note === undefined) throw Error('Missing reference or limit: '+id);
        c.scope.push({id,area,subject,chapter,title,status,nodeId:nodeId || null,
          unit:node?.unit || null,section:node?.unitName || '',pages,note});
        if (status === 'direct') node.subtopics.push({id,title,chapter,pages});
      }
    }
  }
  return courses;
}

export function validateSubtopics(state,courses) {
  if (state.subtopics === undefined) return;
  if (!state.subtopics || typeof state.subtopics !== 'object' || Array.isArray(state.subtopics))
    throw Error('Invalid subtopic progress.');
  for (const [exam,ids] of Object.entries(state.subtopics)) {
    if (!Object.hasOwn(courses,exam) || !Array.isArray(ids)) throw Error('Invalid subtopic exam.');
    const allowed = new Set(courses[exam].nodes.flatMap(n=>n.subtopics.map(t=>t.id)));
    if (ids.length>allowed.size || new Set(ids).size!==ids.length || ids.some(id=>!allowed.has(id)))
      throw Error('Invalid or duplicate subtopic for '+exam);
  }
}
export function toggleSubtopic(state,course,id) {
  if (!course.nodes.some(n=>n.subtopics.some(t=>t.id===id))) throw Error('Subtopic unavailable.');
  const saved = state.subtopics ||= {};
  const selected = new Set(saved[course.exam] || []);
  if (selected.has(id)) selected.delete(id);
  else selected.add(id);
  saved[course.exam] = [...selected];
}
