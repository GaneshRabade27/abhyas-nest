# Abhyas Nest

Abhyas Nest is an open-source syllabus explorer and practice app for JEE Main Paper 1, JEE Advanced and NEET UG. Pick a target such as **Current electricity** to see the concepts that lead to it, work through a checklist and try a short practice set. Teachers and developers can use the same data and graph without running the app.

[Student guide](START-HERE.md) · [Curriculum index](docs/SYLLABUS.md) · [Local API](docs/API.md) · [Contributing](CONTRIBUTING.md) · [Pilot plan](docs/PILOT.md)

[Project context](PROJECT_CONTEXT.md) · [Practice SDK](docs/SDK.md) · [Analytics](docs/SDK.md#practice-analytics) · [Practice REST API](docs/API.md#local-practice-api) · [Integration roadmap](ROADMAP.md)

## Live student app · v0.4.0

[Open the live app](https://ganeshrabade27.github.io/abhyas-nest/) · [Download the offline ZIP](https://github.com/GaneshRabade27/abhyas-nest/releases/download/v0.4.0/AbhyasNest_v0.4.0.zip) · [Release notes and review files](https://github.com/GaneshRabade27/abhyas-nest/releases/tag/v0.4.0)

Choose your exam and open **Dashboard → Practice by topic**. Select a subject or use the search icon to find a topic or subtopic. For NEET UG, try **Double fertilisation**. For JEE Advanced, try **Tangents and normals** and check the chapter. Select **Choose level** and start **All (10)**, **Easy (4)**, **Medium (3)** or **Hard (3)**. After submission, open a result for the worked answer. **Revisit this set** returns to the same practice set.

| Subject practice | Sets | Questions | Reference |
| --- | ---: | ---: | --- |
| Physics | 279 | 2,790 | [Coverage and methods](docs/PHYSICS.md) |
| Chemistry | 336 | 3,360 | [Coverage and methods](docs/CHEMISTRY.md) |
| Mathematics | 111 | 1,110 | [JEE mapping](docs/MATHEMATICS.md) |
| Biology | 326 | 3,260 | [NEET mapping and planner extras](docs/BIOLOGY.md) |
| **Total** | **1,052** | **10,520** | |

The exam tracks share some sets. JEE Main and JEE Advanced each offer 375 sets. NEET UG offers 856, including 87 Biology planner extras that stay separate from the syllabus checklist. Mixed practice uses the separate starter bank and any imported questions.

**AI reviewed · Teacher review pending.** The practice banks use original questions, including recurring formats and shared concept tables. Automated checks verify consistency and selected calculations. Shared factual errors may remain and difficulty levels are estimates. See [Physics and Chemistry review methods](docs/AI-REVIEW.md), [Mathematics review](docs/MATHEMATICS.md) and [Biology review](docs/BIOLOGY.md). The six CSV and HTML reports in the release review ZIP cover the four banks. The teacher contribution and sign-off workflow remains future work.

## Study planning and syllabus coverage

Export a backup from **Data & tools** before upgrading. Extract the new ZIP and open `dist/index.html`. If the browser opens a fresh profile, use **Restore backup**.

In **NEET UG → Syllabus → Check syllabus coverage**, choose Biology and find **Double fertilisation**. Open the entry to check the reference, mark your progress or set a planner target. The NEET map covers 50 units in 672 study entries. [Review the NEET sources and limits](docs/SUBTOPICS.md#neet-ug-study-map).

Open **Syllabus → Check syllabus coverage** to compare a study label with the exam reference. Search for **Wheatstone bridge** in JEE Main, choose **Open subtopic**, then **Set target**. [Review decisions, counts and sources](docs/SUBTOPICS.md).

**Try the planner** — Select **Planner → Edit plan**, choose your study days, daily time and a target topic. Save your preferences. You can open the suggested topic or see how a mock changes the next block. Select **Import mock → Preview example → Save results → See my study plan**. The sample has two wrong answers in Current electricity and one skip in Work, energy and power. Their gaps to a perfect practice score are 10 and 4 respectively. Delete the example in History after exploring it.

[How priorities work](docs/PLANNER.md) · [Study data and HTTP API](docs/API.md)

### Run the app

**From the release ZIP** — Extract the files and open `dist/index.html` in your browser. Assets, fonts, data and logic are included. Use **Data & tools → Export backup** to keep a copy of your progress.

**From source** — Use Node.js 24 and run these commands from the project directory. There are no packages to install or keys to configure.

```sh
npm run check
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:3847). Keep the terminal open until you finish studying. You can also run `node server.js` directly. The server binds to the loopback interface. Set `PORT` to change the port.

## What the maps cover

| Exam | Source for 2027 preparation | Sections | Topics | Study goals | Prerequisite links |
| --- | --- | ---: | ---: | ---: | ---: |
| JEE Main Paper 1 | [NTA 2027](https://jeemain.nta.nic.in/document/syllabus-2027/) | 54 | 86 | 337 | 99 |
| JEE Advanced | [2026 reference](https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf) · provisional | 53 | 93 | 365 | 108 |
| NEET UG | [NMC 2026 via NTA](https://neet.nta.nic.in/document/syllabus-for-neet-ug-2026-examination/) · provisional | 50 | 97 | 391 | 120 |

Each subject section in the selected sources has a map entry. Abhyas Nest groups material into study topics and summarises the skills to practise. The counts are per exam and include shared topics. The suggested learning order is editorial. Check the linked syllabus for exact scope, exceptions and updates. JEE Main architecture and planning papers are outside this edition. The 2027 syllabi remain unverified for Advanced (checked 29 December 2026) and NEET UG (checked 30 December 2026). Independent teacher review is pending.

### Practice and mock review

The starter bank contains 64 original single-correct questions in English across 16 topic groups. Each exam has access to 48, with shared questions in common subjects. Use practice for foundational concepts. The Advanced track also uses the fixed practice score of +4, −1 or 0. The bank covers selected areas only. Full papers, variable marking, official ranks and cutoffs are outside this edition.

Import de-identified results from a mock to see where you lost marks. Review missed questions in the mistake book. Teachers can add original questions using the [pack format](docs/API.md). Progress checklists and practice scores are independent.

## Analytics and planner integration · v0.5.0-beta.3

Use `practice.analyze({ attempts, days: 7 })` or `POST /api/v1/practice/{exam}/analytics` to turn timestamped practice responses into a mistake report, a review queue and a seven-day study plan. The SDK works offline. The HTTP route runs on the local server. Neither stores your attempts.

```sh
npm run example:analytics
npm run build
```

Open `dist/sdk-example.html`, answer the three questions and select **Check answers**. Under **Your study week**, change the daily budget or open a date to see its tasks. Try the set again to see how correct retries move the next review. Reloading clears the demo's history.

[Input and output guide](docs/SDK.md#practice-analytics) · [HTTP example](docs/API.md#practice-analytics) · [Planner rules](docs/PLANNER.md) · [Synthetic example](examples/analytics.js)

## Local practice REST API

Connect another application to the Node server over loopback. Run `npm start` in one terminal, then run this example in a second terminal from the same directory.

```sh
npm run example:rest
```

The [client](examples/practice-client.js) discovers NEET UG, searches for Current electricity, fetches three Hard questions and submits synthetic choices for **3/12**. It displays worked answers and resolves a missed question back to its exact set. The practice routes use no profile and save no results.

With the server running, try [exam discovery](http://127.0.0.1:3847/api/v1/practice) or [three Hard questions](http://127.0.0.1:3847/api/v1/practice/neet/questions?subject=Physics&targetId=current&difficulty=Hard). Only same-origin browser requests and local clients are supported. The hosted student app and offline files run independently of this service.

[Route reference and curl examples](docs/API.md#local-practice-api) · [OpenAPI 3.1](docs/practice.openapi.json) · [SDK and HTTP parity tests](tests/practice-api.test.js)

## Practice SDK

Build a practice session inside another JavaScript or TypeScript application. The SDK uses the same subject banks and practice scoring as the student app. It works offline and keeps no learner history.

```js
import { createPractice } from 'abhyas-nest/sdk'

const practice = createPractice('neet')
const [set] = practice.findSets({ subject: 'Physics', query: 'Current electricity', limit: 1 })
if (set?.targetId !== 'current') throw new Error('Current electricity is unavailable')
const questions = practice.getQuestions(set, { difficulty: 'Hard' })
const choices = [0, 0, null] // Synthetic answers. Use canonical indices or null to skip.
const { summary } = practice.submit(questions.map((q, i) => ({ id: q.id, answer: choices[i] })))
console.log(summary.score, summary.max) // 3 12
```

Run these commands from the checkout with Node.js 22.13 or later.

```sh
npm run example:sdk
npm run build
npm run test:pack
```

Open `dist/sdk-example.html` directly for the three-question demo. The student app remains in `dist/index.html`. The package check installs a local archive in a temporary project, runs the [JavaScript](examples/sdk.js) and [TypeScript](examples/sdk.ts) examples and compares their output with the installed REST client and server. It may download TypeScript 5.9.3 for that check only. Use `npm pack` to create your own local archive.

See the [SDK guide](docs/SDK.md) for installation, filters, retries and worked answers. Learner questions omit keys and solutions. The offline files contain the answers, so use this for self-study. The previous exports and [local API](docs/API.md) remain available.

## Reuse the data

```js
import { courses } from './core/catalog.js'
import { studyPath } from './core/syllabus.js'

const steps = studyPath(courses.jee, 'current')
console.log(steps.map(step => step.name))
```

```sh
node tools/cli.js syllabus
node tools/cli.js syllabus advanced > advanced.json
node tools/cli.js path neet dna
node tools/cli.js validate examples/teacher-pack.json
node examples/report.js examples/mock.csv jee
```

The syllabus export contains curriculum data only. The plan export includes personal performance data. Keep it private. A developer can render a map, look up prerequisites or integrate a checklist into another app. The mock report runs against a synthetic CSV and omits question labels and notes. See [the API reference](docs/API.md) for validation, grading, study state and HTTP routes.

## Privacy and storage

| Edition | Processing and storage |
| --- | --- |
| Browser, including the offline file | In-page grading and browser storage. Local file persistence varies by browser and file location. |
| Local server | Local API and SQLite in `var/nest.sqlite`. A cookie identifies the browser profile. |

There is no cloud sync or usage analytics. Clearing browser data can remove progress or the link to a local profile. A backup includes planner preferences, block progress, study records and imported packs for all exams. Restoring replaces your current profile. Closing a practice set before submission discards unfinished answers.

Use the local service on a trusted machine. Anyone with access to the profile or database can read its history. The answer key is available by design. Keep the service off the public internet and use synthetic data in bug reports.

## Repository

- `data/syllabus.json` and `data/questions.json` contain the editable curriculum and starter bank.
- `core/` contains graph traversal, validation, grading, mock analysis and review scheduling.
- `core/sdk.js` and `core/sdk.d.ts` provide the public practice SDK and types.
- `web/` contains the map, practice player, review screens and browser storage.
- `server.js` provides the optional HTTP and SQLite edition. The stateless practice routes live in `server/practice.js`.
- `tools/` contains the CLI, browser build and coverage index generator.
- `tests/` and `.github/workflows/test.yml` cover data integrity, the two builds and HTTP behaviour.

## License

The code, original curriculum annotations, artwork, starter questions and subject practice banks use the [MIT license](LICENSE). DM Sans and Lucide retain their [font](vendor/DM-Sans-OFL.txt) and [icon](vendor/Lucide-LICENSE.txt) notices. External syllabus documents remain with their respective publishers. Check the license for any imported pack before distributing it.
