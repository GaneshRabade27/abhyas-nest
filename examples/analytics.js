// Synthetic submissions. An application can retain its own raw choices in memory.
import { createPractice } from 'abhyas-nest/sdk';

const practice = createPractice('neet');
const now = Date.parse('2026-12-31T10:00:00+05:30');
const attempts = [
  { uid: 'first', at: now - 86400000, answers: [
    { id: 'p04-current-09', answer: 0, seconds: 72, reason: 'Calculation' },
    { id: 'p04-current-10', answer: null, reason: 'Time pressure' }
  ] },
  { uid: 'retry', at: now, answers: [{ id: 'p04-current-09', answer: 1, seconds: 45 }] }
];
const { report, reviews, plan } = practice.analyze({
  attempts, now, days: 7, settings: { target: 'current', minutes: 30 }
});

// Day numbers already include the India time offset. Format their calendar labels in UTC.
const date = day => new Date(day * 86400000).toISOString().slice(0, 10);
console.log('Practice score', report.summary.score + '/' + report.summary.max);
for (const topic of report.topics) console.log(topic.topic, 'gap', topic.gap, 'marks');
for (const item of reviews) console.log('Review', item.id, 'due', date(item.due));
for (const day of plan.dates) {
  const tasks = day.tasks.map(t => t.kind + ' · ' + t.topic);
  console.log(date(day.day), day.minutes + ' min', tasks.join(' / '));
}
