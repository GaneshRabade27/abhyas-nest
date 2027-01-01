# Changelog

## 0.5.0-beta.3 · Development snapshot

- Add `practice.analyze` and the [local practice analytics endpoint](docs/API.md#practice-analytics) with typed results for mistakes, spaced reviews and seven days of study tasks.
- Regrade timestamped choices locally using the existing banks and planner. Keep practice calculations independent of saved profiles.
- Extend the offline SDK example with review dates, adjustable study time and an in-memory history. Check the [synthetic examples](examples/analytics.js) against the original scheduler.

## 0.5.0-beta.2 · Development snapshot

- Add five [practice API operations](docs/API.md#local-practice-api) for discovery, ranked set search and pagination, question selection, exact retries and worked grading.
- Share generated banks between the SDK and server. Keep profile storage, previous v1 routes, option order, grading and offline study behaviour compatible.
- Add an [OpenAPI document](docs/practice.openapi.json), a [local example](examples/practice-client.js), SDK parity checks across all tracks and an installed-package HTTP test.

## 0.5.0-beta.1 · Development snapshot

- Add `abhyas-nest/sdk` with exam-specific discovery, difficulty and limit filters, question ID retries, grading and worked review. Keep all v0.4 exports, question IDs, canonical options and v1 backups.
- Provide TypeScript declarations and JavaScript, TypeScript and standalone browser examples. The SDK adds no runtime dependencies or storage.
- Check the local package in a separate consumer with strict typing and matching JavaScript and TypeScript output. See the [SDK guide](docs/SDK.md). The live student release remains v0.4.0.

## 0.4.0 · 31 December 2026

- Release 1,052 subject sets with 10,520 questions across Physics, Chemistry, Mathematics and Biology. Keep the starter bank and imported practice separate.
- Search the exam-specific sets from the Dashboard. Reopen the original set from a missed question even when titles coincide across chapters.
- Keep recorded grades and IDs from earlier practice editions. Support the same four subjects in offline practice, the local API and mistake review.
- Include the standalone app, offline project, syllabus exports and AI review reports in the release. Independent teacher review and difficulty calibration remain pending.

## 0.4.0-beta.5 · Development snapshot

- Add 1,720 Botany and 1,540 Zoology questions for NEET UG. Each of 326 sets contains 4 Easy, 3 Medium and 3 Hard questions.
- Keep 87 planner extras separate from 32 existing Biology topics and 207 subtopics. Map both lecture plans without changing the syllabus checklist.
- Add branch shortcuts, chapter selection, grading, mistakes, saved attempts, API access and reproducible Biology review reports. Teacher review is pending.

## 0.4.0-beta.4 · Development snapshot

- Add 1,110 Mathematics questions for all 22 topics and 89 directly mapped subtopics across the two JEE maps. Keep NEET UG unchanged.
- Add Mathematics to subject practice, grading, saved history, mistakes and the local HTTP API. Distinguish similarly named conic sections.
- Add per-question AI review, reproducible checks, CSV and searchable HTML reports. Human teacher review is pending.

## 0.4.0-beta.3 · Development snapshot

- Run an AI review of all 6,150 Physics and Chemistry drafts. Revise 250 Physics and 333 Chemistry questions. In 49 of these, the keyed answer text or value changes.
- Preserve earlier attempts and scores. Older results show the original question and the updated explanation.
- Add an answer checker, a reproducible CSV with before-and-after fields and separate AI and teacher review labels. See the [review notes](docs/AI-REVIEW.md).

## 0.4.0-beta.2 · Development snapshot

- Add 42 whole-topic and 294 subtopic Chemistry sets. Each contains four Easy, three Medium and three Hard draft questions.
- Share grading, progress, history and backup support with Physics while keeping exam-specific paths and question IDs.
- Add Chemistry CSV and JSON export, local API, Dashboard shortcuts and coverage tests.

## 0.4.0-beta.1 · Development snapshot

- Add 279 Physics practice sets across the three exam maps. Each has four Easy, three Medium and three Hard questions pending teacher review.
- Grade draft attempts in the browser and local API, include them in history and mistake review, and show attempts by syllabus target.
- Export a review sheet with exam paths, keys and explanations using `node tools/physics-export.js`.

## 0.3.0 · 30 December 2026

- Review mistakes across sessions and plan seven days of study around a time budget and selected study days.
- Choose a syllabus subtopic, check its source and track progress separately from practice grades.
- Include all 50 NEET UG 2026 units in the study map. JEE Advanced and NEET UG still use provisional 2026 references for 2027 preparation.
- Keep upcoming spaced reviews visible after a successful retry. Validate today's recorded study time against the chosen limit.
- Restore earlier profiles and retain archived NEET checks. Back up the previous profile before updating.

## 0.3.0-beta.3 · 30 December 2026

- Add a separate NEET UG 2026 map with 229 Physics, 236 Chemistry and 207 Biology entries across all 50 units. The 2027 map remains provisional.
- Filter by subject, open the cited PDF page, track self-checks and select planner targets. Export the map with `node tools/neet.js`.
- Reassess 505 earlier labels for NEET independently. Keep valid checks and archive retired ones. Retain scores and parent checklist progress.
- Apply the NTA clarification covering both an insect and a frog in Biology Unit 2.

## 0.3.0-beta.2 · 29 December 2026

- Compare 734 study labels against three dated exam references and open the relevant PDF pages.
- Search direct matches, track independent self-checks and choose a planner subtopic.
- Match exact subtopic names from mocks to unique parents. Keep original scores and checklist totals.
- Export the exam comparison with `node tools/scope.js` and inspect scope through the existing API.

## 0.3.0-beta.1 · 29 December 2026

- Compare accuracy over the latest 7 or 30 days with the previous period. Inspect repeat misses, reported reasons, median time and marks missed per topic.
- Plan up to seven days using daily time, study days, scheduled reviews and a chosen syllabus target.
- Open a study topic, original result or practice retry from today’s blocks.
- Keep exam-specific settings and daily progress in the existing v1 backup format. Export a report or query the local planner endpoint.

## 0.2.0 · 28 December 2026

- Added study maps for JEE Main Paper 1, JEE Advanced and NEET UG with source years, topic search, checklists, prerequisite links and study paths.
- Based the Main map on the 2027 syllabus. Marked Advanced and NEET UG as provisional for 2027 using their 2026 references.
- Linked matching mock topics and practice sets to the map. Kept all three exam histories and self-reported progress separate.
- Added a downloadable graph, local HTTP endpoints, module exports and CLI commands.
- Kept support for v0.1 backups. The interface, study goals, included questions and solutions are now English only.

Selected practice topics and fixed scoring remain limitations. Content awaits independent academic review.

## 0.1.0 · Initial development build

- Added JEE Main and NEET UG practice with a shared 64-question starter pack and worked answers.
- Added CSV analysis, reason labels and a revision schedule for missed questions.
- Added an ES module, question pack specification, CLI, local Node and SQLite service, and offline browser build.
- Included test fixtures, a CI workflow and a proposed learner pilot.
