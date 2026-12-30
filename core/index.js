// All engine functions are pure and work in Node or a modern browser.
export const subjects = {
  jee: ['Physics', 'Chemistry', 'Mathematics'],
  advanced: ['Physics', 'Chemistry', 'Mathematics'],
  neet: ['Physics', 'Chemistry', 'Biology']
};
export const tracks = {
  jee: 'JEE Main',
  advanced: 'JEE Advanced',
  neet: 'NEET UG'
};
export const reasons = ['Concept', 'Calculation', 'Misread', 'Time pressure', 'Guess', 'Other'];
export const waits = [1, 3, 7];
export function check(ok, msg) {
  if (!ok) throw new Error(msg);
}
function small(s, n = 120) {
  return typeof s === 'string' && s.trim() !== '' && s.length <= n && !/[\u0000-\u001f]/.test(s);
}
function track(t) {
  check(Object.hasOwn(subjects,t), 'Choose jee, advanced or neet.');
  return subjects[t];
}
export function validatePack(pack, existing = []) {
  check(pack?.version === 1 && Array.isArray(pack.questions) && pack.questions.length > 0 && pack.questions.length <= 1000, 'Expected a version 1 pack with 1–1000 questions.');
  check(small(pack.title) && small(pack.creator) && small(pack.license), 'Add a title, creator and license.');
  const ids = new Set(existing.map(q => q.id)),
    prompts = new Set(existing.map(q => q.prompt.trim().toLowerCase()));
  for (const [i, q] of pack.questions.entries()) {
    const at = 'Question ' + (i + 1) + ' · ';
    check(small(q?.id, 64) && /^[a-z0-9][a-z0-9._-]*$/.test(q.id) && !ids.has(q.id), at + 'invalid or duplicate id.');
    check([...subjects.jee, 'Biology'].includes(q.subject) && small(q.topic, 80), at + 'invalid subject or topic.');
    check(small(q.prompt, 1200) && !prompts.has(q.prompt.trim().toLowerCase()), at + 'missing or duplicate prompt.');
    check(Array.isArray(q.options) && q.options.length === 4 && q.options.every(o => small(o, 500)) && new Set(q.options.map(x => x.trim())).size === 4, at + 'enter four different options.');
    check(Number.isInteger(q.key) && q.key >= 0 && q.key <= 3 && small(q.solution, 1500), at + 'key must be 0–3 and solution is required.');
    ids.add(q.id);
    prompts.add(q.prompt.trim().toLowerCase());
  }
  return pack.questions;
}
export function grade(bank, exam, answers, drafts) {
  const allowed = track(exam),
    index = new Map(bank.map(q => [q.id, q])),
    seen = new Set();
  check(Array.isArray(answers) && answers.length && answers.length <= 250, 'Choose 1–250 questions.');
  return answers.map(a => {
    const draft=drafts?.byId.get(a?.id);
    if (draft) check(Object.hasOwn(draft.paths,exam),draft.subject+' question outside this exam.');
    const q = draft || index.get(a?.id);
    check(q && allowed.includes(q.subject) && !seen.has(a.id), 'Unknown, repeated or out-of-track question.');
    seen.add(a.id);
    check(a.answer === null || [0, 1, 2, 3].includes(a.answer), 'Use null or an option index from 0 to 3.');
    const seconds = a.seconds ?? 0;
    check(Number.isInteger(seconds) && seconds >= 0 && seconds <= 86400, 'Invalid duration.');
    return {
      id: q.id,
      subject: q.subject,
      topic: draft ? draft.paths[exam].title : q.topic,
      answer: a.answer,
      seconds,
      status: a.answer === null ? 'skipped' : a.answer === q.key ? 'correct' : 'wrong'
    };
  });
}
export function summarize(items) {
  let correct = 0,
    wrong = 0,
    skipped = 0,
    seconds = 0;
  for (const r of items) {
    if (r.status === 'correct') correct++;else if (r.status === 'wrong') wrong++;else if (r.status === 'skipped') skipped++;else throw Error('Unknown result.');
    seconds += r.seconds || 0;
  }
  const n = correct + wrong + skipped;
  return {
    n,
    correct,
    wrong,
    skipped,
    seconds,
    score: 4 * correct - wrong,
    max: 4 * n,
    accuracy: correct + wrong ? Math.round(100 * correct / (correct + wrong)) : null,
    gap: 5 * wrong + 4 * skipped
  };
}
export function byTopic(items) {
  const groups = new Map();
  for (const r of items) {
    const id = r.subject + '|' + r.topic.toLowerCase().trim();
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(r);
  }
  return [...groups.values()].map(rows => ({
    subject: rows[0].subject,
    topic: rows[0].topic,
    ...summarize(rows)
  })).sort((a, b) => b.gap - a.gap || b.wrong - a.wrong || a.topic.localeCompare(b.topic));
}
function csvRows(src) {
  check(typeof src === 'string' && src.length <= 250000, 'CSV must be under 250,000 characters.');
  const rows = [];
  let row = [],
    v = '',
    quoted = false,
    closed = false;
  src = src.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n') + '\n';
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        v += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
        closed = true;
      } else v += c;
    } else if (c === ',' || c === '\n') {
      row.push(v.trim());
      v = '';
      closed = false;
      if (c === '\n') {
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else if (c === '"' && !v && !closed) quoted = true;else {
      check(!closed && c !== '"', 'Malformed CSV quotes.');
      v += c;
    }
  }
  check(!quoted, 'Unclosed CSV quote.');
  return rows;
}
export function parseMock(raw, exam) {
  const allowed = track(exam),
    [header, ...rows] = csvRows(raw);
  check(header && rows.length > 0 && rows.length <= 250, 'Include a header and 1–250 result rows.');
  const h = header.map(x => x.toLowerCase());
  check(new Set(h).size === h.length && h.every(k => ['subject', 'topic', 'question', 'status', 'answer', 'key', 'seconds', 'reason'].includes(k)), 'Unexpected or duplicate column. Use the template.');
  check(['topic', 'subject'].every(k => h.includes(k)) && (h.includes('status') ? !h.includes('key') && !h.includes('answer') : h.includes('key') && h.includes('answer')), 'Include subject, topic and either status or answer and key.');
  const labels = new Set();
  return rows.map((cells, i) => {
    const where = 'Row ' + (i + 2) + ' · ';
    check(cells.length === h.length, where + 'check column count.');
    const read = k => cells[h.indexOf(k)] || '';
    let subject = allowed.find(s => s.toLowerCase() === read('subject').toLowerCase());
    if (allowed.includes('Mathematics') && read('subject').toLowerCase() === 'maths') subject = 'Mathematics';
    check(subject, where + 'use ' + allowed.join(', ') + '.');
    const topic = read('topic'),
      label = read('question') || 'Q' + (i + 1);
    check(small(topic, 80) && small(label, 300) && !labels.has(subject + '|' + label), where + 'use a topic and unique question label per subject.');
    labels.add(subject + '|' + label);
    let status = read('status').toLowerCase();
    if (!h.includes('status')) {
      const a = read('answer').toUpperCase(),
        k = read('key').toUpperCase();
      check(/^[ABCD]$/.test(k) && /^[ABCD]?$/.test(a), where + 'use A–D and leave skipped answers blank.');
      status = !a ? 'skipped' : a === k ? 'correct' : 'wrong';
    }
    const sec = read('seconds') || '0',
      reason = read('reason');
    check(['correct', 'wrong', 'skipped'].includes(status), where + 'status must be correct, wrong or skipped.');
    check(/^\d{1,5}$/.test(sec) && +sec <= 86400 && (!reason || small(reason, 80)), where + 'invalid seconds or reason.');
    return {
      id: null,
      subject,
      topic,
      label,
      status,
      seconds: +sec,
      reason
    };
  });
}
export function analyzeMock(raw, exam) {
  const items = parseMock(raw, exam);
  return {
    items,
    summary: summarize(items),
    topics: byTopic(items)
  };
}
export function dayOf(ms) {
  return Math.floor((ms + 19800000) / 86400000);
} // calendar days in India
export function reviewQueue(history, exam, now) {
  const book = new Map(),
    today = dayOf(now);
  for (const s of history) {
    if (s.exam !== exam) continue;
    const day = dayOf(s.at);
    for (const [i, r] of s.items.entries()) {
      const key = r.id || s.uid + ':' + i;
      const last = book.get(key);
      if (r.status !== 'correct') {
        if (r.id || !r.done) book.set(key, {
          ...r,
          uid: s.uid,
          i,
          due: day,
          stage: 0,
          misses: (last?.misses || 0) + 1
        });
      } else if (last && day >= last.due) {
        if (last.stage >= waits.length) book.delete(key);else {
          last.due = day + waits[last.stage];
          last.stage++;
        }
      }
    }
  }
  return [...book.values()].map(r => ({
    ...r,
    inDays: r.due - today
  })).sort((a, b) => a.due - b.due || b.misses - a.misses);
}
export function selectSet(bank, exam, history, now, count = 6, subject = '', topic = '') {
  const allowed = track(exam);
  check(Number.isInteger(count) && count >= 1 && count <= 250, 'Invalid set size.');
  const past = history.filter(s => s.exam === exam),
    reps = new Map();
  for (const s of past) for (const r of s.items) if (r.id) reps.set(r.id, (reps.get(r.id) || 0) + 1);
  const queue = reviewQueue(history, exam, now),
    due = new Set(queue.filter(r => r.inDays <= 0).map(r => r.id));
  const future = new Set(queue.filter(r => r.inDays > 0).map(r => r.id));
  // Subjects get equal turns. Rank by active gap inside each subject.
  const weak = new Map(byTopic(queue.filter(r => r.inDays <= 0)).map(t => [t.subject + '|' + t.topic.toLowerCase(), t.gap]));
  const seed = dayOf(now) + past.length;
  function rank(q) {
    let h = seed;
    for (const c of q.id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const gap = weak.get(q.subject + '|' + q.topic.toLowerCase()) || 0;
    h = Math.imul(h ^ h >>> 16, 0x45d9f3b);
    return [due.has(q.id) ? 0 : future.has(q.id) ? 3 : gap ? 1 : 2, -gap, reps.get(q.id) || 0, (h ^ h >>> 16) >>> 0];
  }
  const groups = allowed.filter(s => !subject || s === subject).map(s => bank.filter(q => q.subject === s && (!topic || topic.toLowerCase() === q.topic.toLowerCase())).map(q => ({
    q,
    r: rank(q)
  })).sort((a, b) => a.r[0] - b.r[0] || a.r[1] - b.r[1] || a.r[2] - b.r[2] || a.r[3] - b.r[3]));
  const out = [];
  while (out.length < count && groups.some(g => g.length)) {
    for (const group of groups) {
      if (!group.length || out.length >= count) continue;
      // For equally fresh material, cover another topic before repeating.
      const first = group[0];
      const ix = first.r[0] === 2 ? group.findIndex(x => x.r[0] === 2 && x.r[2] === first.r[2] && !out.some(q => q.subject === x.q.subject && q.topic === x.q.topic)) : 0;
      out.push(group.splice(Math.max(0, ix), 1)[0].q);
    }
  }
  return out;
}
export function newState() {
  return {
    version: 1,
    history: [],
    packs: []
  };
}
export function validateState(state, base, drafts) {
  check(state?.version === 1 && Array.isArray(state.history) && Array.isArray(state.packs), 'Invalid backup. Expected Abhyas Nest v1.');
  const bank = [...base],
    ids = new Set();
  check(state.packs.length <= 100, 'A profile supports at most 100 packs.');
  for (const pack of state.packs) {
    const validated=validatePack(pack, bank);
    check(!drafts || !validated.some(q=>drafts.byId.has(q.id)), 'Question ID already used by built-in practice.');
    bank.push(...validated);
    check(bank.length <= 5000, 'A profile supports up to 5000 questions.');
  }
  for (const s of state.history) {
    check(typeof s?.uid === 'string' && /^[a-z0-9-]{1,64}$/.test(s.uid) && !ids.has(s.uid), 'Invalid or duplicate session.');
    ids.add(s.uid);
    check(small(s.name) && Number.isSafeInteger(s.at) && s.at > 0 && s.at < 8640000000000000 && ['practice', 'mock'].includes(s.kind), 'Invalid session metadata.');
    const allowed = track(s.exam);
    check(Array.isArray(s.items) && s.items.length > 0 && s.items.length <= 250, 'Invalid session length.');
    const verified = s.kind === 'practice' ? grade(bank, s.exam, s.items, drafts) : null;
    for (const [i, r] of s.items.entries()) {
      check(typeof r === 'object' && r && allowed.includes(r.subject) && small(r.topic, 80) && Number.isInteger(r.seconds) && r.seconds >= 0 && r.seconds <= 86400 && (!r.reason || small(r.reason, 80)), 'Invalid answer metadata.');
      check(['wrong', 'skipped', 'correct'].includes(r.status), 'Invalid result.');
      if (verified) check(['subject', 'topic', 'status'].every(k => r[k] === verified[i][k]), 'Answer inconsistent with bank.');else check(r.id === null && small(r.label, 300) && (r.done === undefined || typeof r.done === 'boolean'), 'Invalid mock result.');
    }
  }
  return bank;
}
