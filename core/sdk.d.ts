export type Exam = 'jee' | 'advanced' | 'neet';
export type Subject<E extends Exam = Exam> =
  'Physics' | 'Chemistry' | (E extends 'neet' ? 'Biology' : 'Mathematics');
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type OptionIndex = 0 | 1 | 2 | 3;

export interface SetRef<E extends Exam = Exam> {
  exam?: E;
  subject: Subject<E>;
  targetId: string;
}

export interface PracticeSet<E extends Exam = Exam> extends SetRef<E> {
  exam: E;
  nodeId: string;
  chapter: string;
  title: string;
  scope: 'Topic' | 'Subtopic' | 'Planner extra';
  branch: 'Botany' | 'Zoology' | null;
  questionCount: number;
}

export interface SetFilters<E extends Exam = Exam> {
  subject?: Subject<E>;
  query?: string;
  /** Positive integer applied after searching and ranking. */
  limit?: number;
}

export interface QuestionFilters {
  difficulty?: Difficulty;
  /** Positive integer applied after filtering in canonical question order. */
  limit?: number;
}

export interface Question<E extends Exam = Exam> extends SetRef<E> {
  exam: E;
  topic: string;
  id: string;
  difficulty: Difficulty;
  prompt: string;
  options: [string, string, string, string];
}

export interface Answer {
  id: string;
  /** Canonical zero-based option index, or null to skip. */
  answer: OptionIndex | null;
  seconds?: number;
}

export interface ReviewedQuestion<E extends Exam = Exam> extends Question<E> {
  answer: OptionIndex | null;
  seconds: number;
  status: 'correct' | 'wrong' | 'skipped';
  key: OptionIndex;
  solution: string;
}

export interface Summary {
  n: number;
  correct: number;
  wrong: number;
  skipped: number;
  seconds: number;
  score: number;
  max: number;
  /** Rounded percentage among answered questions, null if all were skipped. */
  accuracy: number | null;
  gap: number;
}

export interface Attempt<E extends Exam = Exam> {
  exam: E;
  items: ReviewedQuestion<E>[];
  summary: Summary;
}

export interface Practice<E extends Exam = Exam> {
  readonly exam: E;
  listSubjects(): Subject<E>[];
  findSets(filters?: SetFilters<E>): PracticeSet<E>[];
  getQuestions(set: SetRef<E>, filters?: QuestionFilters): Question<E>[];
  setForQuestion(id: string): PracticeSet<E>;
  /** Grade 1–250 unique responses in submission order. Nothing is stored. */
  submit(answers: readonly Answer[]): Attempt<E>;
}

/** Select one exam for discovery, questions, retries and grading. */
export function createPractice<E extends Exam>(exam: E): Practice<E>;
