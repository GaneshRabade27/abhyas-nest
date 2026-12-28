# Contributing to Abhyas Nest

Start with one reproducible student or teacher problem. Include expected behaviour, what happened, the exam track, and a minimal example made with synthetic data. Never attach a real student record or a backup file.

## Content

1. Use original content that you can license under MIT. Leave out coaching PDFs and copied exam banks.
2. Start from `examples/teacher-pack.json`. Use a distinct ID, a single unambiguous answer and meaningful distractors. Include units and assumptions.
3. Solve the question independently before checking its key. For arithmetic, try a second method. For Biology, check terminology and exceptions. Write the question, options and solution in clear English.
4. Run `node tools/cli.js validate path-to-pack.json` and import the pack in a test profile. The validator checks structure. A subject reviewer checks the answer.
5. For a correction, quote the question ID, reasoning and corrected key or wording. Include a regression test. Plan a state migration when a change affects saved grades.

## Syllabus corrections

1. Include the exam, source year, issuing body, link, subject, section and topic ID. Describe what a student would miss or be asked to study unnecessarily.
2. Edit `data/syllabus.json`. Keep IDs stable across years. Use the exam-specific fields only when the scope differs. Document the teaching reason for a proposed prerequisite. Check the graph for all affected exams.
3. Preserve checked goals when editing. Changing exact wording or removing IDs can invalidate old progress. Include a migration and backup regression test for such changes.
4. When an updated official syllabus is verified, compare every section before changing the source year, URL and check date. Adjust tests, the year explanation in `web/map.js`, the student guide and README with the source change.
5. Run `node tools/coverage.js` to refresh the index. Verify a study path and ask an independent teacher to check academic changes.

## Code

Use Node.js 24. No npm install is needed. Keep reusable logic in `core/` independent of browser and database APIs. Update the schema and examples for data format changes. Treat imported content as plain text. Avoid introducing network requests into the offline edition.

Run `npm run check`, `npm test` and `npm run build`. On a clean profile try all three exams, a skipped question, a bad CSV, a custom pack and a backup round trip. For browser changes, check a narrow screen and keyboard navigation.

## Maintainer checklist

Triage reported issues, review proposed fixes and keep a short release note. Verify the contents of the distribution, including third-party notices. Keep local databases, credentials and real student data out of commits. Publish a release only after reviewing the code, data and license. Record actual contributions and feedback, with no sample usage included in adoption counts.
