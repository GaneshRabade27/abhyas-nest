# Abhyas Nest

**A practice and mock-review toolkit for JEE Main and NEET UG.** A learner can finish six questions, work through the solutions in English with Marathi notes, and revisit the mistakes on a schedule. A teacher can distribute original questions as JSON. A developer can run the same analysis in another app without deploying the dashboard.

[मराठी मार्गदर्शक](START-HERE-MR.md) · [Data formats & API](docs/API.md) · [Contributing](CONTRIBUTING.md) · [Pilot plan](docs/PILOT.md)

## Try it

- **From the release ZIP** · Extract the folder and open `dist/index.html` in a modern browser. This build includes its fonts, data and scripts. Browser storage may vary for local files. Keep a backup.
- **From source** · Use Node.js 24. No package installation, account, AI service or API key is required. From the project directory run the commands below.

```sh
npm run check
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:3847) and keep the terminal open. You can also run `node server.js` directly. The server binds only to the loopback interface. `PORT` can override 3847.

**First run** · Choose the exam and press Start practice. Submit the set and expand a missed question. Choose a reason and open Mistake book. Try Import mock → Preview example for a five-question demonstration. The example is only recorded if you select Save results. History → View → Delete session removes a saved example and recalculates the queue.

## Two ways to run the same application

| Edition | Processing and persistence | Intended use |
| --- | --- | --- |
| Browser build | In-page grading and localStorage | Use offline or serve one HTML file |
| Local server | Node HTTP API and SQLite in `var/nest.sqlite` | Reuse the engine and keep a local database |

The build script embeds the public JS engine, the question bank and all visual assets. Both editions accept the same v1 JSON backup. Use Data & tools → Export backup before switching between them. Restore replaces both exam histories and imported packs. There is no cloud sync, analytics collector or automatic data migration. Closing an unfinished session discards its answers.

The server uses an opaque, persistent cookie for browser profiles. Clearing the cookie loses the link to that profile. Profiles are for convenience on a trusted machine. Someone with access to the browser or local database can read the study history. The answer key is intentionally available. Do not expose this server to the public internet or use it for proctored exams. Use synthetic data for bug reports.

## What is covered

| Subject | Topics | Questions |
| --- | --- | ---: |
| Physics | Kinematics, current electricity, work and energy, electrostatics | 16 |
| Chemistry | Mole concept, bonding, equilibrium, kinetics | 16 |
| Mathematics | Quadratics, differentiation, matrices, probability | 16 |
| Biology | Cells, inheritance, plant physiology, ecology | 16 |

Each track has 48 single-correct questions. The two tracks share 32 Physics and Chemistry questions and keep separate histories. The starter bank is independently written and awaits subject-expert review. The scope uses selected topics from the official [2026 JEE Main syllabus](https://jeemain.nta.nic.in/document/syllabus-2026/) and [2026 NEET UG syllabus](https://neet.nta.nic.in/document/syllabus-for-neet-ug-2026-examination/). This is an independent practice resource. It does not simulate full papers, numerical-entry questions, exam weighting, official ranks, or cutoffs.

## Use only the engine

```js
import { analyzeMock } from './core/index.js'
const csv = 'subject,topic,status\nPhysics,Kinematics,wrong\nChemistry,Equilibrium,correct'
const { summary, topics } = analyzeMock(csv, 'jee')
console.log(summary.score, topics[0].topic) // 3 Kinematics
```

```sh
node tools/cli.js validate examples/teacher-pack.json
node tools/cli.js analyze examples/mock.csv neet
node examples/report.js examples/mock.csv jee
```

The last command produces a topic report without the question labels or notes. The demo score is 6/20. Current electricity accounts for 10 of the 14 marks below the maximum. The calculation is deterministic and has no dependence on a model or subscription.

## Files

- `core/index.js` provides the standalone ES module for CSV analysis, pack validation, grading, set selection, study state and scheduling.
- `web/` contains the dashboard, MCQ player, review workflow and browser storage adapter.
- `server.js` provides the local API and versioned SQLite profile storage.
- `tools/build.js` creates a self-contained HTML release. `tools/cli.js` exposes the data tools.
- `tests/` provides regression and HTTP integration tests with temporary SQLite data.
- `data/questions.json` stores the starter content. `examples/` includes a teacher pack and mock sheet.
- `.github/workflows/test.yml` runs checks for proposed changes when enabled on GitHub.

## License

The source, original illustration and original question bank are provided under the [MIT license](LICENSE). DM Sans and Lucide retain their [font](vendor/DM-Sans-OFL.txt) and [icon](vendor/Lucide-LICENSE.txt) notices. Check the license on any imported pack before redistributing it.
