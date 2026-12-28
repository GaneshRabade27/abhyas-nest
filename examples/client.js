import { readFileSync } from 'node:fs';
const csv = readFileSync(new URL('mock.csv', import.meta.url), 'utf8');
const url = 'http://127.0.0.1:' + (process.env.PORT || 3847) + '/api/v1/analyze';
const res = await fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    exam: 'jee',
    csv
  })
});
const report = await res.json();
if (!res.ok) throw Error(report.error);
console.log(report.summary, report.topics[0]);
