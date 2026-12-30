# Abhyas Nest

Abhyas Nest is an open-source syllabus explorer and practice app for JEE Main Paper 1, JEE Advanced and NEET UG. Pick a target such as **Current electricity** to see the concepts that lead to it, work through a checklist and try a short practice set. Teachers and developers can use the same data and graph without running the app.

[Student guide](START-HERE.md) · [Curriculum index](docs/SYLLABUS.md) · [Local API](docs/API.md) · [Contributing](CONTRIBUTING.md) · [Pilot plan](docs/PILOT.md)

## v0.4.0 beta 5 · NEET Biology practice

Open `dist/index.html`, select NEET UG and use **Dashboard → Botany practice** or **Zoology practice**. The 3,260 English Biology questions cover 32 topics, 207 mapped subtopics and 87 separately labelled planner extras. Each set includes 4 Easy, 3 Medium and 3 Hard questions. The four subject banks now contain 10,520 distinct items plus the separate 64-question starter pack.

All Biology questions passed the AI-assisted consistency checks. The first nine items in each set use shared associations and the tenth is an individual scenario. Teacher review is pending. See [Biology coverage, lecture mapping, review limits and reports](docs/BIOLOGY.md).

## v0.4.0 beta 4 · Mathematics practice

Open `dist/index.html` in a browser and choose JEE Main or JEE Advanced. Select **Dashboard → Maths practice**. The 111 Mathematics sets add 1,110 English questions to Physics and Chemistry for a total of 7,260 subject practice items. Each set contains 4 Easy, 3 Medium and 3 Hard questions. All have had an AI review. Teacher review is pending. See [Mathematics coverage, verification and report commands](docs/MATHEMATICS.md).

## v0.4.0 beta 3 · Physics and Chemistry review

The 615 sets contain 6,150 English questions. All have had an AI review. Teacher review is pending. [Read the review methods, corrections and limitations](docs/AI-REVIEW.md). Run `node tools/verify-practice.js > review.csv` to reproduce the question-by-question report.

## v0.4.0 beta 2 · Chemistry practice

Open `dist/index.html` and choose **Syllabus → Chemistry → Mole concept → Chemistry practice**. Choose a subtopic and a difficulty or try all ten. The 336 shared sets include 3,360 English draft questions. [Coverage, generation methods, review limits and exports](docs/CHEMISTRY.md). The earlier Physics bank remains available.

## v0.4.0 beta 1 · Physics preview

Open `dist/index.html` and choose **Syllabus → Current electricity → Physics practice**. Each mapped Physics topic and subtopic offers 4 Easy, 3 Medium and 3 Hard questions. The 2,790 English drafts use shared sets across exams and await teacher review. See the [coverage, limitations and review export](docs/PHYSICS.md).

## Stable release · Abhyas Nest v0.3.0

[Download the offline ZIP](https://github.com/GaneshRabade27/abhyas-nest/releases/download/v0.3.0/AbhyasNest_v0.3.0.zip) · [Release notes](https://github.com/GaneshRabade27/abhyas-nest/releases/tag/v0.3.0)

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
- `web/` contains the map, practice player, review screens and browser storage.
- `server.js` provides the optional HTTP and SQLite edition.
- `tools/` contains the CLI, browser build and coverage index generator.
- `tests/` and `.github/workflows/test.yml` cover data integrity, the two builds and HTTP behaviour.

## License

The code, original curriculum annotations, artwork and starter questions use the [MIT license](LICENSE). DM Sans and Lucide retain their [font](vendor/DM-Sans-OFL.txt) and [icon](vendor/Lucide-LICENSE.txt) notices. External syllabus documents remain with their respective publishers. Check the license for any imported pack before distributing it.
