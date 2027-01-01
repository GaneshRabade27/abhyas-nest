# Abhyas Nest roadmap

[Current project context](PROJECT_CONTEXT.md) · [Released versions](CHANGELOG.md) · [API reference](docs/API.md)

**Released baseline** — [v0.4.0](https://github.com/GaneshRabade27/abhyas-nest/releases/tag/v0.4.0)

**Development snapshot** — [v0.5.0-beta.3, analytics and planner integration](docs/SDK.md#practice-analytics)

**Next proposed milestone** — v0.5.0-beta.4, embeddable practice widget

The v0.5 goal is for a developer to integrate a practice session into another educational app without running the Abhyas Nest interface or relying on a hosted service.

## Beta 1 core SDK and TypeScript

**First integration** — A small JavaScript app selects NEET UG, finds Current electricity, requests its three Hard questions, grades answers and displays a score. It works offline. A TypeScript developer gets the same behaviour and usable type information.

### Working v0.4 baseline

Run this example from the repository root with Node.js 22.13 or later. It uses the existing package self-reference. The simulated answers deliberately use the canonical keys to test grading.

```sh
node --input-type=module <<'JS'
import { courses } from 'abhyas-nest/courses'
import { makePhysicsBank } from 'abhyas-nest/physics'
import { grade, summarize } from 'abhyas-nest'

const physics = makePhysicsBank(courses)
const target = physics.index.get('current')
if (!target?.paths.neet) throw new Error('Missing NEET target')
const hard = target.questions.filter(q => q.difficulty === 'Hard')
const answers = hard.map(q => ({ id: q.id, answer: q.key }))
const result = summarize(grade([], 'neet', answers, physics))
console.log(hard.map(q => q.id), result.score, result.max)
JS
```

Expected IDs are `p04-current-08`, `p04-current-09` and `p04-current-10`. Expected score is 12 out of 12. Use this as the first parity test. Real learner answers come from their chosen options.

### Beta 1 implementation

The [public entry point](core/sdk.js) wraps the existing modules and has [TypeScript declarations](core/sdk.d.ts). Use the [SDK guide](docs/SDK.md) to run the [JavaScript](examples/sdk.js), [TypeScript](examples/sdk.ts) and [browser](examples/sdk-browser.html) examples. Keep the answer data limitation visible to integrators. The demo supports self-study.

Run `npm run check`, `npm test`, `npm run build` and `npm run test:pack`. The [SDK tests](tests/sdk.test.js) compare every exam path with the v0.4 modules. The [package check](tools/test-package.js) uses an isolated consumer. For the browser check, disconnect from the network, open `dist/sdk-example.html`, choose the first option twice, leave the last question blank and submit. Check the score and solutions, then retry.

### Acceptance checks

- [x] The three-question example matches v0.4 IDs, option order and score. One correct, one incorrect and one skipped response score 3 out of 12.
- [x] The SDK exposes 375 JEE Main, 375 JEE Advanced and 856 NEET UG sets against the v0.4 fixture. Shared content remains exam-specific.
- [x] Invalid target IDs, repeated question IDs and out-of-track subjects produce clear errors. Biology cannot be selected for JEE and Mathematics cannot be selected for NEET.
- [x] Equal titles such as **Tangents and normals** resolve to the selected chapter. A learner's retry returns to the original set.
- [x] A browser example runs offline. A clean JavaScript consumer and a TypeScript type check pass against a local `npm pack` archive.
- [x] Existing validation, tests, build, previous backups and student review notices still work. Document new commands in the README.

An npm account is unnecessary for local development. Choose the registry name and publishing owner before a public npm release. Keep credentials out of code and chat.

## Beta 2 local REST integration and question access

The [practice API](docs/API.md#local-practice-api) uses the beta 1 SDK on the existing local Node server. Run `npm start`, then `npm run example:rest` from another terminal. The [client](examples/practice-client.js) and [OpenAPI document](docs/practice.openapi.json) cover a complete self-study session.

### Beta 2 acceptance checks

- [x] Discover all three tracks, search and page through sets, select by subject, target ID and difficulty, and retrieve one question with its original set.
- [x] Compare every exam-scoped set and its learner questions with the SDK. Keep keys and worked solutions out of these responses.
- [x] Verify the same 3/12 and 12/12 NEET attempts over HTTP, through the SDK and with the existing grade route.
- [x] Reject invalid filters, repeated question IDs and out-of-track IDs. Preserve loopback, host and origin checks, JSON limits, private profiles and v1 behaviour.
- [x] Run the [HTTP tests](tests/practice-api.test.js) and verify the installed server and example client from the local archive with `npm run test:pack`.

## Beta 3 analytics and planner integration

The [SDK](docs/SDK.md#practice-analytics) and [local HTTP route](docs/API.md#practice-analytics) accept the same timestamped practice responses. Run `npm run example:analytics` or try the offline example after `npm run build`.

### Beta 3 acceptance checks

- [x] Use synthetic attempts on all tracks to [compare mistake summaries, review dates and the full week](tests/analytics.test.js) with the existing engine.
- [x] Verify 7-day and 30-day comparisons, India day boundaries, early retries, the 1/3/7-day schedule, checked skills, rest days and study budgets.
- [x] Regrade raw choices, preserve question IDs and keep analysis local without storing requests or changing a learner profile.
- [x] Compare SDK and HTTP output, check TypeScript and test the offline page on desktop and narrow screens.

## Later v0.5 milestones

| Milestone | Deliverable | Evidence of completion |
| --- | --- | --- |
| beta.4 | Embeddable practice widget | Run an accessible, mobile-friendly set inside a small host page. Test keyboard navigation, score events and independent widget instances. |
| beta.5 | Developer playground and guides | Let a developer run working JavaScript and TypeScript examples, inspect responses and reproduce the setup from a clean checkout. |
| v0.5.0 | Release review and distribution | Test the release artifact, document upgrades and review limits, verify the offline app and publish release notes. Treat npm distribution as a separate publishing decision. |

## Beyond v0.5

- **Teacher contribution and verification** remains open. Build on the existing [question pack format](docs/question-pack.schema.json). Track provenance, corrections and independent reviewer decisions.
- **Student pilot and v1.0** depend on real learner feedback. Follow the [pilot plan](docs/PILOT.md) and record evidence of usability, content quality and integration reliability. Keep difficulty estimates separate from measured outcomes.
