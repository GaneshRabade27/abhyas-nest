# Abhyas Nest project context

Abhyas Nest is an MIT-licensed, English-language study app and collection of reusable education modules for JEE Main Paper 1, JEE Advanced and NEET UG. The goal is to let students practise offline, learn from mistakes and plan revision, and to help other educational apps reuse the same material.

[Live app](https://ganeshrabade27.github.io/abhyas-nest/) · [v0.4.0 release](https://github.com/GaneshRabade27/abhyas-nest/releases/tag/v0.4.0) · [Next milestone](ROADMAP.md) · [Student guide](START-HERE.md)

## Start here

The live student app is **v0.4.0**. This development branch adds **v0.5.0-beta.3**, with [analytics and planning](docs/SDK.md#practice-analytics) in the SDK and [local API](docs/API.md#practice-analytics). Before making changes, compare the current branch, [package version and exports](package.json), [changelog](CHANGELOG.md) and open pull requests. The next proposed milestone is [beta 4 embeddable practice widget](ROADMAP.md#later-v05-milestones).

| Version | Scope |
| --- | --- |
| v0.1 | Initial 64-question pack, CSV mock analysis, scheduled reviews, CLI and offline browser build |
| v0.2 | Three exam maps, study paths, prerequisite graph, progress and reusable exports |
| v0.3 | Seven-day planner, mistake analysis and syllabus comparison |
| [v0.4.0](https://github.com/GaneshRabade27/abhyas-nest/pull/2) | Four subject banks, search, exact-set retries, grading and review reports |
| v0.5.0-beta.1 | Offline practice SDK, typed consumers, worked review and exact-set retries |
| v0.5.0-beta.2 | Local practice discovery, filtering, question lookup and worked grading |
| v0.5.0-beta.3 | Local attempt analysis, review dates and seven-day planning |

## What a learner can practise

| Subject | Sets | Questions | Available to |
| --- | ---: | ---: | --- |
| [Physics](docs/PHYSICS.md) | 279 | 2,790 | All tracks |
| [Chemistry](docs/CHEMISTRY.md) | 336 | 3,360 | All tracks |
| [Mathematics](docs/MATHEMATICS.md) | 111 | 1,110 | Both JEE tracks |
| [Biology](docs/BIOLOGY.md) | 326 | 3,260 | NEET UG |
| **Distinct total** | **1,052** | **10,520** | |

Every subject set has 4 Easy, 3 Medium and 3 Hard questions. Tracks share content. JEE Main and JEE Advanced each offer 375 sets, and NEET UG offers 856. The 64 starter questions and user-imported packs are separate. Mixed practice draws from that separate pool.

Biology includes 1,720 Botany and 1,540 Zoology questions. Its 87 planner extras stay separate from 32 mapped topics and 207 mapped subtopics. Lecture planners supply topic labels and sequence only. Keep private PDFs and personal learner records out of the repository.

The [scope notes](docs/SUBTOPICS.md) describe the sources used for 2027 preparation. JEE Main uses 2027. Advanced and NEET UG use 2026 provisionally. Preserve source years, scope limits and the distinction between editorial study groupings and official requirements.

## Where to work

| Task | Entry points |
| --- | --- |
| Load curriculum and traverse prerequisites | [Catalog](core/catalog.js), [syllabus](core/syllabus.js), [subtopics](core/subtopics.js) and `data/` |
| Generate exam-specific sets | [Physics](core/physics.js), [Chemistry](core/chemistry.js), [Mathematics](core/maths.js), [Biology](core/biology.js) |
| Resolve search results and repeat attempts | [Practice directory](core/practice.js) and [earlier editions](core/previous-editions.js) |
| Grade, validate backups and schedule reviews | [Core engine](core/index.js) and [planner](core/planner.js) |
| Edit the student experience | [Web app](web/app.js), [map](web/map.js) and [planner UI](web/plan.js) |
| Use the practice SDK | [SDK](core/sdk.js), [types](core/sdk.d.ts), [guide](docs/SDK.md) and [package check](tools/test-package.js) |
| Run integrations | [Local API](docs/API.md), [server](server.js), [practice routes](server/practice.js) and [example](examples/practice-client.js) |
| Analyse timestamped practice | [Analytics](core/analytics.js), [planner rules](docs/PLANNER.md) and [example](examples/analytics.js) |
| Share generated banks | [Practice data](core/practice-data.js) supplies the SDK, build tools and server |
| Rebuild the standalone app | [Build script](tools/build.js) generates `dist/index.html` from source |

GitHub Pages serves the standalone HTML from `gh-pages`. The Node server runs separately on loopback and stores profiles in SQLite. The offline app uses browser storage. A move between them can require an exported backup. No account, paid hosting or cloud sync is required for local practice.

## Compatibility and review

- Use exam IDs `jee`, `advanced` and `neet`. Resolve a practice set by exam, subject and target ID. Titles can repeat. Resolve a retry by exam and question ID.
- Preserve existing question IDs, canonical option positions, saved grades and v1 backup compatibility. The UI shuffles display order. Grading uses zero-based canonical indexes and `null` for a skip. A correct answer earns 4, a wrong answer loses 1, and a skip earns 0. This is a practice score.
- Keep the student interface, content, examples and documentation in English. Show **AI Reviewed · Teacher Review Pending** once in the subject practice panel. Keep the notice out of individual questions and results.
- AI-assisted checks cover all four subject banks. Some checks share concept tables with the generator. Difficulty calibration, independent academic verification and a teacher contribution and sign-off workflow are still open. See [review notes](docs/AI-REVIEW.md) and [contribution guidance](CONTRIBUTING.md).
- Use real, documented integrations and pilot feedback when reporting adoption. [The pilot plan](docs/PILOT.md) describes proposed evaluation.

## Reproduce the baseline

Use Node.js 22.13 or later. Core checks and builds have no install step. From the repository root, run the following commands.

```sh
npm run check
npm test
npm run build
npm run example:sdk
npm run example:analytics
npm run test:pack
```

The SDK and REST tests cover exam-specific paths, worked grading and profile isolation. The package check runs the installed server on a temporary loopback port, compares its client output with the SDK and may fetch TypeScript 5.9.3. To try HTTP manually, run `npm start` and then `npm run example:rest` in a second terminal.

Open `dist/sdk-example.html` for the standalone integration example. CI runs on Node 22 and 24. Open `dist/index.html` offline, or use `npm start` and visit [the local app](http://127.0.0.1:3847). Check the current suite and release assets again when preparing a new version.
