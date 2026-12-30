# Physics practice · v0.4.0 beta 3

The [AI review](AI-REVIEW.md) includes all 2,790 Physics drafts. Teacher review is pending.

## Try a set

1. Open `dist/index.html` in a modern browser, or use `npm start` and open the local address.
2. Choose an exam and **Syllabus → Current electricity → Physics practice**. Look below the prerequisite graph.
3. Select **Combinations of resistors** or **Whole topic**. Choose Easy (4), Medium (3), Hard (3) or All (10).
4. Submit the session to read solutions. Review missed items in the mistake book. The picker counts distinct answered questions for this exam and excludes skips.

Keep a backup from the previous version before trying the beta. Returning to v0.3 requires the earlier backup because that release cannot grade beta question IDs.

## Scope

| Exam map | Whole topics | Subtopic entries | Questions available |
| --- | ---: | ---: | ---: |
| JEE Main | 33 | 104 | 1,370 |
| JEE Advanced | 31 | 82 | 1,130 |
| NEET UG | 33 | 229 | 2,620 |
| Distinct sets across tracks | 33 | 246 | 2,790 |

The tracks share matching sets. The two X-ray entries address separate contexts in atomic physics and electromagnetic waves. The exam columns in the review sheet preserve each topic path. Counts cover the [existing study map](SUBTOPICS.md), with the same dates and limitations. Broad topics have a representative exercise set. This count does not imply coverage of every possible skill within a label.

All 2,790 English single-answer questions are AI-generated drafts. Of the 279 sets, 269 use two-input numerical models with recurring question formats. Nine use concept matching. Ten individual circuit questions form the resistor set. Difficulty estimates are provisional. Easy exercises emphasise direct use, Medium exercises add comparisons and error correction, and Hard exercises combine observations, bounds or calibration. Some related sets use similar reasoning. No claim is made of past-paper provenance, independent academic verification or exam-equivalent difficulty. JEE Advanced practice uses the same simplified scoring as the starter bank.

## Teacher review

From the repository root, generate a UTF-8 CSV with one row per question.

```sh
node tools/physics-export.js > physics-review.csv
```

Filter by the exam path, target ID and level. Blank exam columns mean the mapping excludes the question. Check the scope, units, assumptions, physical plausibility, unique correct choice, explanation and estimated level. Use the question ID, reviewer and comments columns to report changes. Keys refer to the fixed order in the CSV. The app shuffles options, so compare answer text.

A spreadsheet edit does not change the app. This is a review export only. No teacher sign-off workflow is included in this beta. For a correction, update the corresponding model, concept or individual question in `core/physics-models.js` or `core/physics-concepts.js`, regenerate the build and review all affected rows. Preserve IDs and option positions for compatible edits. Use new IDs and provide a history migration if changing answer meaning.

## Implementation and checks

The bank is generated locally from the selected course maps. The 64-question starter bank and imported teacher packs stay separate. Use `makePhysicsBank(courses)` from `core/physics.js` with `courses` from `core/catalog.js`. Pass its result as the fourth argument to `grade` and the third argument to `validateState` for profiles containing draft attempts.

Run `npm run check`, `npm test` and `npm run build`. Tests check map membership, counts, uniqueness, traceable keys, sampled model behaviour, arithmetic against displayed inputs, representative physical conversions, grading and restore. Calculations using a shared model can reproduce an incorrect physical assumption. Independent teacher review remains essential.
