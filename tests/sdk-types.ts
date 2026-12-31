// Compile against the installed tarball. These calls must never run.
import { createPractice, type Exam, type Practice, type Question, type Subject } from 'abhyas-nest/sdk';

const neet: Practice<'neet'> = createPractice('neet');
const subjects: Subject<'neet'>[] = neet.listSubjects();
const sets = neet.findSets({ subject: 'Biology' });
for (const set of sets) {
  const questions: Question<'neet'>[] = neet.getQuestions(set, { difficulty: 'Medium', limit: 2 });
  for (const q of questions) {
    neet.getQuestions(neet.setForQuestion(q.id));
    // @ts-expect-error Solution is available only after submission.
    q.solution;
    // @ts-expect-error No answer key on the learner question.
    q.key;
  }
}
declare const exam: Exam;
createPractice(exam).findSets({ subject: 'Biology' });
// @ts-expect-error An explicit, supported exam is required.
createPractice('main');
// @ts-expect-error Mathematics is unavailable for NEET.
neet.findSets({ subject: 'Mathematics' });
// @ts-expect-error JEE has no Biology practice.
createPractice('advanced').getQuestions({ subject: 'Biology', targetId: 'flower' });
// @ts-expect-error Reject sets from another exam even for shared subjects.
neet.getQuestions(createPractice('jee').setForQuestion('p04-current-08'));
// @ts-expect-error Level names are case-sensitive.
neet.getQuestions({ subject: 'Physics', targetId: 'current' }, { difficulty: 'hard' });
// @ts-expect-error Canonical option indices are zero-based.
neet.submit([{ id: 'p04-current-08', answer: 4 }]);
// @ts-expect-error Use null for a skip.
neet.submit([{ id: 'p04-current-08' }]);
