import { createPractice, type Answer, type OptionIndex } from 'abhyas-nest/sdk';

const practice = createPractice('neet');
const [set] = practice.findSets({ subject: 'Physics', query: 'Current electricity', limit: 1 });
if (set?.targetId !== 'current') throw new Error('Expected the Current electricity topic.');
const questions = practice.getQuestions(set, { difficulty: 'Hard' });

const choices: (OptionIndex | null)[] = [0, 0, null];
const answers: Answer[] = questions.map(({ id }, i) => ({ id, answer: choices[i] ?? null }));
const { summary, items } = practice.submit(answers);
console.log(set.title, summary.score + '/' + summary.max);
for (const item of items) console.log(item.id, item.status, item.options[item.key], item.solution);
