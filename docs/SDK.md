# Practice SDK · v0.5.0-beta.3

Use `abhyas-nest/sdk` to run subject practice inside another app. The ES module uses the same exam maps, generators, search and scoring as v0.4.0. It runs synchronously without a DOM, filesystem, SQLite database, account or network connection. The SDK stores no attempts.

A separate local process can use the [practice REST API](API.md#local-practice-api). The server delegates discovery, selection, retries and grading to this SDK. The HTTP set listing also offers offset pagination.

## Try a session

From a checkout with Node.js 22.13 or later, run `npm run example:sdk`. This [JavaScript example](../examples/sdk.js) and its [TypeScript equivalent](../examples/sdk.ts) use synthetic choices.

```js
import { createPractice } from 'abhyas-nest/sdk'

const practice = createPractice('neet')
const [set] = practice.findSets({ subject: 'Physics', query: 'Current electricity', limit: 1 })
if (set?.targetId !== 'current') throw new Error('Current electricity is unavailable')

const questions = practice.getQuestions(set, { difficulty: 'Hard' })
const choices = [0, 0, null]
const result = practice.submit(questions.map((q, i) => ({ id: q.id, answer: choices[i] })))

console.log(result.summary.score, result.summary.max) // 3 12
for (const item of result.items) {
  console.log(item.id, item.status, item.options[item.key], item.solution)
}
```

The IDs are `p04-current-08`, `p04-current-09` and `p04-current-10`, in that order. The sample selects the first option twice and skips the last question. Try `[0, 1, 1]` for a 12/12 regression check. Collect actual choices from the learner in your integration.

**Offline browser demo.** Run `npm run build` and open `dist/sdk-example.html` directly. Check answers, expand a worked solution and try the set again. No server is needed. The [source page](../examples/sdk-browser.html) imports the browser-safe module. The build embeds its code and data for local file use. For native ESM development, serve the source tree locally with JSON MIME types and use a browser supporting JSON import attributes. Keep the question generators' source intact when bundling. The Mathematics explanations read formula text from the functions.

## Install the local package

Run `npm pack` in the checkout. In a separate project, install the resulting local archive. Use an ES module such as `practice.mjs` or set `"type": "module"` in the host package.

```sh
npm install --offline /path/to/abhyas-nest-0.5.0-beta.3.tgz
```

The package has no runtime dependencies. The beta uses local distribution. No registry account is needed. For TypeScript, use modern package exports resolution such as `NodeNext`. The [declarations](../core/sdk.d.ts) expose exam-specific subjects, response options, learner questions and reviewed questions.

```ts
import { createPractice, type Answer, type Question } from 'abhyas-nest/sdk'

const neet = createPractice('neet')
const questions: Question<'neet'>[] = neet.getQuestions(
  { subject: 'Biology', targetId: 'flower' },
  { difficulty: 'Easy', limit: 2 }
)
const skipped: Answer[] = questions.map(({ id }) => ({ id, answer: null }))
const attempt = neet.submit(skipped)
console.log(attempt.summary.accuracy) // null
```

## API

`createPractice(exam)` requires an explicit exam. Use a separate instance for each track. Instances reuse generated banks and exam directories. Returned objects and option arrays are copies. Keep your own selection and answers per learner.

| Exam | `listSubjects()` | `findSets().length` |
| --- | --- | ---: |
| `jee` | Physics, Chemistry, Mathematics | 375 |
| `advanced` | Physics, Chemistry, Mathematics | 375 |
| `neet` | Physics, Chemistry, Biology | 856 |

These counts overlap. The combined bank has 1,052 distinct sets and 10,520 questions. NEET includes 87 Biology planner extras outside the syllabus checklist. The 64 starter questions and imported packs use the [existing engine](API.md#question-pack-v1).

### Discover and select

| Method | Behaviour |
| --- | --- |
| `listSubjects()` | Returns the subject names in exam order. |
| `findSets({ subject, query, limit } = {})` | All filters are optional. Omit the subject to search all subjects. An omitted or blank query lists sets in directory order. Search matches words across title, subject, chapter, branch and scope, ranking exact titles first. No matches returns an empty array. |
| `getQuestions(set, { difficulty, limit } = {})` | Pass a search result or `{ subject, targetId }`. Any supplied exam must match. Omit difficulty for all ten questions, or choose `Easy` (4), `Medium` (3) or `Hard` (3). Order is stable. |
| `setForQuestion(id)` | Resolves the original set for this exam and question ID, including its chapter. |
| `submit(answers)` | Validates and grades the submitted rows and returns `{ exam, items, summary }` in submission order. |

Both limits must be positive safe integers when present. They cap the filtered, ordered results. A limit above the available count simply returns all matches. For example, a limit of 5 on Hard returns three questions. Use exact subject names and difficulty labels. Unknown filter names, malformed filters, unavailable subjects, invalid targets and foreign exam references throw an `Error`. Catch it at your UI boundary and let the learner correct the selection.

A set exposes `exam`, `subject`, `targetId`, `nodeId`, `chapter`, `title`, `scope`, `branch` and `questionCount`. Use `exam + subject + targetId` for storage. A title can repeat. A Biology branch is Botany or Zoology. Other subjects have a null branch. The scope is Topic, Subtopic or Planner extra.

### Preserve the selected chapter

```js
const advanced = createPractice('advanced')
const matches = advanced.findSets({ subject: 'Mathematics', query: 'Tangents and normals' })
const chosen = matches.find(set => set.nodeId === 'apps' && set.title === 'Tangents and normals')
if (!chosen) throw new Error('Missing Applications of derivatives set')
const [first] = advanced.getQuestions(chosen)
const retry = advanced.setForQuestion(first.id)
console.log(retry.chapter, retry.targetId) // Applications of derivatives, t60-01
const again = advanced.getQuestions(retry, { difficulty: 'Medium' })
```

The identically titled Circles set has ID `t45-04`. Save the exam with each question ID for retries. For example, `m04-t41-09-01` belongs to different chapters in JEE Main and Advanced. Save any difficulty and limit separately if you need the same subset.

### Grade and review

Each learner question has `exam`, `subject`, `targetId`, `topic`, `id`, `difficulty`, `prompt` and four `options`. Render strings as plain text. The SDK returns canonical option order. If you shuffle the display, retain a map from each visible choice to its original index.

Submit 1–250 distinct responses from the selected exam. Each requires a question `id` and an `answer` of 0, 1, 2, 3 or `null` for a skip. Optional `seconds` is an integer from 0 to 86,400 and defaults to zero. Only submitted rows count toward the maximum. Send explicit skips to include unanswered questions. Unknown, repeated or out-of-track IDs and invalid responses reject the whole submission.

Each reviewed item adds `answer`, `seconds`, `status` (correct, wrong or skipped), `key` and `solution`. The summary includes `n`, `correct`, `wrong`, `skipped`, `seconds`, `score`, `max`, `accuracy` and `gap`. Practice scoring is +4, −1 and 0 respectively. Accuracy is a rounded percentage among answered questions or null when all were skipped. Gap is the difference between maximum and earned marks.

**Use for self-study.** Discovery and learner questions omit keys and solutions. Offline assets still contain them, and any caller can submit a skip to read a solution. This cannot protect answers in a secure exam. Difficulty is estimated and teacher review is pending. Keep learner records local by default. See the [review limits](AI-REVIEW.md) and [exam scope](SUBTOPICS.md).

## Practice analytics

Use `practice.analyze(input)` to turn one learner's practice attempts into a mistake report, a review queue and a seven-day study plan. The SDK runs locally and retains no history. Keep the original **choices** you passed to `submit` in your own app. The analytics method grades them again with the same exam-specific bank.

Run `npm run example:analytics` for the [synthetic NEET example](../examples/analytics.js). In the [offline demo](../examples/sdk-browser.html), submit three responses, try again and change the daily budget to see the schedule update. The demo keeps attempts in memory until reload.

```js
import { createPractice } from 'abhyas-nest/sdk'

const practice = createPractice('neet')
const now = Date.parse('2026-12-31T10:00:00+05:30')
const input = {
  now, days: 7, settings: { target: 'current', minutes: 30 },
  attempts: [
    { uid: 'first', at: now - 86400000, answers: [
      { id: 'p04-current-09', answer: 0, seconds: 72, reason: 'Calculation' },
      { id: 'p04-current-10', answer: null, reason: 'Time pressure' }
    ] },
    { uid: 'retry', at: now, answers: [{ id: 'p04-current-09', answer: 1, seconds: 45 }] }
  ]
}
const { report, reviews, plan } = practice.analyze(input)
console.log(report.summary.score, report.summary.max) // 3 12
console.log(reviews.map(r => [r.id, r.inDays])) // [['p04-current-10', -1], ['p04-current-09', 1]]
console.log(plan.dates[0].tasks[0].kind) // retry
```

The skipped question was due yesterday. The correct retry moves the other question to 1 January 2027. Both original misses still count in the period report, leaving a nine-mark gap. A second response is a new attempt, so its score also counts.

### Input fields

| Field | Behaviour |
| --- | --- |
| `attempts` | Required array for one exam and learner. An empty list gives a starting plan. Keep the history needed for unresolved reviews, even before the report window. |
| `attempts[].uid` | Stable, unique attempt ID, 1–64 lowercase letters, digits or hyphens. Use a synthetic reference without a learner's identity. |
| `attempts[].at` | Positive epoch milliseconds at submission. Events are processed chronologically, preserving input order for ties. The optional attempt `exam` must match the SDK instance. |
| `attempts[].answers` | 1–250 distinct responses within each attempt. Supply `id`, `answer` and optionally `seconds` using the [same grading rules](#grade-and-review). A miss can have a `reason` of Concept, Calculation, Misread, Time pressure, Guess or Other. Correct responses ignore valid tags. |
| `now` | Optional positive epoch milliseconds, defaulting to the current time. Later submissions are validated and excluded from all three outputs. |
| `days` | 7 or 30, default 30. Affects the mistake report and its comparison period. The planner always prioritises the last 30 days. |
| `settings` | Optional daily `minutes` from 15 to 180 in steps of 15, distinct `weekdays` from 0 (Sunday) to 6, syllabus topic `target` and directly matched subtopic `focus`. Defaults to 45 minutes every day. Use a set's `nodeId` for the topic target. |
| `syllabus`, `subtopics` | Optional completed skill strings by topic ID and completed subtopic ID array for this exam. Use the checklist fields from the [syllabus graph](API.md#syllabus-graphs). |

Use the narrow input above. The SDK rejects unknown fields, duplicate attempt IDs, invalid settings and out-of-track questions. Avoid sending a full review, a backup or personal notes. This calculation is for built-in subject practice. For a complete local profile with imported mocks and daily block progress, use the existing [profile planner](PLANNER.md#developer-notes).

### Reading the result

- `report` compares the chosen period with the preceding period of equal length. An empty or all-skipped window has null accuracy. The report counts repeat misses by distinct sessions, groups reasons and shows the median positive duration for missed questions.
- `reviews` includes all outstanding misses, even outside the report window. A negative `inDays` means overdue, zero means today and positive values count days until review. The original miss remains in the queue as correct retries advance its stage. Open the original set with `practice.setForQuestion(review.id)`.
- `plan.dates` covers today and six more India calendar days. Each task occupies 15 minutes. Rest days contain no tasks. Retry blocks carry the original question IDs in `refs`. Use those IDs for retries because topic titles can repeat. `remainingReviews` counts unscheduled reviews. Future tasks are suggestions and grant no credit.

The engine uses India calendar day numbers for `today`, `due` and `day`. To format a day number as a calendar label, use `new Date(day * 86400000).toISOString().slice(0, 10)`. It already encodes the local day. See the [planner rules](PLANNER.md) for scheduling details. TypeScript callers can import `AnalysisInput`, `StudyAnalysis` and `StudyTask` from `abhyas-nest/sdk`.

## Verify an integration

Run `npm run check`, `npm test` and `npm run build` without installing dependencies. Run `npm run test:pack` to create a temporary consumer, install the local archive offline, compare the JavaScript and local HTTP examples, check valid and invalid TypeScript calls under strict mode, and compare the compiled example output. This last command installs TypeScript 5.9.3 in the temporary directory and may require network access on the first run. It removes the directory afterwards.
