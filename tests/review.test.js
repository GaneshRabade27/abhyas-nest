import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {audit,solveOne,auditCsv} from '../tools/verify-practice.js';
import {referenceSteps} from '../tools/review-formulas.js';
import {build,physics,chemistry,drafts,starter} from '../tools/build.js';
import {asAttempted,previousEditions} from '../core/previous-editions.js';
import {grade,newState,validateState} from '../core/index.js';

test('the student app shows review status only when choosing subject practice',()=>{
  for(const withApi of [false,true]){
    const html=build(withApi);
    const notice='AI Reviewed · Teacher Review Pending';
    assert.equal(html.match(/AI reviewed/gi)?.length,1);
    assert.equal(html.match(/teacher review/gi)?.length,1);
    const start=html.indexOf('<section class="map-inner physics-drafts"');
    const end=html.indexOf('</section>',start);
    assert.ok(start>=0 && end>start && html.slice(start,end).includes(notice));
  }
});

const all=[...physics.questions,...chemistry.questions];
const rows=audit();
const count=fn=>rows.filter(fn).length;
test('AI review covers all sets, reported calculations and canonical keys',()=>{
  assert.equal(count(r=>r.mode==='Numerical re-solve'),3429);
  assert.equal(count(r=>r.mode==='Applied case'),75);
  assert.equal(count(r=>r.mode==='Circuit analysis'),10);
  assert.equal(count(r=>r.mode==='Concept and option review'),2636);
  assert.equal(rows.reduce((n,r)=>n+r.calculations,0),10783);
  assert.equal(count(r=>r.old),583);
  assert.equal(count(r=>r.change==='Answer text or value'),49);
  assert.equal(count(r=>r.change==='Other options'),32);
  assert.equal(count(r=>r.change==='Question or explanation'),502);
  assert.equal(count(r=>r.q.subject==='Physics'&&r.old),250);
  assert.equal(count(r=>r.q.subject==='Chemistry'&&r.old),333);
  assert.equal(auditCsv(rows).trimEnd().split('\r\n').length,6151);
});
test('re-review changed content before renewing the beta 3 snapshot',()=>{
  // Collision-resistant content identifier, not an assertion of academic accuracy.
  const digest=createHash('sha256').update(JSON.stringify(all)).digest('hex');
  assert.equal(digest,'52c7db762a93f40cf564c3b4115caf13fe47e33cb4f4257ef171734d946f843c');
  const previous=all.map(q=>{
    const {aiReviewStatus,...original}=asAttempted(q,{});
    return original;
  });
  const baseline=createHash('sha256').update(JSON.stringify(previous)).digest('hex');
  assert.equal(baseline,'597372d6c0d8c49e9d4d3cff6bd4d388004572228dc4851fda4edc5b6b64a2cf');
});
test('reject a wrong key, two matching choices or a wrong intermediate calculation',()=>{
  for(const mode of new Set(rows.map(r=>r.mode))){
    const {q,k}=rows.find(r=>r.mode===mode);
    const check=changed=>solveOne({...q,...changed},Number(q.id.slice(-2)),k,q.subject,referenceSteps[k]);
    const wrong=(q.key+1)%4;
    assert.throws(()=>check({key:wrong}),/key disagrees/);
    const options=[...q.options];
    options[wrong]=options[q.key];
    assert.throws(()=>check({options}),/candidates/);
    if(mode==='Numerical re-solve') {
      assert.throws(()=>check({solution:q.solution.replace('gives z ≈ ','gives z ≈ 999')}),/incorrect substitution/);
    }
  }
});
test('the older beta keeps the same IDs, slots and scores while current practice uses revised content',()=>{
  const state=newState();
  for(const [id,fields] of Object.entries(previousEditions)) {
    assert.ok(Object.keys(fields).every(k=>['prompt','options','solution'].includes(k)));
    const q=drafts.byId.get(id);
    const exam=Object.keys(q.paths)[0];
    const items=grade(starter.questions,exam,[{id,answer:q.key}],drafts);
    const session={uid:id,exam,name:'Beta 2',kind:'practice',at:1,items};
    state.history.push(session);
    const earlier=asAttempted(q,session);
    assert.equal(earlier.aiReviewStatus,'superseded');
    for(const k of Object.keys(fields))assert.deepEqual(earlier[k],fields[k]);
    assert.equal(asAttempted(q,{...session,practiceEdition:3}),q);
  }
  validateState(state,starter.questions,drafts);
  const ratio=drafts.byId.get('p04-t13-02-03');
  assert.equal(asAttempted(ratio,{}).options[ratio.key],'0.861538');
  assert.equal(ratio.options[ratio.key],'0.973385');
});
test('fixed concepts distinguish the reaction quotient, Kc and physical properties of amines',()=>{
  const first=k=>chemistry.index.get(k).questions[0];
  assert.match(first('t72-02').prompt,/Kc = 2/);
  assert.match(first('t98-01').prompt,/N–H hydrogen bond donor/);
  assert.match(first('t87-09').prompt,/ethanol, HCl, ethane, phenol, ethyne and acetic acid/);
  assert.match(first('n-eq-07').prompt,/immediately|before/i);
});
