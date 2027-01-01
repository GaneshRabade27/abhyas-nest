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
  /** Regrade local attempts and calculate mistakes, review dates and a seven-day plan. */
  analyze(input: AnalysisInput<E>): StudyAnalysis<E>;
}

/** Select one exam for discovery, questions, retries and grading. */
export function createPractice<E extends Exam>(exam: E): Practice<E>;

export type MistakeReason = 'Concept' | 'Calculation' | 'Misread' | 'Time pressure' | 'Guess' | 'Other';
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface StudyAnswer extends Answer {
  reason?: MistakeReason;
}

export interface PracticeHistoryEntry<E extends Exam = Exam> {
  /** Stable, unique session reference. Use 1–64 lowercase letters, digits or hyphens. */
  uid: string;
  /** Submission time in epoch milliseconds. */
  at: number;
  exam?: E;
  answers: readonly StudyAnswer[];
}

export interface StudySettings {
  /** Daily budget from 15 to 180 minutes in 15-minute increments. */
  minutes?: number;
  /** Sunday is 0. Omit to study every day. */
  weekdays?: readonly Weekday[];
  target?: string;
  focus?: string;
}

export interface AnalysisInput<E extends Exam = Exam> {
  attempts: readonly PracticeHistoryEntry<E>[];
  /** As-of timestamp in epoch milliseconds. Defaults to the current time. */
  now?: number;
  days?: 7 | 30;
  settings?: StudySettings;
  /** Completed skill strings by syllabus node ID, scoped to this exam. */
  syllabus?: Readonly<Record<string, readonly string[]>>;
  subtopics?: readonly string[];
}

export interface ReasonSummary {
  name: MistakeReason | 'Unlabelled';
  count: number;
  gap: number;
  tip: string;
}

export interface TopicSummary<E extends Exam = Exam> extends Summary {
  subject: Subject<E>;
  topic: string;
  missedSessions: number;
  lastMiss: { uid: string; at: number };
  medianSeconds: number | null;
  reasons: ReasonSummary[];
  nodeId: string | null;
  firstStep: string | null;
}

export interface MistakeReport<E extends Exam = Exam> {
  exam: E;
  days: 7 | 30;
  today: number;
  summary: Summary;
  previous: Summary;
  accuracyChange: number | null;
  topics: TopicSummary<E>[];
  reasons: ReasonSummary[];
  repeated: number;
  bySubject: (Summary & { subject: Subject<E> })[];
}

export interface ReviewItem<E extends Exam = Exam> extends StudyAnswer {
  uid: string;
  i: number;
  subject: Subject<E>;
  topic: string;
  seconds: number;
  status: 'wrong' | 'skipped';
  /** India calendar day number. Negative inDays means overdue. */
  due: number;
  inDays: number;
  stage: number;
  misses: number;
}

export interface ReviewReference {
  uid: string;
  i: number;
  id: string;
  label: string;
}

export type StudyTask<E extends Exam = Exam> = {
  key: string;
  topic: string;
  subject: Subject<E>;
  why: string;
  step: string;
} & (
  | { kind: 'learn'; nodeId: string; subtopicId?: string }
  | { kind: 'retry'; nodeId: string | null; uid: string; refs: ReviewReference[] }
  | { kind: 'reflect'; nodeId: string; uid: string }
  | { kind: 'mixed' }
);

export interface StudyDay<E extends Exam = Exam> {
  day: number;
  active: boolean;
  minutes: number;
  tasks: StudyTask<E>[];
}

export interface WeeklyPlan<E extends Exam = Exam> {
  exam: E;
  today: number;
  settings: { minutes: number; weekdays: Weekday[]; target: string; focus?: string; day: 0; completed: never[] };
  dates: StudyDay<E>[];
  remainingReviews: number;
}

export interface StudyAnalysis<E extends Exam = Exam> {
  exam: E;
  report: MistakeReport<E>;
  reviews: ReviewItem<E>[];
  plan: WeeklyPlan<E>;
}
