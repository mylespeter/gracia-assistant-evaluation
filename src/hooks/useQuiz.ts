
// // hooks/useQuiz.ts - Version corrigée avec model_preference

// import { useState, useCallback } from 'react'
// import { LLMService } from '@/services/llmService'
// import { RAGService } from '@/services/ragService'
// import { supabase } from '@/lib/supabase'
// import { creditService } from '@/services/creditService'
// import type { Quiz, QuizQuestion, QuizState } from '@/types/quiz.types'

// interface UseQuizOptions {
//   userId: string
//   coursId: string
//   sessionId: string
//   coursInfo: any
//   onCreditConsumed?: () => void
// }

// export function useQuiz({ userId, coursId, sessionId, coursInfo, onCreditConsumed }: UseQuizOptions) {
//   const [quizState, setQuizState] = useState<QuizState>({
//     quiz: null,
//     selectedOption: null,
//     showExplanation: false,
//     isCorrect: null,
//     loading: false
//   })

//   const generateQuiz = useCallback(async (
//     questionCount: number = 5,
//     difficulty: 'easy' | 'medium' | 'hard' | 'mixed' = 'mixed'
//   ): Promise<Quiz | null> => {
//     setQuizState(prev => ({ ...prev, loading: true }))

//     try {
//       const hasCredits = await creditService.checkCredits(userId, 'quiz')
//       if (!hasCredits) {
//         throw new Error('Crédits insuffisants pour générer un QCM')
//       }

//       const chunks = await RAGService.searchRelevantChunks(
//         coursId,
//         `concepts importants notions clés définitions`,
//         20
//       )

//       if (!chunks || chunks.length === 0) {
//         throw new Error('Aucun document disponible pour générer un QCM')
//       }

//       const context = RAGService.formatChunksForContext(chunks)

//       // ✅ UTILISER LA PRÉFÉRENCE DE MODÈLE DU COURS
//       const modelPreference = coursInfo?.model_preference
//       console.log('📚 Modèle utilisé pour QCM:', modelPreference || 'default')

//       const generatedQuiz = await LLMService.generateQuiz({
//         context,
//         questionCount,
//         difficulty,
//         coursTitre: coursInfo?.titre || 'ce cours',
//         language: 'fr',
//         modelPreference  // ← AJOUTER CE PARAMÈTRE
//       })

//       if (!generatedQuiz || !generatedQuiz.questions) {
//         throw new Error('Erreur lors de la génération du QCM')
//       }

//       const { data: savedQuiz, error } = await supabase
//         .from('quizzes')
//         .insert({
//           session_id: sessionId,
//           user_id: userId,
//           cours_id: coursId,
//           questions: generatedQuiz.questions,
//           metadata: {
//             generated_at: new Date().toISOString(),
//             chunks_used: chunks.length,
//             difficulty,
//             model_used: modelPreference || LLMService.getDefaultModel() // ← Optionnel : sauvegarder le modèle utilisé
//           }
//         })
//         .select()
//         .single()

//       if (error) throw error

//       await creditService.consumeCredits(userId, 'quiz')
//       onCreditConsumed?.()

//       const newQuiz: Quiz = {
//         id: savedQuiz.id,
//         sessionId,
//         questions: generatedQuiz.questions.map((q: any, index: number) => ({
//           id: `q_${index}_${Date.now()}`,
//           question: q.question,
//           options: q.options,
//           correctAnswer: q.correctAnswer,
//           explanation: q.explanation,
//           difficulty: q.difficulty
//         })),
//         currentQuestionIndex: 0,
//         userAnswers: new Array(generatedQuiz.questions.length).fill(null),
//         score: 0,
//         completed: false,
//         startedAt: new Date().toISOString()
//       }

//       setQuizState({
//         quiz: newQuiz,
//         selectedOption: null,
//         showExplanation: false,
//         isCorrect: null,
//         loading: false
//       })

//       return newQuiz

