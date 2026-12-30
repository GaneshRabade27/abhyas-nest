# Physics and Chemistry question review

This AI pass covers the 6,150 questions in the beta 3 subject banks. Teacher review is pending. The independent 64-question starter pack and any personal imports are outside the count. Each of the 615 mapped sets contains 4 Easy, 3 Medium and 3 Hard items. Shared sets count once across the three exam maps.

## Changes from beta 2

| Subject | Checked | Keyed answer text or value changed | Other choices changed | Only question or explanation edited | Unchanged |
| --- | ---: | ---: | ---: | ---: | ---: |
| Physics | 2,790 | 24 | 0 | 226 | 2,540 |
| Chemistry | 3,360 | 25 | 32 | 276 | 3,027 |
| Total | 6,150 | 49 | 32 | 502 | 5,567 |

The columns classify each item once. A change to the answer text can reflect a revised question, a change of units or a more precise term. There are 583 edits across 63 sets. This count includes clarifications. All 6,150 correct option indices in the stored bank stayed in their original positions. The app shuffles options on screen.

### Examples to inspect

- **p04-t13-02-03** asks for the ratio of equilibrium temperatures. The Celsius readings are 65 and 56. On the absolute scale the ratio is 329.15 / 338.15 ≈ 0.973385. The old solution divided the Celsius readings.
- **p04-t23-06-01** now specifies that a dielectric with relative permittivity 3 fills the gap. The answer for the given plates changes from 354 pF for the empty capacitor to 1,062 pF after insertion.
- **t72-02** asks for an equilibrium concentration with Kc = [C] / ([A]²[B]) for 2A + B ⇌ C. Earlier items under this target computed a reaction rate.
- **t87-09** now lists all six substances before asking for an acidity rank. **t98-01** addresses physical properties of amines, including hydrogen bonding and solubility.

## What was checked

| Check | Physics | Chemistry | Method |
| --- | ---: | ---: | --- |
| Numerical re-solve | 2,690 | 739 | Parse the displayed inputs. Use separately implemented reference calculations for 345 models. Check the answer and 10,783 intermediate substitutions across the solutions. |
| Concept and option review | 90 | 2,546 | Review shared associations, then reconstruct the required match, sequence or statement count from the question. Check the keyed option and the relevant solution pairs. |
| Individual circuit analysis | 10 | 0 | Independently work out the circuit quantity or rule. |
| Applied case | 0 | 75 | Use a separate answer and short derivation for each case. |

For every question the checker requires one matching choice, four distinct options, a unique ID and prompt, a solution, the intended difficulty mix and valid grading on all assigned exam paths. The numerical tests allow for the displayed rounding. Inverse problems that combine trials use the documented input grid in `tools/review-formulas.js`. The separate reference functions use JavaScript math conventions with π as `pi` and μ₀ approximated as `mu` where indicated.

**Limits.** Concept checks reuse the AI-reviewed fact tables that generate the questions. A mistaken premise can therefore survive a consistency test. External checks focused on selected issues. This pass does not include an independent textbook citation for each answer, human approval, proof of complete syllabus coverage or measured difficulty. Many items share templates. A reviewer should check scientific assumptions, possible alternate readings and exam suitability before endorsement.

## Reproduce and review

Run from the project root with Node 22.13 or later.

```sh
npm run check
npm test
node tools/verify-practice.js > AbhyasNest-AI-Review.csv
node tools/review-report.js > AbhyasNest-AI-Review.html
npm run build
```

The offline HTML report opens on the 49 answer changes. Choose **All questions** to search the full bank and open any revised entry to see both versions. In the CSV, filter **Change from beta 2** for **Answer text or value** to start with the 49 changed answers. The CSV includes the correct option in the fixed export order, solution, check method, evidence and prior fields for edited items. Use the question ID when reporting a problem. Reviewer columns are blank. A spreadsheet edit does not update the app or imply approval.

The tests pin both the reviewed bank and the reconstructed beta 2 data. Recheck affected questions and previous results before updating the snapshots. New attempts use the current edition. For earlier attempts, the history view preserves the old question and selected answer and displays the revised solution. See [API details](API.md).

## Selected references consulted

- [OpenStax, Capacitor with a Dielectric](https://openstax.org/books/university-physics-volume-2/pages/8-4-capacitor-with-a-dielectric)
- [NCERT, Physics laboratory manual, Class XI](https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm107.pdf#page=11)
- [NIST, fundamental physical constants](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)
- [NCERT, Equilibrium](https://ncert.nic.in/textbook/pdf/kech106.pdf)
- [OpenStax, Structure and Properties of Amines](https://openstax.org/books/organic-chemistry/pages/24-2-structure-and-properties-of-amines)
- [OpenStax, Lewis Acids and Bases](https://openstax.org/books/organic-chemistry/pages/2-11-acids-and-bases-the-lewis-definition)
- [NCERT, Qualitative Analysis](https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/chemistry/lelm107.pdf)
