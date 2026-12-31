// The build embeds the same public engine in the private and portable editions.
const $ = s => document.querySelector(s),
  main = $('#app'),
  dialog = $('#modal');
const esc = x => String(x ?? '').replace(/[&<>"']/g, k => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[k]);
const icon = (name, size = 18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${CONFIG.icons[name] || ''}</svg>`;
const btn = (a, t, ic = '', cls = 'outline', value = '', attr = '') => `<button type="button" class="${cls}" data-act="${a}" data-v="${esc(value)}" ${attr}>${ic ? icon(ic) : ''}${esc(t)}</button>`;
const ib = (a, ic, title, v = '') => btn(a, '', ic, 'iconbtn', v, `title="${esc(title)}" aria-label="${esc(title)}"`);
const subIcon = {
  Physics: 'Atom',
  Chemistry: 'FlaskConical',
  Mathematics: 'SquareFunction',
  Biology: 'Dna'
};
const stamp = s => `<span class="stamp ${s}">${icon(subIcon[s], 23)}</span>`;
const empty = (head, copy, ic = 'BookCheck') => `<div class="empty"><i>${icon(ic, 27)}</i><h3>${head}</h3><p>${copy}</p></div>`;
const logo = `<button class="brand" data-act="nav" data-v="Dashboard"><svg width="39" height="39" viewBox="0 0 40 40" aria-hidden="true"><path d="M3 12Q11 12 18.5 18V35Q11 29 3 29Z" fill="#285bf1"/><path d="M37 12Q29 12 21.5 18V35Q29 29 37 29Z" fill="#15b6aa"/><path d="M8 8L20 2 32 8 20 14Z" fill="#285bf1"/></svg><span>Abhyas <b>Nest</b></span></button>`;
const fmt = (ms, opt = {
  day: 'numeric',
  month: 'short',
  year: 'numeric'
}) => new Date(ms).toLocaleDateString('en-IN', {
  timeZone: 'Asia/Kolkata',
  ...opt
});
const time = sec => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
const plural = (n, s) => n + ' ' + s + (n === 1 ? '' : 's');
const percent = x => x === null ? '—' : x + '%';
const base = CONFIG.starter.questions,
  hasApi = CONFIG.withApi,
  storeKey = 'abhyas-nest-v1';
let state = newState(),
  bank = base,
  revision = 0,
  exam = 'jee',
  page = 'Syllabus',
  filter = 'All',
  query = '',
  session = null,
  selected = '',
  imported = null,
  locked = false,
  storage = true;
let toastTimer;
function toast(t) {
  $('#toast').textContent = t;
  $('#toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').hidden = true, 4500);
}
const hist = () => state.history.filter(h => h.exam === exam);
const pool = () => bank.filter(q => subjects[exam].includes(q.subject));
const findQ = id => drafts.byId.get(id) || bank.find(q => q.id === id);
const queue = () => reviewQueue(state.history, exam, Date.now());
const due = () => queue().filter(r => r.inDays <= 0);
function topics() {
  const bySubject = subjects[exam].map(subject => new Map(pool().filter(q => q.subject === subject).map(q => [q.topic.toLowerCase(), {
    subject,
    topic: q.topic
  }])));
  const lists = bySubject.map(group => [...group.values()]),
    ordered = [];
  for (let i = 0; i < Math.max(...lists.map(list => list.length)); i++) {
    for (const list of lists) if (list[i]) ordered.push(list[i]);
  }
  return ordered;
}
const match = (a, b) => a.subject === b.subject && a.topic.toLowerCase() === b.topic.toLowerCase();
async function api(path, obj, method = 'POST') {
  const r = await fetch('/api/v1/' + path, obj ? {
    method,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(obj)
  } : {});
  const data = await r.json();
  check(r.ok, data.error || 'Unable to contact the local server.');
  return data;
}
async function commit(next) {
  validateProgress(next, courses);
  validatePlanner(next, courses);
  const updated = validateState(next, base, drafts);
  check(new Blob([JSON.stringify(next)]).size <= 3800000, 'Profile is full. Export a backup and remove older sessions.');
  if (hasApi) revision = (await api('state', {
    revision,
    state: next
  }, 'PUT')).revision;else if (storage) {
    const last = JSON.parse(localStorage.getItem(storeKey) || 'null');
    check((last?.revision || 0) === revision, 'Another tab made changes. Reload this page.');
    localStorage.setItem(storeKey, JSON.stringify({
      state: next,
      revision: revision + 1
    }));
    revision++;
  }
  bank = updated;
  state = next;
}
async function change(fn) {
  const next = structuredClone(state);
  fn(next);
  await commit(next);
}
function download(name, data, type = 'application/json') {
  const u = URL.createObjectURL(new Blob([data], {
      type
    })),
    a = document.createElement('a');
  a.download = name;
  a.href = u;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 5000);
}
function modal(title, body) {
  dialog.innerHTML = `<div class="row"><h2 id="modal-title">${esc(title)}</h2>${ib('close', 'X', 'Close')}</div>${body}<p id="error" role="alert"></p>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function navigate(p) {
  if(p === 'Planner' && page !== p) planOffset=0;
  page = p;
  query = '';
  filter = 'All';
  draw();
  window.scrollTo(0, 0);
}
function navItem(name, glyph) {
  const short = {'Dashboard':'Home', 'Mistake book':'Mistakes'}[name];
  const selected = page === name || (name === 'History' && page === 'Results');
  const label = short ? `<span class="full-nav">${name}</span><span class="short-nav">${short}</span>` : name;
  return `<button type="button" class="${selected ? 'active' : ''}" data-act="nav" data-v="${name}" aria-label="${name}" ${selected ? 'aria-current="page"' : ''}>${icon(glyph)}${label}</button>`;
}
function header() {
  const tabs = [['Syllabus', 'Network'], ['Dashboard', 'House'], ['Planner','CalendarDays'], ['Mistake book', 'BookMarked'], ['History', 'History']];
  $('#header').innerHTML = `<div class="wrap bar">${logo}<nav>${tabs.map(([t,i]) => navItem(t,i)).join('')}</nav><div class="actions">${btn('import', 'Import mock', 'Upload', 'outline compact')}${ib('settings', 'Settings', 'Data and settings')}</div></div>`;
  $('#foot').innerHTML = `<div class="wrap row"><span>Abhyas Nest · ${esc(CONFIG.version)}</span><span>${storage ? hasApi ? 'Local SQLite storage' : 'Saved in this browser' : 'Temporary session · Export before closing'}</span>${btn('settings', 'Data & tools', 'Database', 'link')}</div>`;
}
function draw() {
  if (session) return renderQuestion();
  header();
  if (page === 'Syllabus') return renderMap();
  graphResize?.disconnect();
  const head = `<div class="row top"><h1>${page === 'Dashboard' ? 'Study dashboard' : page === 'Planner' ? 'Study planner' : page}</h1><div class="switch" role="group" aria-label="Exam">${Object.entries(tracks).map(([k, n]) => btn('exam', n, '', exam === k ? 'on' : '', k, 'aria-pressed="' + (exam === k) + '"')).join('')}</div></div>`;
  main.innerHTML = head + (exam === 'advanced' ? '<p class="formatnote">Foundation practice only. The +4 / −1 model is a study aid. JEE Advanced paper formats and scoring vary.</p>' : '') + (page === 'Dashboard' ? home() : page === 'Planner' ? plannerPage() : page === 'History' ? historyPage() : page === 'Results' ? results() : book());
  if (page === 'Dashboard') showTopics();
}
function home() {
  const past = hist(),
    now = Date.now(),
    d = dayOf(now),
    items = past.filter(s => dayOf(s.at) > d - 7).flatMap(h => h.items);
  const a = summarize(items),
    q = due(),
    retry = q.filter(r => r.id).slice(0, 250);
  const activeDays = new Set(past.map(h => dayOf(h.at)));
  const days = Array.from({
    length: 7
  }, (_, i) => {
    const day = d - 6 + i;
    return `<div title="${fmt(day * 86400000)}"><span>${fmt(day * 86400000, {
      weekday: 'short'
    })}</span><i class="${activeDays.has(day) ? 'yes' : i === 6 ? 'today' : ''}">${activeDays.has(day) ? icon('Check', 16) : ''}</i></div>`;
  }).join('');
  const next = byTopic(q)[0];
  const n = selectSet(bank, exam, state.history, now, 6).length;
  return `<section class="hero">${CONFIG.art}<div class="hero-copy">
 <div class="eyebrow">${icon('Zap', 16)} Daily challenge</div><h2>${tracks[exam]} mixed practice</h2>
 <div class="meta"><span>${icon('ListChecks')}${n} questions</span><span>${icon('Layers')}3 subjects</span><span>${icon('Clock3')}~10 min</span></div>
 <div class="buttons">${btn('start', 'Start practice', 'Play', 'primary')}${btn('custom', 'Customize', 'SlidersHorizontal', 'outline')}</div>
 </div></section>
 <div class="layout">
 <section class="card topics"><div class="row"><h2>Practice by topic</h2>${ib('search', 'Search', 'Search topics')}</div>
 <div class="buttons bank-jump">${btn('map-subject','Chemistry practice','FlaskConical','outline','Chemistry')}${btn('map-subject','Physics practice','Atom','outline','Physics')}${exam!=='neet'?btn('map-subject','Maths practice','SquareFunction','outline','Mathematics'):btn('map-node','Botany practice','Dna','outline','flower')+btn('map-node','Zoology practice','Dna','outline','human')}</div>
 <input class="search" id="search" type="search" aria-label="Search topics" placeholder="Find a topic or subtopic…" ${query ? '' : 'hidden'} value="${esc(query)}">
 <div class="tabs">${['All', ...subjects[exam]].map(s => btn('filter', s, '', filter === s ? 'on' : '', s)).join('')}</div><div id="topics"></div></section>
 <aside><section class="card weekly"><div class="row"><h2>Last 7 days</h2>${icon('CalendarDays', 20)}</div><div class="stats"><div><strong>${a.n}</strong><p>Questions</p></div><div><strong>${percent(a.accuracy)}</strong><p>Accuracy</p></div><div><strong>${new Set(past.filter(s => dayOf(s.at) > d - 7).map(h => dayOf(h.at))).size}<small> / 7</small></strong><p>Active days</p></div></div><div class="days">${days}</div></section>
 <section class="card revision"><div class="row"><h2>Revision queue</h2><span class="count">${q.length} due</span></div>
 ${next ? `<div class="priority">${stamp(next.subject)}<div><h3>${esc(next.topic)}</h3><p>${next.wrong} wrong · ${next.skipped} skipped</p></div></div>${retry.length ? btn('retry', 'Review ' + plural(retry.length, 'question'), 'Repeat2', 'primary wide') : btn('nav', 'Review mock mistakes', 'BookMarked', 'outline wide', 'Mistake book')}` : `${empty(queue().length ? 'Next review in ' + plural(queue()[0].inDays, 'day') : 'All clear for today', 'Wrong and skipped questions come back here for review.', 'BookCheck')}`}
 ${btn('nav', 'Open mistake book', '', 'link wide', 'Mistake book')}</section>
 <section class="card extra"><h3>${icon('FileSpreadsheet', 21)} Already took a mock?</h3><p>Import your result sheet to find the topics that cost you the most marks.</p>${btn('import', 'Analyse a mock', 'Upload', 'link')}</section></aside>
 </div>`;
}
function showTopics() {
  const list = topics(),
    seen = hist().flatMap(h => h.items),
    errors = due();
  const key = t => t.subject + '|' + t.topic.toLowerCase();
  const buckets = new Map(list.map(t => [key(t), {
    n: 0,
    tried: new Set(),
    gaps: 0
  }]));
  for (const q of pool()) buckets.get(key(q)).n++;
  for (const r of seen) if (r.id && !drafts.byId.has(r.id) && r.status !== 'skipped') buckets.get(key(r))?.tried.add(r.id);
  for (const r of errors) if (!drafts.byId.has(r.id)&&buckets.has(key(r))) buckets.get(key(r)).gaps++;
  const matches=findPracticeSets(examDirectory(),query,filter);
  const attempted=new Set(seen.filter(r=>r.status!=='skipped').map(r=>r.id));
  const sets=matches.map(({subject,chapter,scope,target,title})=>{
    const done=target.questions.filter(q=>attempted.has(q.id)).length;
    const path=[target.branch||subject,scope,chapter===title?'':chapter].filter(Boolean).join(' · ');
    return `<div class="topic">${stamp(subject)}<div class="grow"><h3>${esc(title)}</h3>
      <p>${esc(path)} · ${done}/10 tried</p></div>
      ${btn('map-set','Choose level','','soft',target.questions[0].id)}</div>`;
  }).join('');
  const quick=list.map((t, i) => {
    if (filter !== 'All' && filter !== t.subject || !t.topic.toLowerCase().includes(query.trim().toLowerCase())) return '';
    const {
        n,
        tried,
        gaps
      } = buckets.get(key(t)),
      done = tried.size;
    return `<div class="topic">${stamp(t.subject)}<div class="grow"><h3>${esc(t.topic)}</h3><p>${t.subject} · ${plural(n, 'question')}${gaps ? ' · ' + gaps + ' due' : ''}</p></div><div class="meter"><small>${done}/${n} tried</small><div><i style="width:${100 * done / n}%"></i></div></div>${btn('topic', 'Practice', '', 'soft', i)}</div>`;
  }).join('');
  const headings=sets?'<h3 class="gap">Subject practice · '+plural(matches.length,'set')+'</h3>':'';
  $('#topics').innerHTML = (headings+sets+(quick?'<h3 class="gap">Starter and imported questions</h3>'+quick:'')) ||
    empty('No matching topics','Try another search or subject.','Search');
}
function custom() {
  const opts = [['Mixed subjects', ''], ...subjects[exam].map(s => [s, s])];
  modal('Customize practice', `<p>Mixed practice uses starter and imported questions. Choose a subject on the dashboard to practise a specific set.</p><label>Subject<select id="subject">${opts.map(([t, v]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
 <label>Questions<input id="amount" type="number" min="1" value="10"></label><p id="available"></p><p>Due questions come first, followed by weak topics and less practised questions. Each correct answer earns 4 marks. A wrong answer costs 1 mark. Skips score 0.</p>
 ${btn('make', 'Start practice', 'Play', 'primary wide')}`);
  function update() {
    const n = Math.min(250, pool().filter(q => !$('#subject').value || q.subject === $('#subject').value).length);
    $('#amount').max = n;
    $('#amount').value = Math.min(n, +$('#amount').value);
    $('#available').textContent = n + ' available for ' + tracks[exam];
  }
  $('#subject').onchange = update;
  update();
}
function start(qs, name) {
  check(qs.length > 0, 'No questions here yet.');
  dialog.close(); // Shuffle visible choices while preserving canonical indexes for grading.
  const orders = qs.map(() => {
    const a = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  });
  session = {
    qs,
    name,
    orders,
    answers: qs.map(q => ({
      id: q.id,
      answer: null,
      seconds: 0
    })),
    index: 0,
    started: Date.now(),
    since: Date.now()
  };
  renderQuestion();
  window.scrollTo(0, 0);
}
function tick() {
  if (session && $('#clock')) $('#clock').textContent = time(Math.floor((Date.now() - session.started) / 1000));
}
setInterval(tick, 500);
function capture() {
  const r = session.answers[session.index];
  r.seconds = Math.min(86400, r.seconds + Math.round((Date.now() - session.since) / 1000));
  session.since = Date.now();
}
function renderQuestion() {
  const {
      qs,
      name,
      index: i,
      answers
    } = session,
    q = qs[i],
    n = qs.length,
    ans = answers[i].answer,
    done = answers.filter(a => a.answer !== null).length;
  $('#header').innerHTML = `<div class="wrap bar"><strong class="testname">${esc(q.biologyTarget && name.startsWith(q.branch+' practice')?q.branch+' practice':name)}</strong><div class="actions"><span class="clock">${icon('Timer')}<span id="clock"></span></span>${btn('quit', 'Exit', 'X', 'outline compact')}</div></div>`;
  $('#foot').innerHTML = '';
  main.innerHTML = `<div class="testgrid"><section class="card problem"><div class="row"><span class="kicker">${q.subject} · ${esc(biology.index.get(q.biologyTarget)?.chapter || drafts.byId.get(q.id)?.paths[exam]?.title || q.topic)}${drafts.byId.has(q.id)?' · '+q.difficulty:''}</span><strong>${i + 1} / ${n}</strong></div>
 <div class="progress"><i style="width:${100 * (i + 1) / n}%"></i></div><h2>${['Chemistry','Biology'].includes(q.subject) ? esc(q.prompt).replace(/ +(?=\(\d\) )/g,'<br>') : esc(q.prompt)}</h2>
 <div class="options">${session.orders[i].map((j, position) => `<button data-act="answer" data-v="${j}" aria-pressed="${ans === j}" class="${ans === j ? 'picked' : ''}"><i>${'ABCD'[position]}</i><span>${esc(q.options[j])}</span></button>`).join('')}</div>
 <div class="row tools">${btn('clear', 'Clear answer', '', 'link', '', ans === null ? 'disabled' : '')}<span>+4 correct · −1 wrong · 0 skipped</span></div>
 <div class="row navrow">${btn('move', 'Previous', '', 'outline', i - 1, i ? '' : 'disabled')}${i === n - 1 ? btn('finish', 'Finish session', 'Check', 'primary') : btn('move', ans === null ? 'Skip question' : 'Next question', '', 'primary', i + 1)}</div></section>
 <aside><section class="card palette"><h2>Questions</h2><p>${done} answered · ${n - done} remaining</p><div class="numbers">${answers.map((r, j) => btn('move', j + 1, '', (r.answer !== null ? 'answered ' : '') + (j === i ? 'current' : ''), j)).join('')}</div>${btn('finish', 'Submit session', 'CheckCheck', 'outline wide')}</section></aside></div>`;
  tick();
}
async function saveSession(name, kind, items) {
  const s = {
    exam,
    name,
    kind,
    practiceEdition: 5,
    items,
    at: Date.now(),
    uid: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
  };
  await change(x => {
    x.history.push(s);
    if (session?.block && session.planDay === dayOf(s.at)) finishBlock(x,exam,session.planDay,session.block);
  });
  selected = s.uid;
  session = null;
  imported = null;
  dialog.close();
  navigate('Results');
}
function historyPage() {
  const rows = hist().reverse();
  return `<section class="card"><div class="row"><h2>Sessions</h2><span class="count">${rows.length} total</span></div>
 ${rows.map(s => {
    const a = summarize(s.items);
    return `<div class="topic">${icon(s.kind === 'mock' ? 'FileSpreadsheet' : 'ListChecks', 24)}<div class="grow"><h3>${esc(s.name)}</h3><p>${fmt(s.at)} · ${plural(a.n, 'question')} · ${percent(a.accuracy)} accuracy</p></div><strong>${a.score}/${a.max}</strong>${btn('results', 'View', '', 'soft', s.uid)}</div>`;
  }).join('') || empty('Your first session starts here', 'Try a practice set or import your mock results.', 'History')}
 ${rows.length ? '' : btn('start', 'Start practice', 'Play', 'primary center')}</section>`;
}
function solution(r, i, s) {
  const latest = findQ(r.id);
  const q = asAttempted(latest,s);
  const archived = q !== latest;
  const label = q ? esc(q.prompt) : esc(r.label);
  return `<details class="review"><summary><span class="badge ${r.status}">${r.status}</span><span>${label}</span></summary>
 <p>${r.subject} · ${esc(r.topic)}${r.seconds ? ' · ' + time(r.seconds) : ''}</p>
 ${q ? `<p>Your answer <b>${r.answer === null ? 'Skipped' : esc(q.options[r.answer])}</b></p><p>${archived?'Earlier key':'Correct answer'} <b class="green">${esc(q.options[q.key])}</b></p><div class="explain">${archived ? `<b>Earlier draft · Original score preserved</b><p>This version has been revised. Use the updated question for study.</p><b>Updated question</b><p>${esc(latest.prompt)}</p><b>Updated answer</b><p>${esc(latest.options[latest.key])}</p>` : ''}${drafts.byId.has(q.id)?'<b>'+q.difficulty+'</b><br>':''}${esc(latest.solution)}</div>` : '<p>Refer to your original question paper and answer key.</p>'}
 ${r.status !== 'correct' ? `<label>Why did you miss this?<select data-reason="${i}" data-uid="${s.uid}">${[...new Set(['', ...reasons, r.reason || ''])].map(t => `<option value="${esc(t)}" ${t === (r.reason || '') ? 'selected' : ''}>${esc(t || 'Choose a reason')}</option>`).join('')}</select></label>` : ''}</details>`;
}
function results() {
  const s = hist().find(x => x.uid === selected);
  if (!s) return historyPage();
  const a = summarize(s.items),
    rows = byTopic(s.items),
    top = rows.find(t => t.gap > 0),
    missed = top && s.items.find(r=>r.status!=='correct'&&match(r,top)&&examDirectory().byQuestion.has(r.id)),
    ix = top ? topics().findIndex(t => match(t, top)) : -1;
  return `<section class="card"><div class="row"><h2>${esc(s.name)}</h2><span class="muted">${fmt(s.at)}</span></div>
 <div class="stats big">${[[a.score + '/' + a.max, 'Score'], [percent(a.accuracy), 'Accuracy'], [a.correct, 'Correct'], [a.wrong, 'Wrong'], [a.skipped, 'Skipped']].map(([v, k]) => `<div><strong>${v}</strong><p>${k}</p></div>`).join('')}</div><p>Accuracy excludes skips. This practice score uses +4, −1 and 0.</p></section>
 <div class="layout result"><section class="card"><h2>Question review</h2><p>Open a question for its ${s.kind === 'mock' ? 'details' : 'worked solution'}.</p>${s.items.map((r, i) => solution(r, i, s)).join('')}</section>
 <aside><section class="card"><h2>${top ? 'Revise first' : 'Session complete'}</h2>${top ? `<div class="priority">${stamp(top.subject)}<div><h3>${esc(top.topic)}</h3><p>${top.wrong} wrong · ${top.skipped} skipped</p></div></div>
 ${missed ? btn('map-set','Revisit this set','Repeat2','primary wide',missed.id) : ix >= 0 ? btn('topic', 'Practise this topic', 'Repeat2', 'primary wide', ix) : btn('nav', 'Open mistake book', 'BookMarked', 'outline wide', 'Mistake book')}` : '<p>Every answer was correct. Try a different mix next.</p>'}
 ${top ? mapLink(top) : ''}
 ${btn('nav', 'See my study plan', 'CalendarDays', 'soft wide', 'Planner')}
 <h3 class="gap">Marks short of full score</h3>${rows.map(t => `<div class="row loss"><span>${esc(t.topic)}</span><b>${t.gap}</b></div>`).join('')}<p>5 per wrong answer and 4 per skip. This is the gap to a perfect score, not a prediction.</p>
 <div class="row gap">${btn('nav', 'All sessions', 'History', 'link', 'History')}${ib('delete', 'Trash2', 'Delete session', s.uid)}</div></section></aside></div>`;
}
function book() {
  const q = queue(),
    n = Math.min(250, due().filter(r => r.id).length);
  return `<section class="card"><div class="row"><h2>Revision queue</h2>${n ? btn('retry', 'Retry due (' + n + ')', 'Repeat2', 'primary') : ''}</div>
 ${btn('plan-report','Analyse my mistakes','ChartNoAxesColumn','soft wide')}
 <p>After a correct retry, review after 1, 3 and 7 days. A miss starts the cycle again. Review imported mistakes with your own paper.</p>
 ${q.map((r, i) => `<div class="topic book">${stamp(r.subject)}<div class="grow"><h3>${esc(r.topic)} <span class="count">${r.inDays > 0 ? 'In ' + plural(r.inDays, 'day') : 'Due now'}</span></h3><p>${esc(r.id ? findQ(r.id).prompt : r.label + ' · ' + hist().find(s => s.uid === r.uid).name)}</p><p>${esc(r.reason || r.status)} · ${r.id ? r.stage ? 'Review ' + r.stage + ' of 3' : 'Awaiting correct retry' : 'Imported mock'}</p></div><div class="bookbtn">${btn('results', 'Review', '', 'link', r.uid)}${r.id ? btn('one', 'Retry', '', 'soft', r.id) : btn('resolve', 'Mark revised', 'Check', 'soft', i)}</div></div>`).join('') || empty('No pending mistakes', 'Wrong and skipped questions from practice or imported mocks will appear here.')}
 ${!q.length ? btn('start', 'Start practice', 'Play', 'primary center') : ''}</section>`;
}
function importForm() {
  imported = null;
  modal('Import mock results', `<p>Analyse a ${tracks[exam]} result sheet. Use one row per question. Include correct answers for a complete score.</p>
 <div class="buttons">${btn('template', 'CSV example', 'Download', 'link')}${btn('example', 'Preview example', '', 'link')}</div>
 <label>Test name<input id="mockname" maxlength="100" value="Mock · ${fmt(Date.now())}"></label>
 <label>Choose a CSV file<input type="file" id="csv" accept=".csv,text/csv"></label>
 <label>Or paste CSV<textarea id="csvtext" rows="5" placeholder="subject,topic,question,status&#10;Physics,Kinematics,Q1,wrong"></textarea></label>
 <p>Use correct, wrong or skipped in the status column. You can also use answer and key columns with A–D. Leave skipped answers blank. Keep names and roll numbers out of the sheet.</p>
 <div id="preview"></div>${btn('analyze', 'Check results', 'ListChecks', 'primary wide')}`);
  const reset = () => {
    imported = null;
    $('#preview').innerHTML = '';
    $('#error').textContent = '';
  };
  $('#csvtext').oninput = reset;
  $('#csv').onchange = async e => {
    reset();
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 800000) {
      $('#error').textContent = 'Choose a smaller CSV file.';
      return;
    }
    $('#csvtext').value = await f.text();
  };
}
async function analyze() {
  const csv = $('#csvtext').value;
  const data = hasApi ? await api('analyze', {
    csv,
    exam
  }) : analyzeMock(csv, exam);
  const a = data.summary;
  check(csv === $('#csvtext').value, 'Check your updated data again.');
  imported = data.items;
  $('#preview').innerHTML = `<div class="explain"><strong>Score ${a.score}/${a.max} · ${a.correct} correct · ${a.wrong} wrong · ${a.skipped} skipped</strong><p>${a.gap ? 'Revise first · ' + esc(data.topics[0].topic) : 'No misses in this sheet.'}</p></div>${btn('accept', 'Save results', 'Save', 'primary wide')}`;
  $('#preview').scrollIntoView({
    block: 'nearest'
  });
}
function settings() {
  modal('Data & tools', `<p>${!storage ? 'Storage is unavailable. Export before closing.' : hasApi ? 'Your local Node server stores this browser profile in SQLite.' : 'Progress stays in this browser. Clearing site data removes it.'} Backups include planner settings, syllabus progress, all three exams, custom packs and practice history.</p>
 <div class="buttons">${btn('export', 'Export backup', 'Download')}${btn('restore', 'Restore backup', 'Upload')}</div>
 <hr><h3>Question packs</h3><p>${bank.length} questions installed · ${pool().length} available for ${tracks[exam]}. Download the JSON template to make your own set.</p>
 <div class="buttons">${btn('pack', 'Import pack', 'FileUp')}${btn('packex', 'Template', 'FileJson', 'link')}${btn('bank', 'Starter bank', 'Download', 'link')}</div>
 ${state.packs.map(p => `<p>${esc(p.title)} · ${esc(p.creator)} · ${esc(p.license)}</p>`).join('')}
 <input id="jsonfile" type="file" accept=".json,application/json" hidden>
 <hr><h3>Abhyas Nest ${esc(CONFIG.version)}</h3><p>Independent practice material, with selected topics only. Session dates use India time. The starter bank contains original practice questions with English solutions.</p>
 ${btn('reset', 'Clear all data', 'Trash2', 'link danger')}`);
}
function pickJSON(type) {
  const input = $('#jsonfile');
  input.value = '';
  input.onchange = async () => {
    try {
      const f = input.files[0];
      if (!f) return;
      check(f.size <= 3800000, 'This file is too large.');
      const value = JSON.parse(await f.text());
      if (type === 'pack') {
        validatePack(value, bank);
        await change(s => s.packs.push(value));
        dialog.close();
        navigate('Dashboard');
        toast('Added ' + plural(value.questions.length, 'question') + '.');
      } else {
        validateState(value, base, drafts);
        upgradeNeet(value, courses.neet);
        validateProgress(value, courses);
        validatePlanner(value, courses);
        modal('Restore this backup?', `<p>This replaces your planner settings, syllabus progress and all three exam histories with the backup, including the ${plural(value.history.length, 'session')} and ${plural(value.packs.length, 'pack')} in your backup.</p>${btn('replace', 'Replace current data', 'Database', 'primary wide')}`);
        $('#modal').restoreData = value;
      }
    } catch (err) {
      $('#error').textContent = err.message;
    }
  };
  input.click();
}
async function act(a, v) {
  if (a.startsWith('plan-')) return plannerAction(a,v);
  if (a.startsWith('map-')) return mapAction(a, v);
  switch (a) {
    case 'nav':
      navigate(v);
      break;
    case 'exam':
      planOffset=0;
      exam = v;
      resetMap();
      try {
        localStorage.setItem('nest-track', exam);
      } catch {}
      navigate(page === 'Results' ? 'History' : page);
      break;
    case 'search':
      $('#search').hidden = !$('#search').hidden;
      $('#search').value = query = '';
      showTopics();
      if (!$('#search').hidden) $('#search').focus();
      break;
    case 'filter':
      filter = v;
      draw();
      break;
    case 'start':
      start(selectSet(bank, exam, state.history, Date.now()), tracks[exam] + ' mixed practice');
      break;
    case 'topic':
      {
        const t = topics()[+v];
        start(selectSet(bank, exam, state.history, Date.now(), 250, t.subject, t.topic), t.topic);
        break;
      }
    case 'custom':
      custom();
      break;
    case 'make':
      {
        const n = +$('#amount').value;
        check(n >= 1 && Number.isInteger(n) && n <= +$('#amount').max, 'Choose a whole number within the available range.');
        const s = $('#subject').value;
        start(selectSet(bank, exam, state.history, Date.now(), n, s), s || 'Custom practice');
        break;
      }
    case 'close':
      dialog.close();
      break;
    case 'answer':
      session.answers[session.index].answer = +v;
      renderQuestion();
      $('.picked').focus({
        preventScroll: true
      });
      break;
    case 'clear':
      session.answers[session.index].answer = null;
      renderQuestion();
      break;
    case 'move':
      capture();
      session.index = +v;
      renderQuestion();
      window.scrollTo(0, 0);
      break;
    case 'quit':
      modal('Leave this session?', `<p>Answers in this unfinished set will be discarded.</p><div class="buttons">${btn('close', 'Keep practising', '', 'primary')}${btn('leave', 'Discard answers', '', 'outline danger')}</div>`);
      break;
    case 'leave':
      session = null;
      dialog.close();
      draw();
      break;
    case 'finish':
      {
        const n = session.answers.filter(a => a.answer === null).length;
        modal('Submit session?', `<p>${session.qs.length - n} answered · ${n} skipped. You can review solutions after submitting.</p><div class="buttons">${btn('submit', 'Submit answers', 'Check', 'primary')}${btn('close', 'Keep working')}</div>`);
        break;
      }
    case 'submit':
      {
        capture();
        const answers = session.answers;
        const items = hasApi ? (await api('grade', {
          exam,
          answers
        })).items : grade(bank, exam, answers, drafts);
        await saveSession(session.name, 'practice', items);
        break;
      }
    case 'retry':
      start(due().filter(r => r.id).slice(0, 250).map(r => findQ(r.id)), 'Mistake review');
      break;
    case 'one':
      start([findQ(v)], 'Single question review');
      break;
    case 'resolve':
      {
        const r = queue()[+v];
        await change(s => s.history.find(h => h.uid === r.uid).items[r.i].done = true);
        draw();
        toast('Marked as revised. The original result is unchanged.');
        break;
      }
    case 'results':
      selected = v;
      navigate('Results');
      break;
    case 'import':
      importForm();
      break;
    case 'template':
      download('mock.csv', CONFIG.sample, 'text/csv');
      break;
    case 'example':
      $('#csvtext').value = CONFIG.sample;
      $('#mockname').value = 'Example mock';
      await analyze();
      break;
    case 'analyze':
      await analyze();
      break;
    case 'accept':
      {
        const name = $('#mockname').value.trim();
        check(name, 'Enter a test name.');
        check(imported, 'Check results first.');
        await saveSession(name, 'mock', imported);
        break;
      }
    case 'settings':
      settings();
      break;
    case 'pack':
    case 'restore':
      pickJSON(a);
      break;
    case 'packex':
      download('teacher-pack.json', JSON.stringify(CONFIG.extra, null, 2));
      break;
    case 'bank':
      download('questions.json', JSON.stringify(CONFIG.starter, null, 2));
      break;
    case 'export':
      download('Abhyas-Nest-backup.json', JSON.stringify(state));
      break;
    case 'delete':
      modal('Delete this session?', `<p>This will remove this result and recalculate the revision queue. You can export a backup first.</p><div class="buttons">${btn('export', 'Export backup', 'Download')}${btn('remove', 'Delete session', 'Trash2', 'outline danger', v)}</div>`);
      break;
    case 'remove':
      await change(s => {
        s.history = s.history.filter(h => h.uid !== v);
        const p = s.planner?.[exam];
        if (p) p.completed = p.completed.filter(t => !t.key.startsWith('review:' + v + ':') && !t.covered?.some(key => key.startsWith('review:' + v + ':')));
      });
      dialog.close();
      navigate('History');
      break;
    case 'reset':
      modal('Clear all data?', `<p>This erases planner settings, syllabus progress, history and imported packs for all three exams. Export a backup first if you need your records.</p><div class="buttons">${btn('export', 'Export backup', 'Download')}${btn('erase', 'Erase all data', 'Trash2', 'outline danger')}</div>`);
      break;
    case 'erase':
    case 'replace':
      await commit(a === 'erase' ? newState() : dialog.restoreData);
      dialog.close();
      navigate('Dashboard');
      toast('Data updated.');
      break;
  }
}
document.addEventListener('click', async e => {
  const b = e.target.closest('button[data-act]');
  if (!b || locked) return;
  if ($('#error')) $('#error').textContent = '';
  locked = true;
  try {
    await act(b.dataset.act, b.dataset.v);
  } catch (err) {
    if (dialog.open) $('#error').textContent = err.message;else toast(err.message);
  } finally {
    locked = false;
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'search') {
    query = e.target.value;
    showTopics();
  }
});
document.addEventListener('change', async e => {
  const el = e.target;
  if(el.id==='biology-target'){
    $('#biology-choice').textContent=biologyChoice(el.value);
    return;
  }
  if(el.id==='biology-chapter'){
    await mapAction('map-node',el.value);
    document.getElementById('biology-chapter')?.focus();
    document.getElementById('biology-title')?.scrollIntoView({block:'center'});
    return;
  }
  if (el.dataset.reason === undefined) return;
  const r = state.history.find(s => s.uid === el.dataset.uid).items[+el.dataset.reason];
  try {
    await change(s => s.history.find(h => h.uid === el.dataset.uid).items[+el.dataset.reason].reason = el.value);
    toast('Reason saved.');
  } catch (err) {
    el.value = r.reason || '';
    toast(err.message);
  }
});
window.addEventListener('beforeunload', e => {
  if (session) {
    e.preventDefault();
    e.returnValue = '';
  }
});
async function init() {
  let saved;
  try {
    if (hasApi) saved = await api('state');else {
      let raw;
      try {
        localStorage.setItem('nest-test', '1');
        localStorage.removeItem('nest-test');
        raw = localStorage.getItem(storeKey);
      } catch {
        storage = false;
        toast('Temporary session. Export before closing.');
      }
      if (raw) saved = JSON.parse(raw);
    }
    if (saved) {
      upgradeNeet(saved.state, courses.neet);
      validateProgress(saved.state, courses);
      validatePlanner(saved.state, courses);
      bank = validateState(saved.state, base, drafts);
      state = saved.state;
      revision = saved.revision;
    }
    try {
      const last = localStorage.getItem('nest-track');
      if (Object.hasOwn(tracks,last)) exam = last;
    } catch {}
    resetMap();
    draw();
  } catch (err) {
    main.innerHTML = `<section class="card gap"><h2>Could not open your saved data</h2><p>${esc(err.message)}</p><p>Reload after checking your local storage or server. No changes were saved.</p></section>`;
  }
}
init();
