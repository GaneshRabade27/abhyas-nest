#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { validatePack, analyzeMock } from '../core/index.js';
import { courses } from '../core/catalog.js';
import { studyPath, syllabusStats } from '../core/syllabus.js';
const [op, file, exam] = process.argv.slice(2);
try {
  if (op === 'syllabus' && !file) {
    for (const c of Object.values(courses)) console.log(c.exam, c.sourceYear, c.units.length, 'sections,', c.nodes.length, 'topics,', syllabusStats({}, c).skills, 'skills,', c.edges.length, 'edges');
  } else if ((op === 'syllabus' || op === 'path') && file) {
    if (!Object.hasOwn(courses, file)) throw Error('Unknown exam');
    const course = courses[file];
    const out = op === 'path' ? studyPath(course, exam).map(({
      id,
      name
    }) => ({
      id,
      name
    })) : course;
    console.log(JSON.stringify(out, null, 2));
  } else if (op === 'validate' && file) {
    const pack = JSON.parse(readFileSync(file, 'utf8'));
    console.log(JSON.stringify({
      title: pack.title,
      count: validatePack(pack).length
    }));
  } else if (op === 'analyze' && file && exam) {
    console.log(JSON.stringify(analyzeMock(readFileSync(file, 'utf8'), exam), null, 2));
  } else throw Error('Use validate pack.json or analyze mock.csv jee|advanced|neet or syllabus [exam] or path exam topic-id');
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
