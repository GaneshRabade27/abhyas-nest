// The official document defines the scope. These decisions belong to Abhyas Nest.
export const scopeLabels = {
  direct: 'Direct match', partial: 'Partial match', related: 'Supporting material',
  unlisted: 'Not identified', excluded: 'Explicitly excluded', review: 'Needs review',
  na: 'Not applicable'
};

export function attachSubtopics(courses, data, neet) {
  for (const c of Object.values(courses)) {
    const ref = data.sources[c.exam];
    if (c.sourceYear !== ref.year || (ref.checked || data.checked) !== c.checked || !ref.pdf.startsWith('https://'))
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
        const note = ['partial','excluded','review'].includes(status) ? (c.exam==='neet' ? item.neetLimit : item.limit) : '';
        if ((node && !pages) || note === undefined) throw Error('Missing reference or limit: '+id);
        c.scope.push({id,area,subject,chapter,title,status,nodeId:nodeId || null,
          unit:node?.unit || null,section:node?.unitName || '',pages,note});
        if (status === 'direct' && c.exam!=='neet') node.subtopics.push({id,title,chapter,pages});
      }
    }
  }
  if (courses.neet) attachNeet(courses.neet, data.sources.neet, neet);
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

// NEET study targets come from a separate reading of the NMC document.
// scope retains the original study-list comparison for existing consumers.
function attachNeet(c,ref,source) {
  if (!source || source.year!==c.sourceYear || source.checked!==c.checked ||
      source.pdf!==c.pdf || !source.faq.startsWith('https://cdnbbsr.s3waas.gov.in/'))
    throw Error('Recheck the NEET reference and FAQ.');
  const comparison=new Map(c.scope.map(t=>[t.id,t]));
  const ids=new Set();
  c.syllabusTopics=[];
  c.faq=source.faq;
  c.legacyFocus=source.legacy;
  for (const group of source.groups) {
    const {node,subject,unit,pages,note=''}=group;
    const parent=c.nodes.find(n=>n.id===node);
    const range=ref.pages[subject]?.[unit-1]?.split('-').map(Number);
    const page=pages.split('-').map(Number);
    if (!parent || parent.subject!==subject || parent.unit!==unit || !range ||
        !/^\d+(-\d+)?$/.test(pages) || page[0]<range[0] || page.at(-1)>range.at(-1) ||
        page[0]>page.at(-1) || !Object.keys(group.topics).length)
      throw Error('Invalid NEET unit or PDF page for '+node);
    for (const [id,title] of Object.entries(group.topics)) {
      const match=comparison.get(id);
      if (ids.has(id) || !title.trim() || title.length>80 ||
          (match ? match.status!=='direct' || match.nodeId!==node :
            !new RegExp('^n-'+node+'-[0-9]{2}$').test(id)))
        throw Error('Invalid NEET subtopic '+id);
      ids.add(id);
      const entry={id,title,chapter:parent.name,pages,note};
      if (match) {
        match.pages=pages;
        if (match.title!==title) entry.alias=match.title;
      }
      parent.subtopics.push(entry);
      c.syllabusTopics.push({...entry,subject,area:subject,unit,section:parent.unitName,
        nodeId:node,status:'direct'});
    }
  }
  if (c.nodes.some(n=>!n.subtopics.length) ||
      c.scope.some(t=>t.status==='direct' && !ids.has(t.id)))
    throw Error('Incomplete NEET topic coverage.');
}

// Retain retired checks separately. Never grant a new check based on a broader label.
export function upgradeNeet(state,course) {
  const old=course.legacyFocus;
  const ids=state.subtopics?.neet;
  if (Array.isArray(ids)) {
    const retired=ids.filter(id=>typeof id==='string' && Object.hasOwn(old,id) &&
      !course.syllabusTopics.some(t=>t.id===id));
    if (retired.length) {
      if (new Set(ids).size!==ids.length) throw Error('Duplicate NEET check.');
      state.neetArchive={...state.neetArchive,checks:retired};
      state.subtopics.neet=ids.filter(id=>!retired.includes(id));
    }
  }
  const p=state.planner?.neet;
  if (typeof p?.focus==='string' && Object.hasOwn(old,p.focus) && old[p.focus]===p.target) {
    const current=course.syllabusTopics.find(t=>t.id===p.focus);
    if (current) p.target=current.nodeId;
    else {
      state.neetArchive={...state.neetArchive,focus:p.focus};
      p.focus='';
    }
  }
  return state;
}
