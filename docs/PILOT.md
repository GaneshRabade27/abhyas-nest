# A small learner pilot

This is a proposed protocol. There are no measured adoption or learning outcomes in this release.

## First learning question

Can a learner go from a completed mock to the next useful practice set without needing someone to interpret the score?

1. Invite a few willing JEE and NEET learners to try the portable HTML file. Keep test data local and use an invented sheet when demonstrating. Ask a subject teacher to review a sample first.
2. Ask a learner to finish a short set, inspect a mistake and find a relevant follow-up topic. Ask them to open its study path, identify the first missing prerequisite and explain why it helps. Then try importing their own de-identified sheet. Note blockers, especially unfamiliar chapter names, CSV problems and unclear explanations.
3. After a day, ask whether the due question appeared and whether they could solve a different problem on the same topic. A remembered answer by itself is weak evidence of understanding.
4. Ask a teacher to add one original question pack. Ask an independent developer to run the report example against their own small CSV without opening the UI.
5. With permission, record only aggregate counts and anonymous feedback. Avoid names, marksheets and raw backups. Never commit personal data.

## What to change first

- If CSV preparation takes longer than the review, build an on-screen manual entry grid or a documented adapter for the relevant format.
- If the dashboard recommends a topic with no matching items, extend the topic vocabulary and have a teacher check a pack.
- If a learner identifies an ambiguous answer, reproduce it by question ID, fix it, add a test and record the correction. Prioritise these issues over new topics.

## Record actual evidence

| Measure | How to record it |
| --- | --- |
| Map usability | Learners who identify the next unfinished prerequisite without assistance divided by those who tried |
| Practice completion | Learners completing the set divided by those who started in the pilot |
| Action after a mock | Learners who identify the priority topic and start a relevant set, with the total who tried |
| Return for review | Learners completing a scheduled review divided by those with a due item |
| Reuse beyond this app | Link to an independent integration, teacher pack, or accepted adapter with permission |
| Maintenance | Dated releases, reproducible issues, fixes, tests and review discussions |

Distinguish observation, self-report, automated tests and sample data. A passing test is evidence of a code path, not of user adoption. Keep counts, periods and denominators together. Do not identify students. A small pilot can uncover usability issues without proving an effect on scores.
