# Study planner and mistake analysis

The planner works without a network connection or paid model. It is a study suggestion based on the learner's saved work. No ranks, percentile estimates or predictions are generated.

## Test the example

Import [mock.csv](../examples/mock.csv) for JEE Main and save the preview. Open **Planner**. With a new profile and the default 45-minute budget, today's first two blocks group the misses from the paper by topic.

| Topic | Questions to redo | Gap to full marks | Why |
| --- | --- | ---: | --- |
| Current electricity | Q1 and Q5 | 10 | One calculation error and one conceptual error |
| Work, energy and power | Q3 | 4 | One skipped question tagged Time pressure |

The score is 6/20. Accuracy is 50% over four attempted questions. Both electricity errors belong to a single session. A second session with a miss on this topic would flag it as a repeat topic. Times for Q1 and Q5 were 110 and 94 seconds, giving a median of 102 seconds.

## Interpreting the report

- Pick the last 7 or 30 calendar days in India, including today. Accuracy is correct divided by attempted. The change compares rounded accuracies in percentage points against the preceding period of equal length. A dash denotes no attempts.
- A wrong answer accounts for 5 marks of the gap to a perfect practice score and a skip for 4. The report includes completed retries as separate attempts. Revising a mock item removes it from the queue while preserving its historical result.
- Topic grouping uses subject plus the trimmed, case-insensitive topic name. Select a reason in question review to improve the feedback. Untagged answers stay unlabelled. Missing and zero durations are excluded from the median.
- **Open latest miss** opens the session containing the most recent miss. When a unique syllabus match exists, the report can also open the first unfinished prerequisite. Unmatched topics remain available for manual review.

## How the week is built

Each exam has independent settings. A day can have 15 to 180 minutes in 15-minute blocks. The default is 45 minutes on all seven days. Plan time is an estimate. Use **Edit plan** to choose rest days and a target topic. The plan covers today and the next six days. It recalculates when opened, after a saved change or after reviewing questions.

1. Schedule due reviews first, starting on the earliest available day on or after the due date. A block groups up to five questions with the same subject and topic. Mock batches stay within a single paper. Unscheduled reviews remain in the mistake book.
2. Place the unfinished prerequisites for the target in study order, followed by the target if unfinished.
3. Consider up to three topics from the last 30 days, ranked by marks missed plus three priority points per additional session with a miss. These points are a scheduling heuristic only. Use a matched topic's first incomplete prerequisite and a suggested correction exercise.
4. Rotate subjects and prefer partially studied material that fits the prerequisite sequence. A fully checked syllabus can lead to a short mixed practice suggestion. There is no obligation to fill every minute.
5. Upcoming days are projections. The learner marks blocks for today. A quiz submitted on the same day from the planner records the block automatically. **Undo** removes the block record only. A recorded block never changes a grade or awards syllabus mastery. Update the syllabus checklist and use **Mark revised** separately for paper-based retries.

## Practice integration

For built-in practice in another app, pass the learner's timestamped choices to [practice.analyze](SDK.md#practice-analytics) or the [local analytics endpoint](API.md#practice-analytics). These entry points call the same mistake report, review queue and seven-day planner. Both accept optional checklist progress for the selected exam. They keep no history across calls. Use a stable attempt ID and include all relevant sessions on each call, including old unresolved mistakes.

The SDK demo uses only its current page's history. Run `npm run example:analytics` for an example with fixed dates and synthetic responses.

## Developer notes

- `mistakeReport(state, course, now, days)` takes epoch milliseconds. It returns two summaries, the change in accuracy, topic-level counts, median times for missed items, explained reason totals, subject summaries and the number of topics missed in multiple sessions.
- `weeklyPlan(state, course, now)` returns `dates` with India day numbers, active flags and tasks, plus the review count outside the plan. The module uses no database or browser APIs. Supply a validated state.
- On a local server, open a profile with `GET /api/v1/state` first. A request to `GET /api/v1/planner/jee` with the same profile cookie returns the plan and 30-day report. Use `advanced` or `neet` as appropriate.
- The v1 backup accepts an optional `planner` object keyed by exam. Each entry carries `minutes`, `weekdays` (Sunday is 0), `target` (a topic ID or an empty string), `day` and `completed` for the most recent day with recorded work. Stale completion entries are ignored on later days. Call `validatePlanner(state, courses)` as well as the standard history and syllabus validators.
- The exported plan contains question labels, session references, performance data and learner-provided reasons. Keep it private. The export cannot restore a profile. Use **Data & tools → Export backup** for recovery.

## Choose a subtopic

Choose **Planner → Edit plan → Target topic** and then a matched subtopic if available. You can also select **Set target** below the parent checklist. Reviews and prerequisite blocks retain priority. If the chosen block does not fit into seven days, allocate more study time or work through earlier topics. A checked focus no longer requests a focus block. Marking time, ticking a subtopic and completing a parent goal are independent actions. Imported exact subtopic names can link to a unique parent within the same exam and subject. No score is inferred from a self-check.
