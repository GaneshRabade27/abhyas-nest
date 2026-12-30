# Chemistry practice • v0.4.0 beta 3

The [AI review](AI-REVIEW.md) includes all 3,360 Chemistry drafts. Teacher review is pending.

Choose your exam, open Syllabus, select Chemistry and click a topic. Below the prerequisite graph, choose a whole topic or a subtopic in **Chemistry practice**. Select Easy (4), Medium (3), Hard (3) or All (10). The smaller practice button above the graph opens the starter questions. The Dashboard also links to Chemistry practice.

Each Chemistry question is an English single-answer draft. Each attempt uses +4, −1 or 0. This scoring model is for practice. In particular, JEE Advanced uses other question formats too. The answers and explanations are visible to anyone with the data.

## Scope

| Map | Whole topics | Subtopics | Sets |
| --- | ---: | ---: | ---: |
| JEE Main | 32 | 132 | 164 |
| JEE Advanced | 40 | 119 | 159 |
| NEET UG | 32 | 236 | 268 |
| Distinct across maps | 42 | 294 | 336 |

The bank covers the targets attached to the existing exam maps. Shared IDs reuse a set, even when two exams place it under different parents. This is a count of app targets. It does not measure coverage of every fact within a broad label or establish academic quality. Consult the syllabus references in the app for each exam and reference year.

## How to review the bank

The bank has 1,344 Easy, 1,008 Medium and 1,008 Hard items. The 260 concept sets use six associations each for recall, correcting records, ordered matches and multi-statement questions. The 76 calculation sets reuse numerical structures with worked rules and comparisons. A separate applied problem replaces the last Hard question in all 42 whole topics and 33 subtopics. Some facts recur within a set. The labels are provisional estimates of the reasoning required. They have not been calibrated against student results.

Run the following commands from the project root using Node 22.13 or newer.

```sh
node tools/chemistry-export.js > chemistry.csv
node tools/chemistry-export.js --json > chemistry.json
npm run check
npm test
npm run build
```

The CSV shows the fixed option order for review. The student view shuffles choices. Refer to the question ID and answer text when discussing errors. The JSON export includes all targets, exam-specific paths, questions and zero-based keys. It is a developer dataset, already included in the app. The small custom-pack importer has a separate schema and size limit.

Reviewers should independently solve each problem, flag alternate interpretations and verify the units, answer, scope, difficulty, and quality of distractors. Mark comments in a working copy of the CSV. Editing this sheet does not approve questions in the app. No teacher approval is implied by the automated checks.

Edit facts, equations and applied cases in `core/chemistry-data.js`. The deterministic generator and exam index live in `core/chemistry.js`. Preserve option order and identifiers for historical sessions. Version a question ID if a correction changes the meaning of a stored answer. Back up learner data before switching builds.

The [NCERT qualitative analysis manual](https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/chemistry/lelm107.pdf) is a useful reference for checking ion identification examples. These exercises are for written practice.
