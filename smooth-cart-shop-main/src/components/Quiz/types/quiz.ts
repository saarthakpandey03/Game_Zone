export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Level {
  id: number;
  title: string;
  description: string;
  questions: QuizQuestion[];
  isUnlocked: boolean;
}

export interface GameState {
  currentLevel: number;
  currentQuestion: number;
  score: number;
  answers: number[];
  completedLevels: number[];
  unlockedLevels: number[];
}

export interface QuizResult {
  level: number;
  score: number;
  totalQuestions: number;
  answers: { questionId: string; userAnswer: number; correct: boolean }[];
  passed: boolean;
}