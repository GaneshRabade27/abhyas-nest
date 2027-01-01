# Data formats and local HTTP API

Use `jee` (JEE Main Paper 1), `advanced` (JEE Advanced) or `neet` (NEET UG). All examples use UTF-8. An application can import `core/index.js` directly, including from a browser module. No DOM or server is required for the engine.

For offline use in a JavaScript or TypeScript application, start with the [practice SDK](SDK.md). The local HTTP server exposes the same built-in practice content to applications in other languages.

## Local practice API

**v0.5.0-beta.3.** Run `npm start` from the project root with Node.js 22.13 or later. In another terminal, run `npm run example:rest`. The [example client](../examples/practice-client.js) uses only HTTP. The [OpenAPI 3.1 document](practice.openapi.json) describes all six practice operations and includes example requests.

The base URL is `http://127.0.0.1:3847/api/v1/practice`. Use the same `PORT` for both commands if you change it. GitHub Pages and the standalone student file do not start a server. Local applications can connect over loopback. Browser clients must use the server's own origin, including its port. A browser on another origin can use the in-process SDK.

The new routes read only the built-in subject banks. They ignore profile cookies, never open a learner profile and never write results. The 64 starter questions and imported packs continue to use the existing [local endpoints](#local-endpoints). Learner questions omit the key and solution. The grade response includes worked answers. Other v1 routes and offline assets still contain keys, so use this for self-study.

### Discover, select and review

| Method and path relative to the base URL | Input | Response |
| --- | --- | --- |
| `GET` at the base URL | No parameters | `exams` with exam ID, display name, subjects, source year, target year and provisional status |
| `GET /{exam}/sets` | Optional `subject`, `query`, `limit` and `offset` | `exam`, `total`, `offset`, `nextOffset` and an array of `sets` |
| `GET /{exam}/questions` | Required `subject` and `targetId`, optional `difficulty` and `limit` | `exam`, `subject`, `targetId` and learner `questions` in canonical order |
| `GET /{exam}/questions/{id}` | A question ID in this exam | The learner `question` and its original `set` with chapter and target ID |
| `POST /{exam}/grade` | JSON object containing only `answers` | The SDK attempt with `exam`, reviewed `items` in input order and `summary` |
| `POST /{exam}/analytics` | Practice attempts, optional report window and study settings | `exam`, `report`, `reviews` and a seven-day `plan` |

Use the exact returned subject names, including `Mathematics` on the two JEE tracks and `Biology` on NEET. A search checks words across the title, subject, chapter, Biology branch and scope. Exact title matches come first. A missing or blank query lists all matching sets in directory order. No matches returns HTTP 200 and an empty array.

Set keys combine the exam, subject and `targetId`. Each set includes its chapter, `nodeId`, title, scope, branch and question count. NEET includes 87 Biology sets marked `Planner extra` outside the syllabus checklist. Keep the exam with a saved question ID. For example, the JEE Advanced sets `t45-04` and `t60-01` both have the title **Tangents and normals**. Loading `/advanced/questions/m04-t60-01-01` returns the Applications of derivatives set.

**Paging.** The set route counts all filtered matches before paging. The zero-based `offset` defaults to 0. With no limit, the response includes all remaining matches. To continue, repeat the same search with the returned `nextOffset`. A null value ends the list. An offset at or beyond the total gives an empty page.

**Question selection.** Choose `Easy` (4), `Medium` (3), `Hard` (3) or omit difficulty for all ten. Both routes apply `limit` after filtering and preserve order without padding. Use positive decimal integers for limits and non-negative integers for offsets, without signs or leading zeros. The maximum is 9,007,199,254,740,991. URL-encode text and supply each parameter only once.

### Run the NEET example with curl

These commands use a POSIX shell and the default port. The example selects the first option twice and skips the last question.

```sh
base=http://127.0.0.1:3847/api/v1/practice
curl -sS "$base"
curl -sS "$base/neet/sets?subject=Physics&query=Current%20electricity&limit=1"
curl -sS "$base/neet/questions?subject=Physics&targetId=current&difficulty=Hard"
curl -sS "$base/neet/grade" -H 'Content-Type: application/json' \
  -d '{"answers":[{"id":"p04-current-08","answer":0},{"id":"p04-current-09","answer":0},{"id":"p04-current-10","answer":null}]}'
curl -sS "$base/neet/questions/p04-current-09"
```

The expected score is **3/12** with one correct, one wrong and one skipped. The final request resolves the missed question to `current`. Reuse the returned subject and target ID to repeat that set. Save the difficulty and limit in your application if you need the same subset.

Submit 1–250 distinct built-in question IDs for the chosen exam. Each response requires `id` and `answer`. Use the original option index 0–3, or `null` to include a skip. Optional `seconds` is an integer from 0 to 86,400. Only submitted rows count toward the maximum. The server checks the entire submission before returning any answers. Each reviewed item adds `status`, `answer`, `seconds`, `key` and `solution` to the learner question. See [SDK grading](SDK.md#grade-and-review) for the score summary.

### Practice analytics

`POST /api/v1/practice/{exam}/analytics` takes the [same input as the SDK](SDK.md#practice-analytics). Use synthetic attempt IDs, epoch milliseconds and each original answer. The route regrades the responses, ignores the profile cookie and saves nothing. It returns the current and previous mistake summaries, all outstanding review dates and a seven-day plan. The result contains performance data. Keep it private.

```sh
curl -sS 'http://127.0.0.1:3847/api/v1/practice/neet/analytics' \
  -H 'Content-Type: application/json' \
  -d '{"now":1798691400000,"days":7,"settings":{"minutes":30,"target":"current"},"attempts":[{"uid":"first","at":1798605000000,"answers":[{"id":"p04-current-09","answer":0,"seconds":72,"reason":"Calculation"},{"id":"p04-current-10","answer":null,"reason":"Time pressure"}]},{"uid":"retry","at":1798691400000,"answers":[{"id":"p04-current-09","answer":1,"seconds":45}]}]}'
```

Expect a 3/12 score, one overdue item and another due tomorrow. The existing `GET /api/v1/planner/{exam}` reads a saved local profile with a cookie and still uses a 30-day report.

### Errors

Errors use a JSON object with a single `error` message. For example, `GET /api/v1/practice/neet/sets?limit=0` returns HTTP 400 and `{"error":"Use a positive integer for limit."}`.

| HTTP status | Meaning |
| --- | --- |
| 400 | Invalid, repeated or unknown parameter, unsupported subject, malformed JSON or invalid responses, including duplicate IDs |
| 403 | A host, origin or cross-site check failed |
| 404 | Unknown route, exam, target or question for the selected track |
| 405 | Unsupported method on a known route. Check the `Allow` header. |
| 413 | Request body exceeds 4,000,000 bytes |
| 415 | Grade and analytics requests need `Content-Type: application/json` |

### Compatibility

Existing subject URLs below still return complete sets with keys. The existing `POST /api/v1/grade` accepts the exam in its JSON body, supports starter and profile questions and returns the original grade rows. Use the new exam-scoped route for worked reviews from the built-in subject banks. Neither grading endpoint saves a session.

## Subject practice in v0.4.0

The `./practice` export provides `practiceDirectory(course, banks)` and `findPracticeSets(directory, query, subject)`. Supply the four banks by subject name, with Mathematics available to JEE and Biology available to NEET UG. Use `directory.byQuestion.get(id)` to resolve the actual set before starting a retry. Chapter and set titles may repeat. The question ID and selected exam identify the path.

## Biology practice

`GET /api/v1/biology/neet/:target` returns a set of ten questions. Try `flower`, `n-evolution-07` or `px-human-01`. Other exams return 404. Each item includes its `biologyTarget`, `branch`, `scope`, `lectures`, difficulty, four options, zero-based key, solution and separate AI and teacher review states. Use the question ID and canonical answer index with the existing grade endpoint.

The module `./biology` exports `makeBiologyBank(courses)` and `biologyMix`. New sessions use `practiceEdition: 5`. Existing practice IDs, scores and the starter pack are preserved. [Biology notes](BIOLOGY.md) describe the two branch labels and the supplemental planner sets.

## Mathematics practice

`GET /api/v1/maths/:exam/:target` returns ten questions, their zero-based keys, solutions, levels, exam paths and separate AI and teacher review statuses. The spelling `/api/v1/mathematics/` also works. Try `/api/v1/maths/jee/sets` or `/api/v1/maths/advanced/t47-05`. NEET UG and unsupported target paths return 404. Use the existing grade endpoint to submit answers.

Beta 4 sessions store `practiceEdition: 4`. Physics and Chemistry keep their beta 3 question IDs and keys. The Mathematics module is exported as `./maths`. See [Mathematics practice](MATHEMATICS.md).

## Beta 3 practice editions

Physics and Chemistry items expose `aiReviewStatus: "ai_reviewed"` alongside `reviewStatus: "pending"` for teacher review. See [review methods](AI-REVIEW.md). The beta 3 browser recorded `practiceEdition: 3` on new sessions. If a historical session lacks this field, `asAttempted(question, session)` from `core/previous-editions.js` retrieves the older text for changed items. All option indices used for grading are stable across these editions.

## Chemistry practice

`GET /api/v1/chemistry/:exam/:target` provides the ten practice questions for a mapped Chemistry topic or subtopic. Try `/api/v1/chemistry/jee/mole` or `/api/v1/chemistry/neet/bond`. An unknown or out-of-track target returns 404. Submit the stable question IDs with zero-based answer indices to `POST /api/v1/grade`. The [Chemistry guide](CHEMISTRY.md) covers standalone exports and their limitations.

## Physics practice

`GET /api/v1/physics/:exam/:target` returns a practice set with exam, id, nodeId, title and ten questions. Try `/api/v1/physics/jee/current`, `/api/v1/physics/advanced/t22-03` or `/api/v1/physics/neet/n-fluid-08`. Unknown or out-of-track targets return 404. Find the target IDs in the [review export](PHYSICS.md). The NEET electromagnetic X-ray target uses `em-t32-04`.

Questions include a zero-based key, solution, difficulty, paths and pending review status. This is a local self-study resource with visible answers. Submit their IDs to `POST /api/v1/grade` with the matching exam. `GET /api/v1/bank` continues to return only the starter pack.

## Syllabus graphs

[The section index](SYLLABUS.md) lists topic IDs. The app, CLI, API and module use the same data. From a local checkout run the following commands.

```sh
node tools/cli.js syllabus
node tools/cli.js syllabus advanced
node tools/cli.js path jee current
node tools/cli.js path neet dna
```

The first command lists counts and source years. The second exports one graph as JSON. Path commands return ordered `id` and `name` pairs, including the target as the final entry. Each predecessor occurs once even if several branches need it.

```js
import { courses } from './core/catalog.js'
import { studyPath, matchingNodes, updateProgress, syllabusStats } from './core/syllabus.js'
import { newState } from './core/index.js'

const course = courses.jee
const state = newState()
console.log(matchingNodes(course, 'Kirchhoff').map(n => n.id))
const route = studyPath(course, 'current')
updateProgress(state, course, route[0].id, 0)
console.log(syllabusStats(state, course))
```

The package exports `abhyas-nest/courses` for the ready-to-use graphs, `abhyas-nest/syllabus` for the functions and `abhyas-nest/curriculum` for the raw JSON when installed locally. The source data format has its own version.

- `buildCourses(data)` returns a graph by exam ID. Each graph exposes `sourceYear`, `targetYear`, `provisional`, `source`, `url`, `checked`, `subjects`, `units`, `nodes`, `edges` and `order`. Each unit has one or more topic IDs. The compiler rejects unresolved references, duplicate IDs within a graph, empty sections and cycles.
- A node has a stable ID, name, subject, section number and title, required topics, next topics and study goals. In the raw JSON, `skills` applies to all mapped exams. `standard` supplements Main and NEET UG, while `advanced` supplements Advanced. Optional `practice` matches a question topic and `keywords` supports aliases.
- An edge goes from a suggested prerequisite to a downstream topic. `requires` and `unlocks` are arrays of direct neighbours. `order` is a topological list of IDs. `studyPath(course, id)` returns full nodes for the relevant part of that order.
- `updateProgress(state, course, id, index)` toggles one zero-based goal in place. Omit the index to toggle the full topic. `syllabusStats(state, course)` counts completion and returns unfinished topic IDs with all immediate prerequisites complete in `ready`. A student can study in any order.
- A v1 backup may include `syllabus[exam][topicId]` containing an array of checked goal strings. Earlier backups omit the field. Run `validateProgress(state, courses)` in addition to `validateState(state, starter.questions)` before persisting imported state. A syllabus export contains no user state.

## Planner and mistake report

See [Planner rules](PLANNER.md) for a worked example, time windows, task selection and backup validation. These pure functions are exported from `abhyas-nest/planner`.

```js
import { weeklyPlan, mistakeReport, validatePlanner } from './core/planner.js'
import { courses } from './core/catalog.js'
import { newState } from './core/index.js'

const state = newState()
const now = Date.now()
validatePlanner(state, courses)
console.log(weeklyPlan(state, courses.jee, now).dates[0].tasks)
console.log(mistakeReport(state, courses.jee, now, 7).summary)
```

## Question pack v1

See the [sample](../examples/teacher-pack.json) and [structural JSON Schema](question-pack.schema.json). Run the CLI validator as well. It checks trimmed options, single-line text, unique IDs and unique prompts. The app additionally checks against already installed packs. A pack has 1–1,000 single-correct questions, title, creator and license. A profile holds at most 100 imported packs, 5,000 total questions and 3.8 MB of JSON in the UI.

- Keep IDs stable. Use lower-case ASCII, digits, hyphens, underscores and dots. Start with a digit or letter.
- Subject names are Physics, Chemistry, Mathematics or Biology. Physics and Chemistry appear in all three exams. Mathematics is shared by both JEE tracks. Biology belongs to NEET UG. Keep the exact topic spelling across imports for useful recommendations. Topic matching ignores case.
- The key is the **zero-based** index in the saved options. The player shuffles visible choices but submits the canonical index. Avoid answers referring to option letters.
- Include an English question, four English options and one English worked solution. Use plain text, Unicode notation and no HTML.
- `validatePack(pack, existingQuestions)` returns the accepted questions or throws. Shape validation cannot establish scientific correctness.

## Mock CSV

Include one row per question, up to 250 rows. Commas inside fields require double quotes. Escape a quote by doubling it. The file can start with a UTF-8 BOM. Avoid identifiers or private notes.

| Column | Rule |
| --- | --- |
| subject, topic | Required. Maths is accepted for Mathematics in JEE. |
| status | Use correct, wrong or skipped. Omit if using answer and key. |
| answer, key | Both headers required when status is absent. Use A through D with an empty answer for a skip. |
| question | Optional unique label per subject, such as Q12. Defaults to the row number prefixed by Q. |
| seconds, reason | Optional whole seconds from 0 to 86400 and a brief reason. |

See [mock.csv](../examples/mock.csv). Other headers or malformed rows reject the full import. Use the status format for manually evaluated numerical answers. The original spreadsheet, correct options and paper text are not stored by the importer. A session stores outcomes, labels, topics, timing and reasons. Unknown topics can be reviewed manually or matched to a new pack.

## Scores and selection

The score is 4 × correct − wrong. Accuracy is the rounded percentage of correct answers among attempts. It is null when none are attempted. The gap to full marks is 5 × wrong + 4 × skipped. Sort topics by descending gap, then wrong count, then name. This measures the observed shortfall on the supplied rows. It is not an estimate of future performance.

`selectSet(bank, exam, history, nowMs, count, subject, topic)` cycles through included subjects. Inside each subject it prioritises due items, higher-gap weak topics and less practised questions. Unseen equally ranked topics get variety. Future reviews come last and can appear early when a requested set exhausts alternatives. Early correct answers do not advance a scheduled review. Dates use India time. Each embedded mistake is due immediately. A correct retry schedules checks after intervals of 1, 3 and 7 days. The final correct check removes the item. Another wrong answer or skip resets the sequence. Imported errors require manual completion.

## Local endpoints

JSON requests require Content-Type application/json. Keep the returned cookie for profile-specific requests. The Node server limits request bodies to 4 MB. Use the local origin. There is no third-party CORS access.

| Method and path | Inputs and outputs |
| --- | --- |
| GET /health | Returns an ok flag. |
| GET /api/v1/syllabus/{exam} | Returns the full course graph, including source metadata. |
| GET /api/v1/syllabus/{exam}/path/{id} | Returns `exam` and `path` with full nodes. Unknown exams and topic IDs return HTTP 404. |
| GET /api/v1/bank | Returns the starter question pack with solutions and keys. |
| POST /api/v1/grade | Supply exam and answers, each with id, answer (0–3 or null) and optional seconds. Returns items and summary. |
| POST /api/v1/analyze | Supply exam and csv as a string. Returns items, summary and topics. |
| GET /api/v1/planner/{exam} | Read the current profile’s seven-day plan and 30-day report. Supply the cookie from GET /api/v1/state. Unknown exams return 404. Missing profiles return 401. |
| GET /api/v1/state | Opens a local profile and returns revision and state. |
| PUT /api/v1/state | Supply the last revision and complete state. Returns a new revision. A stale revision produces HTTP 409. Reload instead of overwriting. |

Grading and analysis calls do not save results. For example, after starting the local server, run this from a second terminal.

```sh
node examples/client.js
```

History is an append-ordered array. Each session contains uid, at (epoch milliseconds), exam, name, kind (practice or mock), and items. The state contains version, history, packs and optional syllabus progress. Call `newState()` to initialise, and `validateState(state, starter.questions)` before accepting a backup. The server recomputes practice outcomes against current keys. For a future correction to an existing key, add a migration and preserve a backup of earlier attempts.

## Subtopic review in v0.3.0

For NEET, use `GET /api/v1/syllabus/neet`. The `syllabusTopics` array contains the 672 study entries derived from the NMC reference. Each includes the ID, subject, unit, nodeId, section, chapter, title, pages and note. Use `nodes[].subtopics` for the same targets grouped by parent. The separate `scope` array keeps the comparison of 505 earlier labels. The `faq` URL identifies the Biology clarification. Other exams use their own scope records.

When loading an old profile directly, run `upgradeNeet(state,courses.neet)` from `core/subtopics.js` before progress and planner validation. This idempotent migration archives retired checks and focus IDs in `state.neetArchive`, preserves the parent goal for retired targets and moves retained targets to their correct parent. The app and local server apply it automatically.

`GET /api/v1/syllabus/jee` includes `pdf`, `scope` and `nodes[].subtopics`. Substitute `advanced` or `neet` for the other exams. Scope rows include stable ID, area, subject, chapter, title, status, parent node, section, PDF pages and any limit. Only direct matches appear on nodes. Inapplicable subjects are omitted. The app uses the same data offline. See [review rules](SUBTOPICS.md).

The optional `state.subtopics.jee` array contains unique self-checked direct IDs. In an existing planner configuration, set `target` to `current` and `focus` to `t22-04` for Wheatstone bridge on JEE Main. Clear focus with an empty string when changing parent. The normal state revision check applies. A scheduled focus task has `subtopicId`. A checked focus no longer generates that task. Parent goals remain independent.
