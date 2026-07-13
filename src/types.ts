export interface Question {
  id: number;
  text: string;
  theme: string;
  emoji?: string;
}

export interface Answer {
  questionId: number;
  score: number;
}

export interface TestSession {
  testType: string;
  answers: Answer[];
  currentQuestionIndex: number;
}

export interface TestResult {
  type: string;
  typeName: string;
  emoji: string;
  scores: Record<string, number>;
  topTalents: Array<{theme: string; name: string; score: number; description: string}>;
  description: string;
  cheers: string;
  advice: string;
}
