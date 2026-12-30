# NEET UG Biology practice

Choose **NEET UG → Dashboard → Botany practice** or **Zoology practice**. The shortcuts open flowering plant reproduction and human reproduction. The chapter picker covers all 32 chapters. Under **Topic or subtopic**, choose a set and start a level or all ten questions. The app shows a lecture number where the set corresponds to a planner entry.

## Coverage

| Practice branch | Topics | Subtopics | Planner extras | Easy | Medium | Hard | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Botany | 17 | 112 | 43 | 688 | 516 | 516 | 1,720 |
| Zoology | 15 | 95 | 44 | 616 | 462 | 462 | 1,540 |
| Total | 32 | 207 | 87 | 1,304 | 978 | 978 | 3,260 |

The [NEET study map](SUBTOPICS.md) groups the Biology content on pages 15–18 of the 2026 reference into 32 topics and 207 entries. Those 239 sets contain 2,390 questions. The 2027 lecture planners supplied topic names and sequencing only. Another 87 sets with 870 questions cover finer distinctions and extensions. These appear as **Planner extra** and leave syllabus progress, prerequisites and the official source mapping unchanged. Some revisit material within a broader syllabus entry. Coverage counts describe the app's organisation and carry no prediction about the exam.

The 62 Botany and 63 Zoology lecture numbers are local to their respective planners. Consecutive lectures on the same material share sets. A lecture that spans several distinct concepts can point to multiple sets. Shared subjects are assigned to a single navigation branch. For example, genetics is under Botany, while evolution is under Zoology. The PDFs and their original content are not bundled.

| Branch | Lecture numbers | Chapter |
| --- | --- | --- |
| Botany | 1–12 | Flowering plant reproduction |
| Botany | 13–30 | Genetics and inheritance |
| Botany | 31–48 | Molecular inheritance |
| Botany | 49–51 | Useful microbes |
| Botany | 52–56 | Populations and interactions |
| Botany | 57–59 | Ecology |
| Botany | 60–62 | Biodiversity and conservation |
| Zoology | 1–15 | Human reproduction |
| Zoology | 16–23 | Reproductive health |
| Zoology | 24–35 | Human health and disease |
| Zoology | 36–45 | Biotechnology principles |
| Zoology | 46–51 | Biotechnology applications |
| Zoology | 52–63 | Evolution |

## What was reviewed

Each set uses five concept associations. Four Easy items test recall in both directions. Three Medium items ask for the best pairing, a correction and an ordered match. Two Hard items combine four or five associations. A final Hard item asks students to interpret a separate situation or observation. The levels are estimates. The original English items are designed for revision. Repeated formats and related concepts within a set make them less suitable for estimating an exam score.

- AI review covered the concept associations, scenario reasoning and intended answers. A draft key for a larval notochord example was corrected to Chordata. The test suite protects the corrected key.
- For 2,934 exercises, a separate checker reads the rendered prompts and choices against the same 1,630 concept associations, then checks the answer index and solution. Shared errors can survive this process.
- For 326 application questions, the checker compares the offered answer with a saved answer label. This catches drift in choice order or the selected concept. It cannot independently infer biological truth from a paragraph.
- The app and CSV keep teacher review pending. The checks cannot rule out alternate interpretations, errors or misjudged difficulty. A teacher can record decisions in the CSV using the question ID, reviewer and comments columns. Classroom calibration is pending.
- Health topics are classroom examples. Biotechnology questions focus on concepts, terminology, applications and ethics.

## Reproduce the bank and reports

Use Node.js 22.13 or later. The CSV has one row per question in canonical option order. The app shuffles display choices while preserving their stable grading indices.

```sh
npm run check
npm test
npm run build
node tools/verify-biology.js > biology.csv
node tools/review-report.js --biology > biology.html
```

The HTML report can filter by branch, level, set type or case, and search by question ID or text. The source tables are in [biology-data.js](../core/biology-data.js) and [biology-cases.js](../core/biology-cases.js). The [checker](../tools/verify-biology.js) and [scenario answer list](../tools/biology-reference.js) are reproducible offline.

## Reference points

The syllabus map and a selection of scientific references informed the checks. Individual questions have no claim of external endorsement.

- [NTA NEET UG 2026 syllabus](https://neet.nta.nic.in/document/syllabus-for-neet-ug-2026-examination/) and the [app's scope notes](SUBTOPICS.md)
- NCERT [Animal Kingdom](https://ncert.nic.in/textbook/pdf/kebo104.pdf) and [Biology XII](https://ncert.nic.in/textbook.php?lebo1=2-12)
- NHGRI [X inactivation](https://www.genome.gov/genetics-glossary/Lyonization) and NCBI [isogeneic transplantation](https://www.ncbi.nlm.nih.gov/mesh/68014185)
- WHO [infertility](https://www.who.int/news-room/fact-sheets/detail/infertility), [HIV and AIDS](https://www.who.int/news-room/questions-and-answers/item/HIV-AIDS) and [dengue](https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue)
- NIDDK [diabetes insipidus](https://www.niddk.nih.gov/health-information/kidney-disease/diabetes-insipidus) and Conservation International [hotspot criteria](https://www.conservation.org/learning/biodiversity-hotspots)
