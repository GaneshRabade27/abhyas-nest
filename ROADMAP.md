# Abhyas Nest roadmap

[Current project context](PROJECT_CONTEXT.md) · [Released versions](CHANGELOG.md) · [API reference](docs/API.md)

**Released baseline** — [v0.4.0](https://github.com/GaneshRabade27/abhyas-nest/releases/tag/v0.4.0)

**Next milestone** — v0.5.0-beta.1, core SDK and TypeScript

The following milestones are proposed work. The v0.5 goal is for a developer to integrate a practice session into another educational app without running the Abhyas Nest interface or relying on a hosted service.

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

### Implementation sequence

1. Start from current `main` and check for existing SDK work. Add a test that reproduces the baseline above. Keep v0.4 exports working.
2. Add a public SDK entry point, provisionally `abhyas-nest/sdk`. Wrap the existing course, bank, directory and grading modules. Keep Node filesystem and SQLite dependencies outside the browser entry point.
3. Let a caller list exam subjects, find sets, select questions by target ID and difficulty, and submit answers by question ID. Document how the limit works and how invalid filters are reported. Make the exam explicit for shared sets.
4. Return learner-facing questions without keys or solutions by default. Provide worked answers when reviewing an attempt. Offline study assets still contain answer data, so this is suitable for self-study only.
5. Add TypeScript declarations, a minimal Node example and a browser example. Verify the packed artifact from a separate consumer directory to catch missing files, broken imports and incorrect type declarations.

### Acceptance checks

- [ ] The three-question example matches v0.4 IDs, option order and score. One correct, one incorrect and one skipped response score 3 out of 12.
- [ ] The SDK exposes 375 JEE Main, 375 JEE Advanced and 856 NEET UG sets against the v0.4 fixture. Shared content remains exam-specific.
- [ ] Invalid target IDs, repeated question IDs and out-of-track subjects produce clear errors. Biology cannot be selected for JEE and Mathematics cannot be selected for NEET.
- [ ] Equal titles such as **Tangents and normals** resolve to the selected chapter. A learner's retry returns to the original set.
- [ ] A browser example runs offline. A clean JavaScript consumer and a TypeScript type check pass against a local `npm pack` archive.
- [ ] Existing validation, tests, build, previous backups and student review notices still work. Document new commands in the README.

An npm account is unnecessary for local development. Choose the registry name and publishing owner before a public npm release. Keep credentials out of code and chat.

## Later v0.5 milestones

| Milestone | Deliverable | Evidence of completion |
| --- | --- | --- |
| beta.2 | Local REST integration and question access | Extend the existing [v1 API](docs/API.md) with documented discovery and filtering. Test SDK and HTTP results against the same fixtures. Preserve loopback and origin protections. |
| beta.3 | Analytics and planner integration | Use synthetic attempts to compare mistake summaries, review dates and a seven-day plan against the [planner](docs/PLANNER.md). Keep learner data local by default. |
| beta.4 | Embeddable practice widget | Run an accessible, mobile-friendly set inside a small host page. Test keyboard navigation, score events and independent widget instances. |
| beta.5 | Developer playground and guides | Let a developer run working JavaScript and TypeScript examples, inspect responses and reproduce the setup from a clean checkout. |
| v0.5.0 | Release review and distribution | Test the release artifact, document upgrades and review limits, verify the offline app and publish release notes. Treat npm distribution as a separate publishing decision. |

## Beyond v0.5

- **Teacher contribution and verification** remains open. Build on the existing [question pack format](docs/question-pack.schema.json). Track provenance, corrections and independent reviewer decisions.
- **Student pilot and v1.0** depend on real learner feedback. Follow the [pilot plan](docs/PILOT.md) and record evidence of usability, content quality and integration reliability. Keep difficulty estimates separate from measured outcomes.