//     } catch (error) {
//       console.error('❌ Erreur génération QCM:', error)
//       setQuizState(prev => ({ 
//         ...prev, 
//         loading: false,
//         quiz: null 
//       }))
//       throw error
//     }
//   }, [userId, coursId, sessionId, coursInfo, onCreditConsumed])

//  const selectOption = useCallback((optionIndex: number) => {
//   setQuizState((prev: QuizState): QuizState => {
//     if (!prev.quiz) return prev

//     const currentQuestion = prev.quiz.questions[prev.quiz.currentQuestionIndex]
//     const isCorrect = optionIndex === currentQuestion.correctAnswer

//     // Mettre à jour les réponses
//     const newAnswers = [...prev.quiz.userAnswers]
//     newAnswers[prev.quiz.currentQuestionIndex] = optionIndex

//     // Calculer le nouveau score
//     const newScore = newAnswers.reduce((score: number, answer: number | null, index: number): number => {
//       if (answer === null) return score
//       return score + (answer === prev.quiz!.questions[index].correctAnswer ? 1 : 0)
//     }, 0)

//     return {
//       ...prev,
//       quiz: {
//         ...prev.quiz,
//         userAnswers: newAnswers,
//         score: newScore
//       },
//       selectedOption: optionIndex,
//       isCorrect,
//       showExplanation: true
//     }
//   })
// }, [])

// const nextQuestion = useCallback(() => {
//   setQuizState((prev: QuizState): QuizState => {
//     if (!prev.quiz) return prev

//     const nextIndex = prev.quiz.currentQuestionIndex + 1
//     const isCompleted = nextIndex >= prev.quiz.questions.length

//     if (isCompleted) {
//       // Sauvegarder les résultats
//       supabase
//         .from('quizzes')
//         .update({
//           user_answers: prev.quiz.userAnswers,
//           score: prev.quiz.score,
//           completed_at: new Date().toISOString(),
//           completed: true
//         })
//         .eq('id', prev.quiz.id)
//         .then(({ error }) => {
//           if (error) console.error('Erreur sauvegarde résultats:', error)
//         })

//       return {
//         ...prev,
//         quiz: { ...prev.quiz, completed: true },
//         selectedOption: null,
//         showExplanation: false,
//         isCorrect: null
//       }
//     }

//     return {
//       ...prev,
//       quiz: {
//         ...prev.quiz,
//         currentQuestionIndex: nextIndex
//       },
//       selectedOption: null,
//       showExplanation: false,
//       isCorrect: null
//     }
//   })
// }, [])

// const resetQuiz = useCallback(() => {
//   setQuizState({
//     quiz: null,
//     selectedOption: null,
//     showExplanation: false,
//     isCorrect: null,
//     loading: false
//   })
// }, [])

// const finishQuiz = useCallback(async () => {
//   setQuizState((prev: QuizState): QuizState => {
//     if (!prev.quiz) return prev

//     // Sauvegarder les résultats dans Supabase (fin anticipée)
//     supabase
//       .from('quizzes')
//       .update({
//         user_answers: prev.quiz.userAnswers,
//         score: prev.quiz.score,
//         completed_at: new Date().toISOString(),
//         completed: true,
//         finished_early: true
//       })
//       .eq('id', prev.quiz.id)
//       .then(({ error }) => {
//         if (error) console.error('Erreur sauvegarde résultats (fin anticipée):', error)
//       })

//     return {
//       ...prev,
//       quiz: { ...prev.quiz, completed: true },
//       selectedOption: null,
//       showExplanation: false,
//       isCorrect: null
//     }
//   })
// }, [])

//   const currentQuestion = quizState.quiz?.questions[quizState.quiz.currentQuestionIndex] || null
  
//   const progress = quizState.quiz 
//     ? ((quizState.quiz.currentQuestionIndex + (quizState.quiz.completed ? 1 : 0)) / quizState.quiz.questions.length) * 100
//     : 0

