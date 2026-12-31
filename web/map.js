// Data and actions are shared by the standalone file and the local API client.
const courses = attachSubtopics(buildCourses(CONFIG.syllabus),CONFIG.subtopics,CONFIG.neet);
const physics = makePhysicsBank(courses);
const chemistry = makeChemistryBank(courses);
const maths = makeMathsBank(courses);
const biology = makeBiologyBank(courses);
const drafts = combineDrafts(physics,chemistry,maths,biology);
const practiceBanks={Physics:physics,Chemistry:chemistry,Mathematics:maths,Biology:biology};
const directories=new Map();
function examDirectory(){
  if(!directories.has(exam))directories.set(exam,practiceDirectory(courses[exam],practiceBanks));
  return directories.get(exam);
}
const practiceId=(n,sub)=>n.subject==='Physics'?physicsTargetId(n.id,sub):sub||n.id;
let mapFocus = 'current',
  mapSearch = '',
  mapMode = 'All';
const courseNow = () => courses[exam];
const focusNode = () => topicNode(courseNow(), mapFocus);
const progressOf = n => topicStatus(state, courseNow(), n);
const mapIcons = {
  current: 'Zap',
  magnet: 'Magnet',
  induction: 'Repeat2',
  electriclab: 'Gauge',
  potential: 'Activity',
  cap: 'Layers',
  devices: 'Binary',
  field: 'Orbit',
  motion: 'TrendingUp',
  work: 'Gauge',
  spin: 'RotateCcw',
  wave: 'Waves',
  measure: 'Scale',
  heat: 'Snowflake',
  gravity: 'Orbit',
  heart: 'Activity',
  neuron: 'BrainCircuit',
  cells: 'Microscope',
  plants: 'Sprout',
  photo: 'Leaf',
  matrix: 'Calculator',
  space: 'Box',
  conics: 'ChartSpline',
  probability: 'Shuffle'
};
function nodeIcon(n, size = 19) {
  const type = mapIcons[n.id];
  return icon(CONFIG.icons[type] ? type : subIcon[n.subject], size);
}
function resetMap() {
  mapSearch = '';
  mapMode = 'All';
  mapFocus = 'current';
  try {
    const stored = localStorage.getItem('nest-topic-' + exam);
    if (courseNow().nodes.some(n => n.id === stored)) mapFocus = stored;
  } catch {}
}
function rememberNode() {
  try {
    localStorage.setItem('nest-topic-' + exam, mapFocus);
  } catch {}
}
function mapLink(top) {
  const n = courseNow().nodes.find(x => x.subject === top.subject && [x.name, x.practice, x.unitName].some(s => s.toLowerCase() === top.topic.toLowerCase()));
  return n ? btn('map-node', 'View prerequisites', 'Network', 'link wide', n.id) : '';
}
function progressRing(done, total, size = 33) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">
   <circle cx="20" cy="20" r="16" stroke="#e4eaf5" stroke-width="4" fill="none"/>
   <circle cx="20" cy="20" r="16" stroke="#10a991" stroke-width="4" pathLength="100" stroke-dasharray="${done * 100 / total} 100" transform="rotate(-90 20 20)" stroke-linecap="round" fill="none"/></svg>`;
}
function mapCheck(n) {
  const p = progressOf(n);
  return p.complete ? `<i class="node-done">${icon('Check', 13)}</i>` : p.done ? progressRing(p.done, p.total, 19) : '<i class="not-yet"></i>';
}
function renderMap() {
  const course = courseNow(),
    n = focusNode();
  const p = syllabusStats(state, course);
  const source = course.provisional ? course.targetYear + ' prep · ' + course.sourceYear + ' reference' : course.sourceYear + ' syllabus' + (course.exam === 'jee' ? ' · Paper 1' : '');
  const group = course.exam === 'advanced' ? 'Section' : 'Unit';
  main.innerHTML = `<section class="map-shell">
    <div class="row top map-top">
      <div><h1>Syllabus map</h1><button class="source-link ${course.provisional ? 'provisional' : ''}" data-act="map-source">${icon('BookOpenText', 16)} ${source} ${icon('CircleHelp', 15)}</button></div>
      <div class="switch" role="group" aria-label="Exam">${Object.entries(tracks).map(([k, n]) => btn('exam', n, '', exam === k ? 'on' : '', k, 'aria-pressed="' + (exam === k) + '"')).join('')}</div>
    </div>
    <div class="map-band"><div class="map-subjects" role="group" aria-label="Subject">
       ${course.subjects.map(s => btn('map-subject', s, subIcon[s], n.subject === s ? 'sub-selected' : '', s, 'aria-pressed="' + (n.subject === s) + '"')).join('')}
    </div>
    <div class="course-count" aria-live="polite">${progressRing(p.complete, p.topics)}<div><b>${p.complete} of ${p.topics} topics</b><small>${tracks[exam]} progress</small></div></div></div>
    <div class="small-progress"><small>${p.complete} of ${p.topics} topics done</small><div><i style="width:${p.complete * 100 / p.topics}%"></i></div></div>
    <div class="map-grid">
      <div class="card directory">
        <div class="row directory-title"><h2>${n.subject}</h2><span class="unit-count">${course.units.filter(u => u.subject === n.subject).length} ${group.toLowerCase()}s</span></div>
        <div class="search-wrap">${icon('Search', 17)}<input type="search" id="map-search" aria-label="Search across all subjects" placeholder="Search all subjects" value="${esc(mapSearch)}" autocomplete="off"></div>
        ${btn('map-scope','Check syllabus coverage','BookOpen','link scope-btn')}
        <div class="map-filters" role="group" aria-label="Topic progress">${['All', 'Ready', 'Started', 'Done'].map(f => btn('map-filter', f, '', f === mapMode ? 'chosen' : '', f, 'aria-pressed="' + (f === mapMode) + '"')).join('')}</div>
        <div id="topic-list"></div>
      </div>
      <div class="card map-detail" id="map-detail"></div>
    </div></section>`;
  $('#map-search').oninput = e => {
    mapSearch = e.target.value;
    fillDirectory(false);
  };
  fillDirectory(true);
  fillDetail();
}
function fillDirectory(scroll) {
  const course = courseNow(),
    active = focusNode(),
    mount = $('#topic-list');
  const isSearch = !!mapSearch.trim();
  $('.directory-title h2').textContent = isSearch ? 'Search results' : active.subject;
  const ready = new Set(syllabusStats(state, course).ready);
  const list = matchingNodes(course, mapSearch).filter(n => {
    if (!isSearch && n.subject !== active.subject) return false;
    const p = progressOf(n);
    return mapMode === 'All' || mapMode === 'Done' && p.complete || mapMode === 'Ready' && ready.has(n.id) || mapMode === 'Started' && p.done && !p.complete;
  });
  const number = course.units.filter(u => u.subject === active.subject).length;
  $('.directory-title .unit-count').textContent = isSearch ? list.length + (list.length === 1 ? ' match' : ' matches') : number + (course.exam === 'advanced' ? ' sections' : ' units');
  let prev = '';
  const group = course.exam === 'advanced' ? 'Section' : 'Unit';
  mount.innerHTML = (mapMode === 'Ready' ? '<p class="ready-note">Unfinished topics with all direct prerequisites checked.</p>' : '') + (list.map(n => {
    const key = n.subject + n.unit;
    const label = prev !== key ? `<div class="unit-title">${isSearch ? n.subject + ' · ' : ''}${group} ${n.unit}${n.unitName.toLowerCase() !== n.name.toLowerCase() ? ' · ' + esc(n.unitName) : ''}</div>` : '';
    prev = key;
    const progress = progressOf(n);
    return label + `<button data-act="map-node" data-v="${n.id}" class="directory-node ${n.id === active.id ? 'highlight' : ''}" aria-current="${n.id === active.id ? 'true' : 'false'}" title="${progress.done} of ${progress.total} checked">${mapCheck(n)}<span>${esc(n.name)}</span></button>`;
  }).join('') || `<div class="no-map"><p>No matching topics.</p>${btn('map-clear', 'Show all topics', '', 'link')}</div>`);
  const highlight = mount.querySelector('.highlight');
  if (scroll && highlight) mount.scrollTop = highlight.offsetTop - mount.clientHeight * .38;
  if (!scroll) mount.scrollTop = 0;
}
function mapGraph(n) {
  const c = courseNow();
  function side(ids, left) {
    if (!ids.length) return `<div class="end-node">${icon(left ? 'Sprout' : 'Flag', 21)}<span>${left ? 'Start here' : 'End of this branch'}</span></div>`;
    return ids.map(id => {
      const item = topicNode(c, id);
      return `<button class="neighbour" data-act="map-node" data-v="${id}" title="Explore ${esc(item.name)}">${nodeIcon(item)}<span>${esc(item.name)}</span>${progressOf(item).complete ? icon('CircleCheck', 15) : ''}</button>`;
    }).join('');
  }
  return `<div class="graph-panel">
     <div class="graph-titles"><b>Learn first</b><b>Selected topic</b><b>Learn next</b></div>
     <div class="graph-space">
       <svg id="paths" aria-hidden="true"></svg>
       <div class="edge-column before">${side(n.requires, true)}</div>
       <div class="node-hub"><div class="hub-icon">${nodeIcon(n, 25)}</div><strong>${esc(n.name)}</strong></div>
       <div class="edge-column after">${side(n.unlocks, false)}</div>
     </div>
    </div>`;
}
function redrawEdges() {
  const svg = $('#paths');
  if (!svg) return;
  const origin = svg.getBoundingClientRect(),
    center = $('.node-hub').getBoundingClientRect();
  const paths = [];
  for (const left of [true, false]) {
    for (const el of document.querySelectorAll((left ? '.before' : '.after') + ' .neighbour')) {
      const box = el.getBoundingClientRect();
      const x = (left ? box.right : center.right) - origin.left,
        y = (left ? box.top + box.height / 2 : center.top + center.height / 2) - origin.top;
      const end = (left ? center.left : box.left) - origin.left,
        ey = (left ? center.top + center.height / 2 : box.top + box.height / 2) - origin.top;
      const mid = (x + end) / 2;
      const color = left ? '#79a2ec' : '#6bbfad';
      paths.push(`<g fill="${color}"><path d="M${x} ${y} C${mid} ${y} ${mid} ${ey} ${end} ${ey}" fill="none" stroke="${color}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="3.1"/><circle cx="${end}" cy="${ey}" r="3.1"/></g>`);
    }
  }
  svg.innerHTML = paths.join('');
}
const graphResize = typeof ResizeObserver === 'function' ? new ResizeObserver(redrawEdges) : null;
window.addEventListener('resize', redrawEdges);
function fillDetail() {
  const n = focusNode(),
    c = courseNow(),
    p = progressOf(n);
  const number = c.exam === 'advanced' ? 'Section' : 'Unit';
  const index = topics().findIndex(t => t.subject === n.subject && t.topic.toLowerCase() === n.practice.toLowerCase());
  const count = pool().filter(q => q.subject === n.subject && q.topic.toLowerCase() === n.practice.toLowerCase()).length;
  const path = studyPath(c, n.id);
  const open = path.filter(x => x.id !== n.id && !progressOf(x).complete).length;
  const related = n.practice.toLowerCase() !== n.name.toLowerCase();
  $('#map-detail').innerHTML = `
   <div class="map-inner">
    <div class="row map-title">
      <div><div class="unit-label">${n.subject} <span> / </span> ${number} ${n.unit}${n.unitName === n.name ? '' : ' · ' + esc(n.unitName)}</div><h2>${esc(n.name)}</h2></div>
      ${index >= 0 ? btn('topic', related ? 'Related practice (' + count + ')' : 'Practice (' + count + ')', 'Play', 'primary', index) : practiceBanks[n.subject]?'':'<span class="no-quiz">No practice set yet</span>'}
    </div>
    ${mapGraph(n)}
    <div class="row graph-info"><span>${icon('Network', 17)} ${open ? plural(open, 'earlier topic') + ' left in this path' : p.complete ? 'All steps checked' : 'Ready to study'}</span>${btn('map-path', 'View study path', 'ListChecks', 'link')}</div>
   </div>
   ${practiceBanks[n.subject]?subjectPanel(n):''}
   <div class="map-inner checklist">
     <div class="row"><div class="check-count"><h3>Study checklist</h3><span class="count">${p.done} / ${p.total}</span></div>${btn('map-toggle', p.complete ? 'Clear checks' : 'Mark all done', p.complete ? 'RotateCcw' : 'CheckCheck', 'link', 'all')}</div>
     <div class="checklist-items">${n.skills.map((item, i) => `<button class="skill ${p.selected.includes(item) ? 'checked' : ''}" data-act="map-toggle" role="checkbox" aria-checked="${p.selected.includes(item)}" data-v="${i}"><i>${p.selected.includes(item) ? icon('Check', 14) : ''}</i><span>${esc(item)}</span></button>`).join('')}</div>
     ${index >= 0 && related ? `<p class="map-fine">Related practice covers the broader topic of ${esc(n.practice)}.</p>` : ''}
   </div>
   ${subtopicPanel(n,c)}`;
  graphResize?.disconnect();
  graphResize?.observe($('.graph-space'));
  redrawEdges();
}
function studyDialog() {
  const path = studyPath(courseNow(), mapFocus);
  const first = path.find(n => !progressOf(n).complete);
  modal('Study path', `<p>A suggested order for ${esc(focusNode().name)}. Each prerequisite appears once. You can study the topics in any order.</p>
    <div class="study-steps">${path.map((n, i) => `<button data-act="map-node" data-v="${n.id}" class="step ${n === first ? 'first-open' : ''}"><i>${progressOf(n).complete ? icon('Check', 18) : i + 1}</i><span>${esc(n.name)}</span><small>${progressOf(n).complete ? 'Done' : first === n ? 'Up next' : ''}</small></button>`).join('')}</div>
    ${first ? btn('map-node', 'Open next topic', 'BookOpen', 'primary wide', first.id) : btn('close', 'All steps complete', 'Check', 'soft wide')}`);
}
function sourceDialog() {
  const c = courseNow(),
    stats = syllabusStats(state, c);
  modal('Syllabus sources', `<p><b>${tracks[exam]} · ${c.sourceYear}</b></p>
 <p>${c.provisional ? 'For 2027 preparation, this provisional map uses the official 2026 syllabus. A 2027 replacement was not verified at the last check.' : 'This map covers the 2027 JEE Main Paper 1 syllabus for B.E. and B.Tech.'}</p>
 <p>${c.source} · Checked ${c.checked}</p>
 <a class="source-url" href="${c.url}" target="_blank" rel="noopener noreferrer">Open the official syllabus</a>
 <hr><h3>${c.units.length} sections · ${c.nodes.length} topics</h3><p>${stats.checked} of ${stats.skills} study goals checked. Prerequisites and learning goals are our study suggestions. The source document defines the exam scope.</p>
 <p>Progress is self-reported and separate for each exam. Practice covers selected concepts and uses a fixed scoring model.</p>${btn('map-download', 'Export syllabus JSON', 'Download', 'outline wide')}`);
}
async function mapAction(action, v) {
  const c = courseNow();
  if(action==='map-set'){
    const entry=examDirectory().byQuestion.get(v);
    check(entry,'Choose a practice set for this exam.');
    await mapAction('map-node',entry.nodeId);
    const picker=$('#'+entry.subject.toLowerCase()+'-target');
    picker.value=entry.target.id;
    check(picker.value===entry.target.id,'This set is unavailable.');
    if(entry.subject==='Biology')$('#biology-choice').textContent=biologyChoice(picker.value);
    picker.focus({preventScroll:true});
    picker.closest('section').scrollIntoView({block:'center'});
    return;
  }
  if (action === 'map-physics' || action === 'map-chemistry' || action === 'map-mathematics' || action === 'map-biology') {
    const {subject}=focusNode();
    const target=practiceBanks[subject]?.index.get($('#'+subject.toLowerCase()+'-target').value);
    check(target?.paths[exam]?.nodeId===mapFocus, 'Choose a topic in '+subject+'.');
    const rows=target.questions.filter(q=>v==='All' || q.difficulty===v);
    check(rows.length,'Choose a difficulty.');
    start(rows,(target.branch||subject)+' practice · '+target.paths[exam].title+' · '+v);
    return;
  }
  if (action === 'map-scope') return openScope();
  if (action === 'map-subcheck') {
    await change(s=>toggleSubtopic(s,c,v));
    fillDetail();
    document.querySelector('[data-act="map-subcheck"][data-v="'+v+'"]')?.focus({preventScroll:true});
    return;
  }
  if (action === 'map-open-sub' || action === 'map-focus') {
    const row=(c.syllabusTopics || c.scope).find(t=>t.id===v && t.status==='direct');
    check(row,'No direct match for this exam.');
    if (action==='map-open-sub') {
      await mapAction('map-node',row.nodeId);
      const target=document.querySelector('[data-act="map-subcheck"][data-v="'+v+'"]');
      const picker=$('#'+focusNode().subject.toLowerCase()+'-target');
      if (picker) {
        picker.value=practiceId(focusNode(),v);
        if(picker.id==='biology-target')$('#biology-choice').textContent=biologyChoice(picker.value);
      }
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:'center'});
      return;
    }
    if (state.planner?.[exam]?.focus!==v) {
      await change(s=>{
        const plan=(s.planner ||= {})[exam] ||= planDefaults();
        plan.target=row.nodeId;
        plan.focus=v;
      });
    }
    navigate('Planner');
    return;
  }
  if (action === 'map-path') return studyDialog();
  if (action === 'map-source') return sourceDialog();
  if (action === 'map-download') return download('abhyas-' + exam + '-' + c.sourceYear + '.json', JSON.stringify(c, null, 2));
  if (action === 'map-toggle') {
    const pos = $('#topic-list').scrollTop;
    await change(s => updateProgress(s, c, mapFocus, v === 'all' ? v : Number(v)));
    renderMap();
    $('#topic-list').scrollTop = pos;
    document.querySelector('[data-act="map-toggle"][data-v="' + v + '"]')?.focus({
      preventScroll: true
    });
    return;
  }
  if (action === 'map-filter') {
    mapMode = v;
    const field = $('#map-search');
    renderMap();
    if (!field.value) $('#topic-list').scrollTop = 0;
    return;
  }
  if (action === 'map-clear') {
    mapSearch = '';
    mapMode = 'All';
    renderMap();
    return;
  }
  const fromMap = page === 'Syllabus';
  const within = fromMap && document.activeElement?.classList?.contains('directory-node');
  const offset = within ? $('#topic-list').scrollTop : 0;
  if (action === 'map-subject') {
    const list = c.nodes.filter(n => n.subject === v);
    const popular = {
      Physics: 'current',
      Chemistry: 'bond',
      Mathematics: 'diff',
      Biology: 'genetics'
    };
    mapFocus = list.find(n => n.id === popular[v])?.id || list[0].id;
  } else if (action === 'map-node') mapFocus = topicNode(c, v).id;else return;
  if (!within) {
    mapSearch = '';
    mapMode = 'All';
  }
  rememberNode();
  dialog.close();
  if (!fromMap) navigate('Syllabus');else renderMap();
  if (within) $('#topic-list').scrollTop = offset;
  if (window.innerWidth <= 800 || !fromMap) $('#map-detail').scrollIntoView({
    block: 'start'
  });else if (within) $('#topic-list .highlight')?.focus({
    preventScroll: true
  });
}

