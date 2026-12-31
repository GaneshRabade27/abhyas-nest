// Start the local server with npm start first. No SDK import or profile is required.
const root = 'http://127.0.0.1:' + (process.env.PORT || 3847) + '/api/v1/practice';

async function request(path, body) {
  const response = await fetch(root + path, body === undefined ? {} : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(response.status + ' ' + result.error);
  return result;
}

const { exams } = await request('');
const track = exams.find(item => item.exam === 'neet');
if (!track?.subjects.includes('Physics')) throw new Error('NEET Physics is unavailable.');

const search = new URLSearchParams({ subject: 'Physics', query: 'Current electricity', limit: 1 });
const { sets: [set] } = await request('/neet/sets?' + search);
if (set?.targetId !== 'current') throw new Error('Expected the Current electricity topic.');
const filter = new URLSearchParams({ subject: set.subject, targetId: set.targetId, difficulty: 'Hard' });
const { questions } = await request('/neet/questions?' + filter);

// Use canonical option indices, or null for a skip. Replace these choices with learner input.
const choices = [0, 0, null];
const answers = questions.map(({ id }, i) => ({ id, answer: choices[i] }));
const { summary, items } = await request('/neet/grade', { answers });
console.log(set.title, summary.score + '/' + summary.max);
for (const item of items) console.log(item.id, item.status, item.options[item.key], item.solution);

const missed = items.find(item => item.status !== 'correct');
if (missed) {
  const retry = await request('/neet/questions/' + encodeURIComponent(missed.id));
  console.log('Retry', retry.set.chapter, retry.set.targetId);
}
