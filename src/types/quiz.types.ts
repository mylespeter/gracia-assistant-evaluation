// types/quiz.types.ts
export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number // index de la réponse correcte (0-based)
  explanation?: string // explication après réponse
  sourceReference?: string // référence au document source
  difficulty?: 'easy' | 'medium' | 'hard'
}

export interface Quiz {
  id: string
  sessionId: string
  questions: QuizQuestion[]
  currentQuestionIndex: number
  userAnswers: (number | null)[] // null si pas encore répondu
  score: number
  completed: boolean
  startedAt: string
  completedAt?: string
}

export interface QuizState {
  quiz: Quiz | null
  selectedOption: number | null
  showExplanation: boolean
  isCorrect: boolean | null
  loading: boolean
}