import {validateSubtopics} from './subtopics.js';
// A curriculum is checked once, then projected into independent exam graphs.
// The order of the official source is separate from the suggested learning order.
function requireMap(value, message) {
  if (!value) throw new Error(message);
}
export function buildCourse(data, exam) {
  const source = Object.hasOwn(data.exams, exam) && data.exams[exam];
  requireMap(source, 'Unknown exam. Use jee, advanced or neet.');
  const subjects = Object.keys(source.units);
  const units = subjects.flatMap(subject => source.units[subject].map((title, i) => ({
    subject,
    unit: i + 1,
    title,
    topicIds: []
  })));
  const nodes = [];
  const lookup = new Map();
  for (const t of data.topics) {
    if (!Object.hasOwn(t.units, exam)) continue;
    const unit = t.units[exam];
    const group = units.find(u => u.subject === t.subject && u.unit === unit);
    requireMap(group, 'Invalid syllabus section for ' + t.id);
    requireMap(/^[a-z][a-z0-9-]*$/.test(t.id) && !lookup.has(t.id), 'Invalid or duplicate topic id ' + t.id);
    requireMap(t.name?.trim() && Array.isArray(t.requires) && new Set(t.requires).size === t.requires.length, 'Invalid topic ' + t.id);
    const skills = [...t.skills, ...((exam === 'advanced' ? t.advanced : t.standard) || [])];
    requireMap(skills.length > 0 && skills.every(s => s.trim()) && new Set(skills).size === skills.length, 'Invalid skills for ' + t.id);
    const node = {
      id: t.id,
      name: t.name,
      subject: t.subject,
      unit,
      unitName: group.title,
      skills,
      practice: t.practice || t.name,
      keywords: t.keywords || "",
      requires: [...t.requires],
      unlocks: []
    };
    lookup.set(t.id, node);
    group.topicIds.push(t.id);
  }
  for (const group of units) {
    requireMap(group.topicIds.length, 'Empty unit ' + group.title);
    for (const id of group.topicIds) {
      const node = lookup.get(id);
      for (const pre of node.requires) {
        requireMap(lookup.has(pre), 'Missing prerequisite ' + pre + ' for ' + id);
        lookup.get(pre).unlocks.push(id);
      }
      nodes.push(node);
    }
  }
  const order = [];
  const visiting = new Set(),
    visited = new Set();
  function visit(id) {
    if (visited.has(id)) return;
    requireMap(!visiting.has(id), 'Prerequisite cycle at ' + id);
    visiting.add(id);
    for (const p of lookup.get(id).requires) visit(p);
    visiting.delete(id);
    visited.add(id);
    order.push(id);
  }
  for (const n of nodes) visit(n.id);
  const edges = nodes.flatMap(n => n.requires.map(from => ({
    from,
    to: n.id
  })));
  return {
    exam,
    targetYear: data.targetYear,
    sourceYear: source.sourceYear,
    provisional: source.sourceYear !== data.targetYear,
    source: source.source,
    url: source.url,
    checked: source.checked || data.checked,
    subjects,
    units,
    nodes,
    edges,
    order
  };
}
export function buildCourses(data) {
  requireMap(data.version === 1, 'Unsupported map format.');
  const names = Object.keys(data.exams);
  for (const t of data.topics) {
    const keys = Object.keys(t.units);
    requireMap(keys.length && keys.every(k => names.includes(k)), 'Unknown exam or unmapped topic ' + t.id);
  }
  return Object.fromEntries(names.map(k => [k, buildCourse(data, k)]));
}
export function topicNode(course, id) {
  const node = course.nodes.find(n => n.id === id);
  requireMap(node, 'Topic unavailable in this exam: ' + id);
  return node;
}
export function studyPath(course, id) {
  const byId = new Map(course.nodes.map(n => [n.id, n]));
  const seen = new Set();
  function include(n) {
    if (seen.has(n.id)) return;
    seen.add(n.id);
    n.requires.forEach(p => include(byId.get(p)));
  }
  include(topicNode(course, id));
  return course.order.filter(key => seen.has(key)).map(key => byId.get(key));
}
export function matchingNodes(course, text) {
  const normalise = s => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const words = normalise(text).split(/\s+/);
  return course.nodes.filter(n => {
    const fields = normalise([n.subject, n.name, n.unitName, n.practice, n.keywords, ...n.skills, ...(n.subtopics || []).map(t=>[t.title,t.alias].join(" "))].join(' '));
    return words.every(w => fields.includes(w));
  });
}
// Older profiles have no syllabus property. Store checked skills by text to avoid
// assigning credit to the wrong skill if a checklist is reordered.
export function validateProgress(state, courses) {
  validateSubtopics(state,courses);
  if (state.syllabus === undefined) return;
  const record = r => r && typeof r === 'object' && !Array.isArray(r);
  requireMap(record(state.syllabus), 'Invalid syllabus progress.');
  for (const [exam, rows] of Object.entries(state.syllabus)) {
    requireMap(Object.hasOwn(courses, exam) && record(rows), 'Invalid syllabus exam.');
    for (const [id, skills] of Object.entries(rows)) {
      const node = topicNode(courses[exam], id);
      requireMap(Array.isArray(skills) && skills.every(x => node.skills.includes(x)) && new Set(skills).size === skills.length, 'Unknown or duplicate checklist item for ' + id);
    }
  }
}
export function updateProgress(state, course, id, index = 'all') {
  const node = topicNode(course, id);
  const all = state.syllabus ||= {};
  const rows = all[course.exam] ||= {};
  const done = new Set(rows[id] || []);
  if (index === 'all') {
    rows[id] = done.size === node.skills.length ? [] : [...node.skills];
  } else {
    requireMap(Number.isInteger(index) && index >= 0 && index < node.skills.length, 'Invalid checklist item.');
    const key = node.skills[index];
    if (done.has(key)) done.delete(key);else done.add(key);
    rows[id] = [...done];
  }
  if (!rows[id].length) delete rows[id];
}
export function topicStatus(state, course, node) {
  const selected = state.syllabus?.[course.exam]?.[node.id] || [];
  return {
    selected,
    done: selected.length,
    total: node.skills.length,
    complete: selected.length === node.skills.length
  };
}
export function syllabusStats(state, course, subject = '') {
  const subset = course.nodes.filter(n => !subject || n.subject === subject);
  const statuses = subset.map(n => topicStatus(state, course, n));
  const complete = statuses.filter(s => s.complete).length;
  return {
    topics: subset.length,
    complete,
    skills: statuses.reduce((sum, s) => sum + s.total, 0),
    checked: statuses.reduce((sum, s) => sum + s.done, 0),
    ready: subset.filter((n, i) => !statuses[i].complete && n.requires.every(p => topicStatus(state, course, topicNode(course, p)).complete)).map(n => n.id)
  };
}