function biologyChoice(id){
  const {paths,branch,lectures,scope}=biology.index.get(id);
  const from=lectures.length?' · '+branch+' lecture'+(lectures.length>1?'s ':' ')+lectures.join(', '):'';
  const extra=scope==='Planner extra'?' · Outside the syllabus checklist':'';
  return paths.neet.title+from+extra;
}

// Extra practice detail is kept separate from the original checklist and scores.
function subjectPanel(n) {
  const kind=n.subject.toLowerCase();
  const mix={Chemistry:chemistryMix,Physics:physicsMix,Mathematics:mathsMix,Biology:biologyMix}[n.subject];
  const labels=[{id:n.id,title:'Whole topic · '+n.name},
    ...n.subtopics.map(t=>({id:practiceId(n,t.id),title:n.subject==='Mathematics'?mathsTitle(n,t):t.title}))];
  const bio=n.subject==='Biology';
  if(bio)for(const [id,extra] of Object.entries(biologyExtras)){
    if(extra.nodeId===n.id)labels.push({id,title:'Planner extra · '+extra.title});
  }
  const focus=state.planner?.[exam]?.focus;
  const selected=practiceId(n,focus);
  const attempted=new Set(hist().flatMap(s=>s.items.filter(r=>r.id && r.status!=='skipped').map(r=>r.id)));
  const tried=id=>practiceBanks[n.subject].index.get(id).questions.filter(q=>attempted.has(q.id)).length;
  return `<section class="map-inner physics-drafts" aria-labelledby="${kind}-title">
    <h3 id="${kind}-title">${n.subject} practice${bio?' · '+biology.index.get(n.id).branch:''}</h3>
    <p class="practice-review"><strong>AI Reviewed · Teacher Review Pending</strong></p>
    <p>Choose all 10 questions or one level. These questions are AI-generated and the difficulty levels are estimates.</p>
    ${bio?`<label>Biology chapter<select id="biology-chapter">
      ${['Botany','Zoology'].map(branch=>`<optgroup label="${branch}">${courses.neet.nodes.filter(c=>c.subject==='Biology'&&biology.index.get(c.id).branch===branch).map(c=>`<option value="${c.id}" ${n.id===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</optgroup>`).join('')}
    </select></label>`:''}
    <label>Topic or subtopic<select id="${kind}-target">
      ${labels.map(t=>`<option value="${t.id}" ${t.id===selected?'selected':''}>${esc(t.title)} · ${tried(t.id)}/10 tried</option>`).join('')}
    </select></label>
    ${bio?`<p id="biology-choice" aria-live="polite">${esc(biologyChoice(labels.some(t=>t.id===selected)?selected:n.id))}</p>`:''}
    <div class="physics-levels">${Object.entries({All:10,...mix}).map(([level,count])=>
      btn('map-'+kind,level+' ('+count+')','',level==='All'?'primary':'outline',level)).join('')}</div>
  </section>`;
}

function subtopicPanel(n,c) {
  if (!n.subtopics.length) return '';
  const done=state.subtopics?.[exam] || [];
  const count=n.subtopics.filter(t=>done.includes(t.id)).length;
  const pages=[...new Set(n.subtopics.map(t=>t.pages))];
  const note=n.subtopics.find(t=>t.note)?.note;
  return `<section class="map-inner sub-panel" id="sub-panel">
    <div class="row"><h3>${c.syllabusTopics?'NEET syllabus':'Matched subtopics'}</h3><span class="count">${count} / ${n.subtopics.length}</span></div>
    <p>Separate self-checks for this topic. ${c.sourceYear} PDF · ${pages.map(p=>
      `<a class="source-url" href="${c.pdf}#page=${parseInt(p)}" target="_blank" rel="noopener noreferrer">p. ${p}</a>`).join(' · ')}</p>
    ${note?`<p>${esc(note)} ${n.id==='organ'?`<a class="source-url" href="${c.faq}" target="_blank" rel="noopener noreferrer">NTA FAQ</a>`:''}</p>`:''}
    ${n.subtopics.map(t=>{
      const tick=done.includes(t.id);
      const chosen=state.planner?.[exam]?.focus===t.id;
      return `<div class="sub-row"><button class="skill ${tick?'checked':''}" data-act="map-subcheck" role="checkbox" aria-checked="${tick}" data-v="${t.id}"><i>${tick?icon('Check',14):''}</i><span>${esc(n.subject==='Mathematics'?mathsTitle(n,t):t.title)}</span></button>
        ${chosen?btn('map-focus','View plan','','link',t.id):tick?'':btn('map-focus','Set target','','link',t.id,'aria-label="Set target for '+esc(t.title)+'"')}</div>`;
    }).join('')}
  </section>`;
}
function openScope() {
  const c=courseNow();
  const syllabus=c.syllabusTopics;
  const counts=new Map();
  for (const t of c.scope) counts.set(t.status,(counts.get(t.status)||0)+1);
  const descriptions={
    direct:'The selected reference names this concept or a clear equivalent. Check its limits in the PDF.',
    partial:'Only part of each entry matches. Read the limits before studying.',
    related:'These examples or methods support a unit but are not independently specified.',
    unlisted:'No clear match was found in this subject. This does not establish an explicit exclusion.',
    excluded:'The reference specifically excludes this material.',
    review:'The source label is unclear. These entries need review.'
  };
  modal('Check syllabus coverage',`<p>${tracks[exam]} · ${c.sourceYear}${c.provisional?' reference (provisional for 2027)':''} · Checked ${c.checked}</p>
    ${syllabus?`<p>${syllabus.length} study entries grouped by Abhyas Nest across ${c.units.length} NMC units. Follow each page link for the exact wording.</p>
      ${state.neetArchive?'<p>Some earlier checks or targets are archived in your backup. Choose a new focus for those topics.</p>':''}`:''}
    <div class="scope-fields">
    ${syllabus?`<select id="scope-view" aria-label="Choose syllabus or comparison">
      <option value="">All NEET subjects (${syllabus.length})</option>
      ${c.subjects.map(s=>`<option value="${s}">${s} (${syllabus.filter(t=>t.subject===s).length})</option>`).join('')}
      <option value="compare">Study list comparison (${c.scope.length})</option></select>`:''}
    <input type="search" id="scope-text" aria-label="Search entries" placeholder="Find a chapter or subtopic">
    <select id="scope-status" aria-label="Filter by match"><option value="">All entries (${c.scope.length})</option>
      ${Object.keys(descriptions).filter(k=>counts.has(k)).map(k=>`<option value="${k}">${scopeLabels[k]} (${counts.get(k)})</option>`).join('')}</select>
    </div><p id="scope-note"></p><div id="scope-list" tabindex="0" aria-label="Matching entries"></div>
    <a class="source-url" href="${c.pdf}" target="_blank" rel="noopener noreferrer">Official PDF · ${c.sourceYear}</a>`);
  function refresh() {
    const view=$('#scope-view')?.value;
    const primary=syllabus && view!=='compare';
    $('#scope-status').hidden=!!primary;
    const status=primary?'':$('#scope-status').value;
    const words=$('#scope-text').value.toLowerCase().replace(/[’']/g,'').trim().split(/\s+/);
    const hits=(primary?syllabus:c.scope).filter(t=>(!primary || !view || view===t.subject) && (!status || t.status===status) && words.every(w=>
      [t.area,t.chapter,t.title,t.alias,t.section,'unit '+t.unit].join(' ').toLowerCase().replace(/[’']/g,'').includes(w)));
    $('#scope-note').textContent=hits.length+(hits.length===1?' result. ':' results. ')+(primary?'Select a study entry to check it or set a target.':
      descriptions[status] || 'Only direct matches from the study lists can be set as targets.');
    const list=$('#scope-list');
    list.innerHTML=hits.map(t=>`<article>
      <small>${esc(t.area)} · ${primary?'Unit '+t.unit+' · ':''}${esc(t.chapter)}</small>
      <b>${esc(t.title)}</b>
      ${primary?'':`<span class="scope-label ${t.status}">${scopeLabels[t.status]}</span>`}
      ${t.note?'<p>'+esc(t.note)+'</p>':''}
      ${t.pages?`<a class="source-url" href="${c.pdf}#page=${parseInt(t.pages)}" target="_blank" rel="noopener noreferrer">${esc(t.section)} · p. ${t.pages}</a>`:''}
      ${t.status==='direct'?btn('map-open-sub','Open subtopic','BookOpen','link',t.id):''}</article>`).join('') || '<p>No matches. Try a shorter phrase or change the filter.</p>';
    list.scrollTop=0;
  }
  if (syllabus) $('#scope-view').onchange=refresh;
  $('#scope-status').onchange=refresh;
  $('#scope-text').oninput=refresh;
  refresh();
}