//   return {
//     quiz: quizState.quiz,
//     currentQuestion,
//     selectedOption: quizState.selectedOption,
//     showExplanation: quizState.showExplanation,
//     isCorrect: quizState.isCorrect,
//     loading: quizState.loading,
//     progress,
//     generateQuiz,
//     selectOption,
//     nextQuestion,
//     resetQuiz,
//     finishQuiz,
//     canGoNext: quizState.selectedOption !== null && !quizState.quiz?.completed,
//     isLastQuestion: quizState.quiz 
//       ? quizState.quiz.currentQuestionIndex === quizState.quiz.questions.length - 1 
//       : false,
//     totalQuestions: quizState.quiz?.questions.length || 0,
//     currentIndex: quizState.quiz?.currentQuestionIndex || 0,
//     score: quizState.quiz?.score || 0
//   }
// }

// hooks/useQuiz.ts - Version SANS vérification de crédits

import { useState, useCallback } from 'react'
import { LLMService } from '@/services/llmService'
import { RAGService } from '@/services/ragService'
import { supabase } from '@/lib/supabase'
import type { Quiz, QuizQuestion, QuizState } from '@/types/quiz.types'

interface UseQuizOptions {
  userId: string
  coursId: string
  sessionId: string
  coursInfo: any
  onCreditConsumed?: () => void
}

