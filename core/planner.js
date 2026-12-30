import { byTopic, check, dayOf, reviewQueue, summarize } from './index.js';
import { studyPath, topicStatus } from './syllabus.js';

const planTips = {
  concept: 'Explain the rule in your own words, then solve a new example.',
  calculation: 'Redo the arithmetic on paper. Check signs, powers of ten and units.',
  misread: 'Underline what the question asks and circle any exception or negative.',
  'time pressure': 'Retry once without a clock. Then time a similar question.',
  guess: 'Justify each eliminated option before committing to an answer.',
  other: 'Write one change you will make on the next attempt.',
  unlabelled: 'Open the result and tag the reason for the miss.'
};
function planKey(r) {
  return r.subject + '|' + r.topic.trim().toLowerCase();
}
function planReasons(items) {
  const tags = new Map();
  for (const r of items) {
    if (r.status === 'correct') continue;
    const name = r.reason?.trim() || 'Unlabelled';
    const key = name.toLowerCase();
    if (!tags.has(key)) tags.set(key, {name, count:0, gap:0, tip: Object.hasOwn(planTips, key) ? planTips[key] : planTips.other});
    const tag = tags.get(key);
    tag.count++;
    tag.gap += r.status === 'wrong' ? 5 : 4;
  }
  return [...tags.values()].sort((a,b) => b.gap - a.gap || b.count - a.count || a.name.localeCompare(b.name));
}
function courseMatch(course, item) {
  const nodes = course.nodes.filter(n => n.subject === item.subject);
  const q = item.topic.trim().toLowerCase();
  // An exact concept is safer than an arbitrary match within a broad unit.
  for (const field of ['name', 'practice', 'unitName']) {
    const matches = nodes.filter(n => n[field].toLowerCase() === q);
    if (matches.length) return matches.length === 1 ? matches[0] : null;
  }
  const normal = x => x.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const key = normal(q);
  const hits = nodes.filter(n=>(n.subtopics || []).some(t=>normal(t.title)===key || (t.alias && normal(t.alias)===key)));
  return hits.length===1 ? hits[0] : null;
}
function medianSeconds(items) {
  const times = items.map(x => x.seconds).filter(x => x > 0).sort((a,b) => a-b);
  const m = Math.floor(times.length / 2);
  return times.length ? Math.round((times[m] + times[Math.floor((times.length-1)/2)]) / 2) : null;
}
export function mistakeReport(state, course, now, days = 30) {
  check([7,30].includes(days) && Number.isSafeInteger(now), 'Choose a 7 or 30 day window and a timestamp.');
  const today = dayOf(now);
  const current = [], previous = [], groups = new Map();
  const sessions = state.history.filter(s => s.exam === course.exam && s.at <= now);
  for (const s of sessions) {
    const age = today - dayOf(s.at);
    if (age >= days * 2) continue;
    if (age >= days) { previous.push(...s.items); continue; }
    for (const item of s.items) {
      current.push(item);
      const key = planKey(item);
      if (!groups.has(key)) groups.set(key, {items:[], missed:new Set(), latest:null});
      const group = groups.get(key);
      group.items.push(item);
      if (item.status !== 'correct') {
        group.missed.add(s.uid);
        if (!group.latest || s.at >= group.latest.at) group.latest = {uid:s.uid, at:s.at};
      }
    }
  }
  const earlier = summarize(previous);
  const summary = summarize(current);
  const topics = byTopic(current).filter(t => t.gap).map(t => {
    const group = groups.get(planKey(t));
    const node = courseMatch(course,t);
    const path = node ? studyPath(course,node.id).slice(0,-1) : [];
    const first = path.find(n => !topicStatus(state,course,n).complete);
    const missed = group.items.filter(x => x.status !== 'correct');
    return {...t, missedSessions:group.missed.size, lastMiss:group.latest,
      medianSeconds: medianSeconds(missed), reasons:planReasons(missed),
      nodeId:node?.id ?? null, firstStep:first?.id ?? null};
  });
  return {
    exam:course.exam, days, today, summary, previous:earlier,
    accuracyChange:summary.accuracy === null || earlier.accuracy === null ? null : summary.accuracy - earlier.accuracy,
    reasons:planReasons(current), topics, repeated:topics.filter(t => t.missedSessions >= 2).length,
    bySubject:course.subjects.map(subject => ({subject,...summarize(current.filter(r=>r.subject===subject))}))
  };
}
export function planDefaults() {
  return { minutes:45, weekdays:[1,2,3,4,5,6,0], target:'', completed:[], day:0 };
}
export function validatePlanner(state, courses, now = Date.now()) {
  if (state.planner === undefined) return;
  const obj = v => v && typeof v === 'object' && !Array.isArray(v);
  check(obj(state.planner), 'Invalid planner data.');
  for (const [exam,p] of Object.entries(state.planner)) {
    check(Object.hasOwn(courses,exam) && obj(p), 'Unknown planner exam.');
    const c = courses[exam];
    check(Number.isInteger(p.minutes) && p.minutes >= 15 && p.minutes <= 180 && p.minutes % 15 === 0, 'Choose 15 to 180 minutes in 15-minute blocks.');
    check(Array.isArray(p.weekdays) && p.weekdays.length && new Set(p.weekdays).size === p.weekdays.length &&
      p.weekdays.every(d=>Number.isInteger(d) && d>=0 && d<7), 'Select at least one study day.');
    check(p.target === '' || c.nodes.some(n => n.id === p.target), 'Choose a topic in this exam.');
    if (p.focus !== undefined && p.focus !== '') {
      check(c.nodes.find(n=>n.id===p.target)?.subtopics?.some(t=>t.id===p.focus),
        'Choose a directly matched subtopic within your target.');
    }
    check(Number.isInteger(p.day) && p.day >= 0 && p.day <= 100000000 && Array.isArray(p.completed) && p.completed.length <= 12, 'Invalid plan progress.');
    // Past completion records can predate a change of weekly schedule.
    if (p.day===dayOf(now) && p.completed.length)
      check(p.weekdays.includes((p.day+4)%7) && p.completed.length*15<=p.minutes,
        'Completed blocks exceed the selected study time for today.');
    const keys = new Set();
    for (const row of p.completed) {
      check(obj(row) && (!Object.hasOwn(row,'covered') || (Array.isArray(row.covered) && row.covered.length<=5 &&
        row.covered.every(k=>typeof k==='string' && /^review:[a-z0-9-]{1,64}:[0-9]{1,3}$/.test(k)))) && c.subjects.includes(row.subject) && typeof row.topic === 'string' && row.topic.trim() && row.topic.length<=100 &&
        typeof row.key === 'string' && /^[a-z0-9:._-]{1,110}$/.test(row.key) && !keys.has(row.key), 'Invalid or duplicate study block.');
      keys.add(row.key);
    }
  }
}
// Future days are projections. They do not grant credit for a review or a skill.
export function weeklyPlan(state, course, now) {
  const exam = course.exam;
  if (state.planner !== undefined) {
    check(state.planner && typeof state.planner === 'object' && !Array.isArray(state.planner), 'Invalid planner data.');
    if (Object.hasOwn(state.planner, exam)) validatePlanner({planner:{[exam]:state.planner[exam]}},{[exam]:course},now);
  }
  const p = state.planner?.[exam] || planDefaults();
  const today = dayOf(now);
  const completed = p.day === today ? p.completed : [];
  const used = new Set(completed.flatMap(t=>[t.key,...(t.covered||[])]));
  const report = mistakeReport(state,course,now,30);
  const history = state.history.filter(s => s.at <= now && s.exam === exam);
  // A correct retry keeps its original question identity but advances its due day.
  // Today's completed block covers only the earlier occurrence.
  const queue = reviewQueue(history,exam,now).filter(r=>
    r.due>today || !used.has('review:'+r.uid+':'+r.i));
  const limit = p.minutes / 15;
  const candidates = [];
  const added = new Set();
  const nodes = new Map(course.nodes.map(n=>[n.id,n]));
  function study(n, why) {
    if (added.has(n.id)) return;
    const status = topicStatus(state,course,n);
    const done = state.subtopics?.[exam] || [];
    const focus = n.id === p.target && p.focus
      ? n.subtopics.find(t=>t.id===p.focus && !done.includes(t.id)) : null;
    if (status.complete && !focus) return;
    added.add(n.id);
    const skill = n.skills.find(s=>!status.selected.includes(s));
    const key = focus ? 'focus:'+focus.id : 'learn:'+n.id;
    candidates.push({key, kind:'learn', subject:n.subject, topic:n.name, nodeId:n.id, why,
      step:focus ? 'Study '+focus.title+'. Explain it with one example.' : skill,
      ...(focus ? {subtopicId:focus.id} : {})});
  }
  if (p.target) {
    const goal = nodes.get(p.target);
    for (const n of studyPath(course,p.target)) study(n,n.id===goal.id?'Your chosen topic':'Foundation for '+goal.name);
  }
  const ranked = [...report.topics].sort((a,b)=>
    b.gap + 3*(b.missedSessions-1) - a.gap - 3*(a.missedSessions-1));
  for (const t of ranked.slice(0,3)) {
    if (!t.nodeId) continue;
    if (t.firstStep) study(nodes.get(t.firstStep),'Foundation for '+t.topic);
    const n = nodes.get(t.nodeId);
    const why = t.gap+' marks missed in '+t.missedSessions+(t.missedSessions===1?' session':' sessions');
    candidates.push({key:'reflect:'+n.id, kind:'reflect', subject:n.subject, topic:n.name,
      nodeId:n.id, why, step:t.reasons[0].tip, uid:t.lastMiss.uid});
  }
  const groups = course.subjects.map(subject => course.order.map(id=>nodes.get(id))
    .filter(n=>n.subject===subject && !topicStatus(state,course,n).complete));
  // Pick the first available concept per subject while respecting prerequisite order.
  const scheduled = new Set([...added, ...course.nodes.filter(n=>topicStatus(state,course,n).complete).map(n=>n.id)]);
  for (let round=0;round<course.nodes.length;round++) {
    let progress=false;
    for (const group of groups) {
      const eligible = group.filter(n=> !scheduled.has(n.id) && n.requires.every(id=>scheduled.has(id)));
      const started = eligible.find(n=>topicStatus(state,course,n).done);
      const n = started || eligible[0];
      if (!n) continue;
      progress=true;
      scheduled.add(n.id);
      study(n, started?'Continue your checklist':n.requires.length?'Next in the study order':'Start with a foundation');
    }
    if (!progress) break;
  }
  let cursor=0;
  const scheduledReviews = new Set();
  const dates=[];
  for (let offset=0;offset<7;offset++) {
    const day = today+offset;
    const active = p.weekdays.includes((day+4)%7);
    const tasks = offset===0 ? completed.map(t=>({...t,kind:'done',done:true})) : [];
    const budget = active ? limit : 0;
    if (tasks.length < budget) {
      const batches = new Map();
      for (const r of queue) {
        const key = 'review:'+r.uid+':'+r.i;
        if (r.due>day || scheduledReviews.has(key)) continue;
        const group = planKey(r)+'|'+(r.id?'quiz':r.uid);
        let batch=batches.get(group);
        if (!batch || batch.refs.length===5) {
          if (tasks.length>=budget) continue;
          batch={key, kind:r.id?'retry':'mock', topic:r.topic, subject:r.subject, uid:r.uid, refs:[],
            nodeId:courseMatch(course,r)?.id || null, why:r.due<today?'Overdue review':r.stage?'Spaced review':'Unresolved mistake',
            step:r.id?'Retry these questions without looking at the solutions.':'Redo the marked questions on your own paper.'};
          batches.set(group,batch);
          tasks.push(batch);
        }
        batch.refs.push({uid:r.uid,i:r.i,id:r.id,label:r.label || ''});
        scheduledReviews.add(key);
      }
    }
    while (tasks.length<budget && cursor<candidates.length) {
      const next=candidates[cursor++];
      if (!used.has(next.key)) { tasks.push(next); used.add(next.key); }
    }
    if (tasks.length<budget) {
      const subject=course.subjects[offset%course.subjects.length];
      const key='mixed:'+day;
      if (!used.has(key)) tasks.push({key,kind:'mixed',topic:'Mixed practice',subject,why:'Consolidate completed topics',step:'Try a short set, then review every miss.'});
    }
    dates.push({day,active,tasks,minutes:15*tasks.length});
  }
  return {exam,today,settings:p,dates,remainingReviews:queue.length-scheduledReviews.size};
}
