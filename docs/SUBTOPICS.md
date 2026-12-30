# Subtopic review for 2027 preparation

## NEET UG study map

Checked on 30 December 2026 against the [NMC syllabus hosted by NTA](https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/01/202601081066816297.pdf). The latest edition verified here is 2026. Treat it as provisional when preparing for 2027.

| Subject | NMC units | PDF pages | Study groups | Study entries |
| --- | ---: | ---: | ---: | ---: |
| Physics | 20 | 4–8 | 33 | 229 |
| Chemistry | 20 | 9–14 | 32 | 236 |
| Biology | 10 | 15–18 | 32 | 207 |
| Total | 50 | 4–18 | 97 | 672 |

The units follow the reference. Abhyas Nest splits the clauses into English study entries and groups related items. These editorial counts imply no exam weighting, question coverage or official endorsement. Independent academic review is pending. Use the PDF page for exact wording. The app keeps the original parent skills and prerequisite suggestions separate.

- Physics Unit 20 includes the 18 experimental activities. The last four are on PDF page 8.
- Chemistry Unit 8 limits integrated equations to zero and first order. Unit 13 specifies six elements for quantitative analysis. Unit 20 excludes insoluble salts.
- Biology Unit 2 follows the [NTA bulletin, syllabus FAQ on PDF page 81](https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/02/202602231394640855.pdf#page=81) for the insect and frog. Plant family names include familiar synonyms. Preserve the brief and introductory scope where indicated.

The NEET list in [neet.json](../data/neet.json) is independent of JEE decisions. Each group records its subject, unit, parent, pages and named entries. Directly corresponding earlier labels share IDs and remain searchable as aliases. The separate NEET comparison below covers all 505 applicable prior labels. Each NEET partial or unresolved label has a dedicated `neetLimit`. Two ambiguous POC labels await clarification. Biology is fully separate from that comparison.

Run `node tools/neet.js NEET-UG-2026.csv` for the source-linked NEET entries. Check the year, subject, page ranges and scope notes against the document before replacing a reference. Keep IDs stable, review the per-unit fixtures in `tests/neet.test.js` and migrate any changed IDs.

## Comparison of the earlier study lists

JEE checked on 29 December 2026. NEET rechecked on 30 December 2026. The input contains 734 English study labels in 99 chapter groups. Some combine multiple concepts. The labels are an independent study aid, with no lecture schedules, instructor details or original course documents. Topic lists do not establish exam scope. The counts below measure matches among the supplied entries, not the fraction of an exam covered.

| Reference | Direct | Partial | Supporting | Not identified | Explicitly excluded | Needs review | Not applicable |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [JEE Main 2027 Paper 1](https://jeemain.nta.nic.in/document/syllabus-2027/) | 289 | 77 | 275 | 91 | 0 | 2 | 0 |
| [JEE Advanced 2026](https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf) | 282 | 101 | 275 | 72 | 2 | 2 | 0 |
| [NEET UG 2026](https://neet.nta.nic.in/document/syllabus-for-neet-ug-2026-examination/) | 226 | 62 | 130 | 85 | 0 | 2 | 229 |

Advanced and NEET use provisional references for 2027. Check [Advanced updates](https://jeeadv.ac.in/syllabus.html) and [NEET updates](https://neet.nta.nic.in/) before adopting new editions. The 229 maths entries do not apply to NEET. The original lists did not include Biology. See the separate NEET study map above.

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
