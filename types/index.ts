export type Category = '한국사' | '과학' | '지리' | '일반상식';

export interface Question {
  id: string;
  category: Category;
  question: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface WrongItem {
  question: string;
  yourAnswer: string;
  correctAnswer: string;
  category: Category;
}

export interface GameResult {
  category: Category | 'all';
  score: number;
  total: number;
  pct: number;
  grade: 'S' | 'A' | 'B' | 'C';
  timestamp: number;
}

export type RankRecord = {
  id: string;
  nickname: string;
  score: number;
  total: number;
  pct: number;
  grade: 'S' | 'A' | 'B' | 'C';
  category: Category | '전체도전';
  timestamp: number;
};

// ── useReducer state & actions ────────────────────────────────────────────────

export type QuizPhase = 'answering' | 'feedback' | 'done';

export type QuizState = {
  questions: Question[];
  currentIndex: number;
  selectedOption: number | null;
  score: number;
  wrongs: WrongItem[];
  phase: QuizPhase;
};

export type QuizAction =
  | { type: 'INIT'; payload: Question[] }
  | { type: 'SELECT'; payload: number }
  | { type: 'NEXT' };
