import { readFileSync, writeFileSync } from 'node:fs';
import { courses } from '../core/catalog.js';
import { topicNode } from '../core/syllabus.js';
import { tracks } from '../core/index.js';

const file = new URL('../docs/SYLLABUS.md', import.meta.url);
const lines = [
  '# Curriculum index',
  '',
  'The tables connect each reference section to study topics and stable IDs. Section numbers follow the order used in the app, including for unnumbered source headings. A study topic has one primary section per exam. A shared topic can have a different section or additional goals in another exam.',
  '',
  'Goals summarise material and may include supporting concepts. Confirm details, exclusions and year changes in the official documents. The suggested prerequisite links come from Abhyas Nest. They give one possible study order. Teachers can review each topic, its goals and its predecessors in the [curriculum data](../data/syllabus.json).',
  '',
  'For a machine-readable map run `node tools/cli.js syllabus jee`. Replace `jee` with `advanced` or `neet` for the other exams. See the [API guide](API.md) for path queries.',
  '',
  'Regenerate this page after a curriculum change with `node tools/coverage.js`.',
  ''
];

for (const c of Object.values(courses)) {
  const status = c.provisional ? 'Provisional for ' + c.targetYear : 'Paper 1 for B.E. and B.Tech.';
  lines.push('## ' + tracks[c.exam], '',
    '[' + c.source + ' · ' + c.sourceYear + '](' + c.url + ') · ' + status + ' · Last checked ' + c.checked,
    '', c.units.length + ' sections · ' + c.nodes.length + ' topics · ' + c.edges.length + ' prerequisite links', '');
  for (const subject of c.subjects) {
    lines.push('### ' + subject, '', '| Section | Study topics and IDs | Goals |', '| --- | --- | ---: |');
    for (const u of c.units.filter(a => a.subject === subject)) {
      const nodes = u.topicIds.map(id => topicNode(c, id));
      const titles = nodes.map(n => n.name + ' `' + n.id + '`').join(' • ');
      const goals = nodes.reduce((sum, n) => sum + n.skills.length, 0);
      lines.push('| ' + u.unit + '. ' + u.title + ' | ' + titles + ' | ' + goals + ' |');
    }
    lines.push('');
  }
}

const output = lines.join('\n');
if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8').replaceAll('\r\n', '\n') !== output) {
    console.error('Coverage index is stale. Run node tools/coverage.js.');
    process.exitCode = 1;
  }
} else {
  writeFileSync(file, output);
}
