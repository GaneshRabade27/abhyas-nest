// Run with node examples/report.js [path.csv] [jee|neet].
// This aggregate report omits student identifiers, per-question labels and notes.
import { readFileSync } from 'node:fs';
import { analyzeMock } from '../core/index.js';
const csv = readFileSync(process.argv[2] || new URL('mock.csv', import.meta.url), 'utf8');
const {
  summary,
  topics
} = analyzeMock(csv, process.argv[3] || 'jee');
console.log(JSON.stringify({
  score: summary.score,
  maximum: summary.max,
  priority: topics.filter(t => t.gap).map(({
    subject,
    topic,
    gap,
    wrong,
    skipped
  }) => ({
    subject,
    topic,
    gap,
    wrong,
    skipped
  }))
}, null, 2));
