# Mathematics practice · v0.4.0 beta 4

Select JEE Main or JEE Advanced, then **Dashboard → Maths practice**. The preview opens at Differentiation. Choose a topic on the map and use **Mathematics practice** under the graph to switch between the whole topic and its subtopics. The practice shortcuts on the graph itself may open the separate starter bank.

## Coverage

| Syllabus map | Topics | Subtopics | Sets | Easy | Medium | Hard | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| JEE Main | 21 | 53 | 74 | 296 | 222 | 222 | 740 |
| JEE Advanced | 22 | 81 | 103 | 412 | 309 | 309 | 1,030 |
| Distinct across both | 22 | 89 | 111 | 444 | 333 | 333 | 1,110 |

The maps share 66 sets. The remaining 8 are Main only and 37 are Advanced only. Both tracks share question IDs where a target is the same. Inverse functions has a different parent on the two maps. The conics selector distinguishes the three curves that each have a tangents and normals entry. NEET UG has no Mathematics path.

Counts cover the app's [existing mapped topics and directly matched subtopics](SUBTOPICS.md), using the JEE Main 2027 and JEE Advanced 2026 references. They measure set coverage. A broad topic can contain more skills than a single set tests. The earlier 64 starter items remain separate.

## How a set works

Each target has an English scenario with four quantities depending on an integer and a separate final problem. Items 1–9 reuse the scenario and recurring question formats. Each can be answered on its own.

- **Easy, 4 questions.** Evaluate three quantities and recover a missing input.
- **Medium, 3 questions.** Calculate a further quantity and solve two inverse problems requiring substitution.
- **Hard, 3 questions.** Recover an input from a sum, intersect two constraints before adding results, and solve an individually written problem.

Each question has four choices and one answer. The app shuffles the visible choices. The fixed option order in the reports and API makes review reproducible. Use question IDs and answer text when reporting issues. The app uses the existing +4, −1 and 0 practice scores. Official exam formats vary. Difficulty estimates have not been calibrated with students.

## AI review and its limits

All 1,110 items received an AI review and passed the implemented checks. Teacher review is pending. The automated check parses the displayed inputs or constraints for 999 items and uses separate reference calculations. It tests all six allowed input values for each of the 444 quantity definitions, covering 2,664 evaluations. It checks uniqueness where one input must be reconstructed, verifies the eligible sets for constraint problems and compares each computed result with all four choices, the stored key and the solution's final answer.

The 111 last questions have individual cross-checks in `tools/maths-reference.js`. These include enumeration, geometric and algebraic identities and numerical estimates for some calculus problems. Numerical agreement supports the worked solution but does not prove it. Some cross-checks use the same mathematical identity or assumptions as the generator. The checks do not independently parse every word, establish that each distractor is pedagogically useful or certify exam-level difficulty. Human reviewers should solve the problems and flag alternative interpretations before endorsement.

## Reproduce the review

Run from the repository root with Node 22.13 or later.

```sh
npm run check
npm test
npm run build
node tools/verify-maths.js > AbhyasNest-Maths-AI-Review.csv
node tools/verify-maths.js --json > maths-review.json
node tools/review-report.js --maths > AbhyasNest-Maths-AI-Review.html
```

The HTML report supports exam, level, topic and question ID filters. The CSV has the worked solution, verification method, reference value and blank teacher feedback fields. Editing a report does not approve content in the app. The original Physics and Chemistry reports remain available through `node tools/verify-practice.js` and `node tools/review-report.js` without the Maths flag.

For changes, edit `core/maths-data.js` and review the corresponding independent calculation. Repeat the checks, review any changed items and preserve saved answers before updating the content snapshot. The readable formula steps use the source of each simple numeric function. Keep the standard unminified build when distributing the offline HTML.
