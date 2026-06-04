export interface Question {
  id: string;
  text: string;
  textHi: string;
  options: string[];
  optionsHi: string[];
  correct: number; // 0-3 index maps
  explanation: string;
  explanationHi: string;
}

export interface Quiz {
  id: string;
  title: string;
  titleHi: string;
  category: 'UPSC' | 'MPPSC' | 'SSC' | 'General';
  section: 'Maths' | 'Reasoning' | 'GS' | 'CA';
  desc: string;
  descHi: string;
  timeLimit: number;
  questions: Question[];
  active: boolean;
  isPaid: boolean;
  price: number;
  upiId: string;
  publishAt: string | null;
  createdAt: string;
}

export interface Attempt {
  id: string;
  userId: string;
  userName: string;
  quizId: string;
  quizTitle: string;
  quizTitleHi: string;
  category: string;
  score: number;
  correct: number;
  wrong: number;
  skipped: number;
  total: number;
  details: Array<{
    qid: string;
    selected: number | null;
    correct: number;
    status: 'correct' | 'wrong' | 'skipped';
  }>;
  completedAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  exam: 'UPSC' | 'MPPSC' | 'SSC' | 'Other';
  role: 'student' | 'admin';
  created_at: string;
}