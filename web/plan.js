let planOffset = 0;
let reportDays = 30;
let planView;
const planDate = (day,options) => fmt(day*86400000, options);
const planWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function plannerPage() {
  const course = courseNow();
  const now = Date.now();
  const plan = planView = weeklyPlan(state,course,now);
  const p=plan.settings;
  const data=mistakeReport(state,course,now,reportDays);
  const day=plan.dates[planOffset];
  const goal=course.nodes.find(n=>n.id===p.target);
  const focus=goal?.subtopics.find(t=>t.id===p.focus);
  const count=day.tasks.filter(t=>t.done).length;
  const dates=plan.dates.map((d,i)=>`<button class="plan-date" data-act="plan-date" data-v="${i}" aria-pressed="${i===planOffset}" aria-label="${planDate(d.day)} · ${d.minutes} minutes">
    <span>${i===0?'Today':planWeek[(d.day+4)%7]}</span><b>${planDate(d.day,{day:'numeric'})}</b>
    <small>${d.active?d.minutes+'m':'Off'}</small></button>`).join('');
  const first = plan.dates.findIndex(d=>d.active && d.day>day.day);
  const nextDay = first===-1 ? plan.dates.findIndex(d=>d.active) : first;
  const total = plan.dates.reduce((n,d)=>n+d.minutes,0);
  return `<div class="plan-layout"><div>
    <section class="card week-plan">
      <div class="row"><h2>Next 7 days</h2>${btn('plan-config','Edit plan','SlidersHorizontal','outline compact')}</div>
      <p>${p.minutes} min/day · ${total} min planned · IST</p>
      <div class="plan-dates">${dates}</div>
      <div class="plan-goal">${icon('Target',21)}<span>${goal?'Working towards <b>'+esc(goal.name)+'</b>'+(focus?' · '+esc(focus.title)+((state.subtopics?.[exam]||[]).includes(focus.id)?' (checked)':''):''):'<b>Balanced study</b> across all three subjects'}</span></div>
    </section>
    <section class="card day-plan">
      <div class="row"><h2>${planOffset===0?'Today':planDate(day.day,{weekday:'long'})} · ${planDate(day.day,{day:'numeric',month:'short'})}</h2>
        <span class="count">${planOffset===0?count+' / '+day.tasks.length+' done':day.minutes+' min'}</span></div>
      <p>${planOffset===0?'Tick a block after you study. The plan adjusts as you work.':'Preview only. Your results can change this day’s plan.'}</p>
      ${day.tasks.length?day.tasks.map(planCard).join(''):empty('Rest day','Your review queue will carry over to your next study day.','CalendarCheck')+btn('plan-date','View study day','','link wide',nextDay)}
      ${plan.remainingReviews?'<p>'+plural(plan.remainingReviews,'review')+' outside this plan. Open the mistake book for the full queue.</p>':''}
      <details class="explain-plan"><summary>How this plan works</summary><p>Each block is a 15-minute suggestion. Due questions come first, then your chosen topic and its foundations, recent mistakes and syllabus work. The plan uses the last 30 days for weak topics. It gives extra priority to misses across separate sessions.</p><p>Finishing a block records study time for today. Keep the syllabus checklist up to date separately. Quiz retries are graded on submission. Use Mark revised in the mistake book after redoing questions from an imported mock.</p></details>
    </section>
    </div><div id="analysis">${insightsPanel(data,course)}</div></div>`;
}
function planCard(t,i) {
  const tag={retry:'Retry',mock:'Mock review',learn:'Study',reflect:'Correct',mixed:'Practice',done:'Completed'}[t.kind];
  const action = t.kind==='retry'||t.kind==='mixed'
    ? btn('plan-start',t.kind==='mixed'?'Start practice':'Retry '+plural(t.refs.length,'question'),'Play','soft',i)
    : t.kind==='mock'||t.kind==='reflect'
      ? btn('results','View result','BookOpenText','soft',t.uid)
      : btn('map-node','Open topic','BookOpen','soft',t.nodeId);
  const mock=t.kind==='mock'?'<p class="plan-labels">'+esc(t.refs.map(r=>r.label).join(', '))+'</p>':'';
  const toggle=planOffset?'':btn('plan-tick',t.done?'Undo':'Done',t.done?'RotateCcw':'Check','link',i,'aria-label="'+esc((t.done?'Undo ':'Mark done ')+t.topic)+'"');
  return `<article class="plan-task ${t.done?'finished':''}">
    ${stamp(t.subject)}
    <div class="grow"><div class="plan-meta">${t.subject} · ${tag} · 15 min</div><h3>${esc(t.topic)}</h3>
      ${t.done?'':`<p>${esc(t.step)}</p>${mock}<small>${esc(t.why)}</small>`}
      <div class="plan-links">${t.done||planOffset?'':action}${toggle}</div>
    </div>
    </article>`;
}
function insightsPanel(report,course) {
  const s=report.summary;
  const trend=report.accuracyChange;
  const title=`<div class="row"><h2>Mistake analysis</h2>${icon('ChartNoAxesColumn',22)}</div>
   <div class="plan-range">${[7,30].map(n=>btn('plan-window',n+' days','','',n,'aria-pressed="'+(reportDays===n)+'"')).join('')}</div>`;
  if(!s.n) return `<section class="card analysis">${title}${empty('Find your patterns','Complete a set or save a mock result to see repeated mistakes and the topics costing you marks.','ChartSpline')}
    ${btn('start','Try a mixed set','Play','primary wide')+btn('import','Import mock results','Upload','link wide')}</section>`;
  const advice=report.reasons.map(r=>`<div class="cause"><div class="row"><b>${esc(r.name)}</b><span>${r.count+(r.count===1?' miss':' misses')} · ${r.gap} marks</span></div>
    <div class="progress"><i style="width:${100*r.gap/s.gap}%"></i></div><p>${esc(r.tip)}</p></div>`).join('');
  const topics=report.topics.map((t,i)=>{
    const next=course.nodes.find(n=>n.id===t.firstStep);
    return `<details class="loss-topic" ${i===0?'open':''}><summary>${esc(t.topic)} <b>${t.gap} marks</b></summary>
      <p>${t.subject} · ${t.wrong} wrong · ${t.skipped} skipped</p>
      <p>Missed in ${plural(t.missedSessions,'session')}. ${t.medianSeconds===null?'No times recorded for misses.':'Median time per timed miss was '+time(t.medianSeconds)+'.'}</p>
      <p>${t.reasons.map(r=>esc(r.name)+' × '+r.count).join(' · ')}</p>
      ${next?btn('map-node','Learn first · '+next.name,'Network','link',next.id):t.nodeId?btn('map-node','View study topic','Network','link',t.nodeId):''}
      ${btn('results','Open latest miss','History','link',t.lastMiss.uid)}
    </details>`;
  }).join('');
  return `<section class="card analysis">${title}
    <div class="plan-metrics"><div><b>${percent(s.accuracy)}</b><small>Accuracy</small></div><div><b>${s.gap}</b><small>Marks missed</small></div><div><b>${report.repeated}</b><small>Repeat topics</small></div></div>
    <p>${s.correct} correct · ${s.wrong} wrong · ${s.skipped} skipped</p>
    <p>${trend===null?'A comparison needs attempts in both periods.':(trend>0?'+':'')+trend+' percentage points vs the previous '+reportDays+' days.'}</p>
    ${s.gap?`<h3>Why marks were missed</h3>${advice} <h3>Review by topic</h3>${topics}`:'<p>Every recorded answer was correct in this period.</p>'}
    <details class="explain-plan"><summary>Scoring and subject breakdown</summary><p>Each wrong answer costs 5 marks against a perfect score. A skip costs 4. Accuracy excludes skips. Repeat topics have misses in two or more sessions. Untagged misses stay unlabelled.</p>
    ${report.bySubject.map(x=>`<p>${x.subject} · ${x.n?percent(x.accuracy)+' accuracy · '+x.gap+' marks missed':'No attempts'}</p>`).join('')}</details>
    ${btn('plan-export','Export analysis & plan','Download','link wide')}
  </section>`;
}
function planSettings() {
  const p=planView.settings;
  const options=Array.from({length:12},(_,i)=>15*(i+1)).map(t=>`<option value="${t}" ${p.minutes===t?'selected':''}>${t} minutes</option>`).join('');
  const topics=courseNow().subjects.map(subject=>`<optgroup label="${subject}">${courseNow().nodes.filter(n=>n.subject===subject).map(n=>`<option value="${n.id}" ${n.id===p.target?'selected':''}>${esc(n.name)}</option>`).join('')}</optgroup>`).join('');
  modal('Edit study plan',`<p>Choose a realistic routine for ${tracks[exam]}. Settings are saved separately for each exam.</p>
    <label>Daily study time<select id="plan-minutes">${options}</select></label>
    <fieldset class="study-days"><legend>Study days</legend>${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" name="study-days" value="${d}" ${p.weekdays.includes(d)?'checked':''}><span>${planWeek[d]}</span></label>`).join('')}</fieldset>
    <label>Target topic<select id="plan-target"><option value="">Balanced study</option>${topics}</select></label>
    <label id="focus-label">Subtopic<select id="plan-focus"></select></label>
    <p>The plan includes earlier topics that lead to your target. Reviews due today still come first.</p>
    ${btn('plan-save','Save plan','Check','primary wide')}`);
  const chooseFocus=()=>{
    const node=courseNow().nodes.find(n=>n.id===$('#plan-target').value);
    const list=node?.subtopics || [];
    $('#focus-label').hidden=!list.length;
    $('#plan-focus').innerHTML='<option value="">Next checklist item</option>'+list.map(t=>
      '<option value="'+t.id+'" '+(t.id===p.focus?'selected':'')+'>'+esc(t.title)+((state.subtopics?.[exam]||[]).includes(t.id)?' (checked)':'')+'</option>').join('');
  };
  $('#plan-target').onchange=chooseFocus;
  chooseFocus();
}
function finishBlock(profile,id,day,t) {
  const settings=(profile.planner ||= {})[id] ||= planDefaults();
  if(settings.day!==day) { settings.day=day; settings.completed=[]; }
  if (settings.completed.some(x=>x.key===t.key) || settings.completed.length>=12) return;
  settings.completed.push({key:t.key, topic:t.topic, subject:t.subject, covered:(t.refs||[]).map(r=>'review:'+r.uid+':'+r.i)});
}
async function plannerAction(a,v) {
  if (a==='plan-report') {
    navigate('Planner');
    $('#analysis').scrollIntoView({block:'start'});
    return;
  }
  if (a==='plan-config') return planSettings();
  if (a==='plan-date') {planOffset=+v;draw();return;}
  if (a==='plan-window') {
    reportDays=+v;
    $('#analysis').innerHTML=insightsPanel(mistakeReport(state,courseNow(),Date.now(),reportDays),courseNow());
    return;
  }
  const now=Date.now();
  if (dayOf(now)!==planView.today) {dialog.close();planOffset=0;draw();toast('A new day has started. Your plan is up to date.');return;}
  if (a==='plan-save') {
    const p={...planView.settings,minutes:Number($('#plan-minutes').value),target:$('#plan-target').value,focus:$('#plan-focus').value,
      weekdays:[...dialog.querySelectorAll('input[name="study-days"]:checked')].map(el=>+el.value)};
    check(p.weekdays.length, 'Select at least one study day.');
    if(p.day===planView.today && p.completed.length) {
      check(p.minutes>=15*p.completed.length,'Choose at least the time already completed today or undo the extra blocks first.');
      check(p.weekdays.includes((p.day+4)%7),'Today already has completed blocks. Keep today selected or undo them first.');
    }
    await change(s=>{(s.planner ||= {})[exam]=p;});
    dialog.close();
    planOffset=0;
    draw();
    return;
  }
  if (a==='plan-export') return download('study-plan-'+exam+'.json',JSON.stringify({plan:planView,report:mistakeReport(state,courseNow(),now,reportDays)},null,2));
  const t=planView.dates[0].tasks[+v];
  check(!planOffset && t,'Select today’s plan.');
  if (a==='plan-start') {
    const qs=t.kind==='retry'?t.refs.map(r=>findQ(r.id)):selectSet(bank,exam,state.history,now,5,t.subject);
    start(qs,t.topic+' · Plan');
    session.block=t; session.planDay=planView.today;
  } else if (a==='plan-tick') {
    await change(s=>{
      if(t.done) {
        const p=s.planner[exam];
        p.completed=p.completed.filter(x=>x.key!==t.key);
      } else finishBlock(s,exam,planView.today,t);
    });
    draw();
    toast(t.done?'Block reopened.':'Study block complete. Your grades and checklists are unchanged.');
  }
}