export function useQuiz({ userId, coursId, sessionId, coursInfo, onCreditConsumed }: UseQuizOptions) {
  const [quizState, setQuizState] = useState<QuizState>({
    quiz: null,
    selectedOption: null,
    showExplanation: false,
    isCorrect: null,
    loading: false
  })

  const generateQuiz = useCallback(async (
    questionCount: number = 5,
    difficulty: 'easy' | 'medium' | 'hard' | 'mixed' = 'mixed'
  ): Promise<Quiz | null> => {
    setQuizState(prev => ({ ...prev, loading: true }))

    try {
      // Plus de vérification de crédits

      const chunks = await RAGService.searchRelevantChunks(
        coursId,
        `concepts importants notions clés définitions`,
        20
      )

      if (!chunks || chunks.length === 0) {
        throw new Error('Aucun document disponible pour générer un QCM')
      }

      const context = RAGService.formatChunksForContext(chunks)

      const modelPreference = coursInfo?.model_preference
      console.log('📚 Modèle utilisé pour QCM:', modelPreference || 'default')

      const generatedQuiz = await LLMService.generateQuiz({
        context,
        questionCount,
        difficulty,
        coursTitre: coursInfo?.titre || 'ce cours',
        language: 'fr',
        modelPreference
      })

      if (!generatedQuiz || !generatedQuiz.questions) {
        throw new Error('Erreur lors de la génération du QCM')
      }

      const { data: savedQuiz, error } = await supabase
        .from('quizzes')
        .insert({
          session_id: sessionId,
          user_id: userId,
          cours_id: coursId,
          questions: generatedQuiz.questions,
          metadata: {
            generated_at: new Date().toISOString(),
            chunks_used: chunks.length,
            difficulty,
            model_used: modelPreference || LLMService.getDefaultModel()
          }
        })
        .select()
        .single()

      if (error) throw error

      // Plus de consommation de crédits
      // Appeler le callback si fourni (pour compatibilité)
      onCreditConsumed?.()

      const newQuiz: Quiz = {
        id: savedQuiz.id,
        sessionId,
        questions: generatedQuiz.questions.map((q: any, index: number) => ({
          id: `q_${index}_${Date.now()}`,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          difficulty: q.difficulty
        })),
        currentQuestionIndex: 0,
        userAnswers: new Array(generatedQuiz.questions.length).fill(null),
        score: 0,
        completed: false,
        startedAt: new Date().toISOString()
      }

      setQuizState({
        quiz: newQuiz,
        selectedOption: null,
        showExplanation: false,
        isCorrect: null,
        loading: false
      })

      return newQuiz

    } catch (error) {
      console.error('❌ Erreur génération QCM:', error)
      setQuizState(prev => ({ 
        ...prev, 
        loading: false,
        quiz: null 
      }))
      throw error
    }
  }, [userId, coursId, sessionId, coursInfo, onCreditConsumed])

  const selectOption = useCallback((optionIndex: number) => {
    setQuizState((prev: QuizState): QuizState => {
      if (!prev.quiz) return prev

      const currentQuestion = prev.quiz.questions[prev.quiz.currentQuestionIndex]
      const isCorrect = optionIndex === currentQuestion.correctAnswer

      const newAnswers = [...prev.quiz.userAnswers]
      newAnswers[prev.quiz.currentQuestionIndex] = optionIndex

      const newScore = newAnswers.reduce((score: number, answer: number | null, index: number): number => {
        if (answer === null) return score
        return score + (answer === prev.quiz!.questions[index].correctAnswer ? 1 : 0)
      }, 0)

      return {
        ...prev,
        quiz: {
          ...prev.quiz,
          userAnswers: newAnswers,
          score: newScore
        },
        selectedOption: optionIndex,
        isCorrect,
        showExplanation: true
      }
    })
  }, [])

  const nextQuestion = useCallback(() => {
    setQuizState((prev: QuizState): QuizState => {
      if (!prev.quiz) return prev

      const nextIndex = prev.quiz.currentQuestionIndex + 1
      const isCompleted = nextIndex >= prev.quiz.questions.length

      if (isCompleted) {
        supabase
          .from('quizzes')
          .update({
            user_answers: prev.quiz.userAnswers,
            score: prev.quiz.score,
            completed_at: new Date().toISOString(),
            completed: true
          })
          .eq('id', prev.quiz.id)
          .then(({ error }) => {
            if (error) console.error('Erreur sauvegarde résultats:', error)
          })

        return {
          ...prev,
          quiz: { ...prev.quiz, completed: true },
          selectedOption: null,
          showExplanation: false,
          isCorrect: null
        }
      }

      return {
        ...prev,
        quiz: {
          ...prev.quiz,
          currentQuestionIndex: nextIndex
        },
        selectedOption: null,
        showExplanation: false,
        isCorrect: null
      }
    })
  }, [])

  const resetQuiz = useCallback(() => {
    setQuizState({
      quiz: null,
      selectedOption: null,
      showExplanation: false,
      isCorrect: null,
      loading: false
    })
  }, [])

  const finishQuiz = useCallback(async () => {
    setQuizState((prev: QuizState): QuizState => {
      if (!prev.quiz) return prev

      supabase
        .from('quizzes')
        .update({
          user_answers: prev.quiz.userAnswers,
          score: prev.quiz.score,
          completed_at: new Date().toISOString(),
          completed: true,
          finished_early: true
        })
        .eq('id', prev.quiz.id)
        .then(({ error }) => {
          if (error) console.error('Erreur sauvegarde résultats (fin anticipée):', error)
        })

      return {
        ...prev,
        quiz: { ...prev.quiz, completed: true },
        selectedOption: null,
        showExplanation: false,
        isCorrect: null
      }
    })
  }, [])

  const currentQuestion = quizState.quiz?.questions[quizState.quiz.currentQuestionIndex] || null
  
  const progress = quizState.quiz 
    ? ((quizState.quiz.currentQuestionIndex + (quizState.quiz.completed ? 1 : 0)) / quizState.quiz.questions.length) * 100
    : 0

  return {
    quiz: quizState.quiz,
    currentQuestion,
    selectedOption: quizState.selectedOption,
    showExplanation: quizState.showExplanation,
    isCorrect: quizState.isCorrect,
    loading: quizState.loading,
    progress,
    generateQuiz,
    selectOption,
    nextQuestion,
    resetQuiz,
    finishQuiz,
    canGoNext: quizState.selectedOption !== null && !quizState.quiz?.completed,
    isLastQuestion: quizState.quiz 
      ? quizState.quiz.currentQuestionIndex === quizState.quiz.questions.length - 1 
      : false,
    totalQuestions: quizState.quiz?.questions.length || 0,
    currentIndex: quizState.quiz?.currentQuestionIndex || 0,
    score: quizState.quiz?.score || 0
  }
}