# Subtopic review for 2027 preparation

Checked on 29 December 2026. The input contains 734 English study labels in 99 chapter groups. Some combine multiple concepts. The labels are an independent study aid, with no lecture schedules, instructor details or original course documents. Topic lists do not establish exam scope. The counts below measure matches among the supplied entries, not the fraction of an exam covered.

| Reference | Direct | Partial | Supporting | Not identified | Explicitly excluded | Needs review | Not applicable |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [JEE Main 2027 Paper 1](https://jeemain.nta.nic.in/document/syllabus-2027/) | 289 | 77 | 275 | 91 | 0 | 2 | 0 |
| [JEE Advanced 2026](https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf) | 282 | 101 | 275 | 72 | 2 | 2 | 0 |
| [NEET UG 2026](https://neet.nta.nic.in/document/syllabus-for-neet-ug-2026-examination/) | 240 | 59 | 139 | 65 | 0 | 2 | 229 |

Advanced and NEET use provisional references for 2027. Check [Advanced updates](https://jeeadv.ac.in/syllabus.html) and [NEET updates](https://neet.nta.nic.in/) before adopting new editions. The 229 maths entries do not apply to NEET. The supplied material contains no Biology. Existing Biology nodes and goals remain available.

## Read a decision

- **Direct match** means the reference names the concept or a clear equivalent. Only these rows appear as new study targets. Observe the stated limits for the section.
- **Partial match** means only a subset is supported. Read the note and check the cited section before adapting it.
- **Supporting material** means a technique, example or background concept that can help with the linked section. Its presence is an editorial judgement.
- **Not identified** means no clear scope match in the given subject. Absence of a label does not prove exclusion.
- **Explicitly excluded** applies to assignments of R/S and E/Z configurations in Advanced 2026. Other stereochemistry has its own limits.
- **Needs review** identifies two occurrences of POC whose meaning could not be established from the accompanying text.

The relevant pages are one-based PDF pages, including cover material. A link locates the primary subject section, which can span several pages. Section numbers for Advanced follow the order in the app. Supporting rows link to context only. The classifications and learning paths are independent interpretations and await academic review.

## Maintain the data

Use the source records in [subtopics.json](../data/subtopics.json). IDs are stable. Preserve them across reordering. Each exam decision is a status with an optional colon followed by a syllabus node ID. A node is required for direct, partial, related and excluded rows. A scope limit is required for partial, review and excluded rows. A later change to a direct match needs a migration for saved checks and planner targets. Do not silently repurpose IDs.

Run `node tools/scope.js SubtopicReview.csv` to generate one row per supplied entry with a comparison across exams. Before changing a source year, compare all affected labels and PDF sections, update the reference table, rerun the checks and rebuild the portable app.
