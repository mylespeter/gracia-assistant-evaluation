// // components/quiz/QuizInterface.tsx
// 'use client'

// import { useState } from 'react'
// import { 
//   CheckCircle, 
//   XCircle, 
//   ChevronRight, 
//   Loader2,
//   Award,
//   RotateCcw,
//   Flag,
//   BookOpen,
//   Lightbulb,
//   Brain,
//   Sparkles
// } from 'lucide-react'
// import type { QuizQuestion } from '@/types/quiz.types'

// interface QuizInterfaceProps {
//   // État
//   quiz: any | null
//   currentQuestion: QuizQuestion | null
//   selectedOption: number | null
//   showExplanation: boolean
//   isCorrect: boolean | null
//   loading: boolean
//   progress: number
//   totalQuestions: number
//   currentIndex: number
//   score: number
  
//   // Actions
//   onGenerateQuiz: (count?: number, difficulty?: string) => Promise<void>
//   onSelectOption: (index: number) => void
//   onNextQuestion: () => void
//   onResetQuiz: () => void
//   onFinishQuiz: () => void
  
//   // Options
//   difficulty?: 'easy' | 'medium' | 'hard' | 'mixed'
// }

// // Composant pour l'écran de démarrage du QCM
// function QuizStartScreen({ onStart, loading }: { onStart: (count: number, difficulty: string) => void, loading: boolean }) {
//   const [questionCount, setQuestionCount] = useState(5)
//   const [difficulty, setDifficulty] = useState<'mixed' | 'easy' | 'medium' | 'hard'>('mixed')

//   const difficultyOptions = [
//     { value: 'mixed', label: 'Mixte', icon: Sparkles, color: 'purple' },
//     { value: 'easy', label: 'Facile', icon: Lightbulb, color: 'green' },
//     { value: 'medium', label: 'Moyen', icon: Brain, color: 'blue' },
//     { value: 'hard', label: 'Difficile', icon: Award, color: 'orange' }
//   ]

//   return (
//     <div className="max-w-2xl mx-auto">
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
//           <Brain className="w-10 h-10 text-white" />
//         </div>
//         <h2 className="text-2xl font-bold text-gray-900 mb-2">
//           Prêt pour l'évaluation ?
//         </h2>
//         <p className="text-gray-600">
//           Un QCM sera généré à partir des documents du cours pour tester vos connaissances.
//         </p>
//       </div>

//       {/* Configuration */}
//       <div className="bg-gray-50 rounded-2xl p-6 mb-6">
//         <div className="mb-6">
//           <label className="block text-sm font-medium text-gray-700 mb-3">
//             Nombre de questions
//           </label>
//           <div className="flex gap-2">
//             {[3, 5, 7, 10].map(count => (
//               <button
//                 key={count}
//                 onClick={() => setQuestionCount(count)}
//                 className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
//                   questionCount === count
//                     ? 'bg-blue-600 text-white shadow-md'
//                     : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300'
//                 }`}
//               >
//                 {count}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-3">
//             Difficulté
//           </label>
//           <div className="grid grid-cols-2 gap-2">
//             {difficultyOptions.map(option => {
//               const Icon = option.icon
//               return (
//                 <button
//                   key={option.value}
//                   onClick={() => setDifficulty(option.value as any)}
//                   className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium transition-all ${
//                     difficulty === option.value
//                       ? `bg-${option.color}-600 text-white shadow-md`
//                       : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
//                   }`}
//                 >
//                   <Icon className="w-4 h-4" />
//                   {option.label}
//                 </button>
//               )
//             })}
//           </div>
//         </div>
//       </div>

//       {/* Bouton démarrer */}
//       <button
//         onClick={() => onStart(questionCount, difficulty)}
//         disabled={loading}
//         className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//       >
//         {loading ? (
//           <>
//             <Loader2 className="w-5 h-5 animate-spin" />
//             Génération du QCM...
//           </>
//         ) : (
//           <>
//             Commencer le QCM
//             <ChevronRight className="w-5 h-5" />
//           </>
//         )}
//       </button>
//     </div>
//   )
// }

// // Composant pour une question active
// function QuizQuestionView({ 
//   question, 
//   selectedOption, 
//   showExplanation, 
//   isCorrect,
//   onSelectOption,
//   currentIndex,
//   totalQuestions,
//   score
// }: {
//   question: QuizQuestion
//   selectedOption: number | null
//   showExplanation: boolean
//   isCorrect: boolean | null
//   onSelectOption: (index: number) => void
//   currentIndex: number
//   totalQuestions: number
//   score: number
// }) {
//   const optionLetters = ['A', 'B', 'C', 'D']

//   return (
//     <div>
//       {/* En-tête de progression */}
//       <div className="flex items-center justify-between mb-6">
//         <div className="flex items-center gap-3">
//           <span className="text-sm font-medium text-gray-500">
//             Question {currentIndex + 1}/{totalQuestions}
//           </span>
//           <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
//             Score: {score}/{totalQuestions}
//           </span>
//         </div>
//         {question.difficulty && (
//           <span className={`text-xs px-2 py-1 rounded-full ${
//             question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
//             question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
//             'bg-red-100 text-red-700'
//           }`}>
//             {question.difficulty === 'easy' ? 'Facile' : 
//              question.difficulty === 'medium' ? 'Moyen' : 'Difficile'}
//           </span>
//         )}
//       </div>

//       {/* Question */}
//       <div className="bg-gray-50 rounded-2xl p-6 mb-6">
//         <p className="text-lg font-medium text-gray-900">
//           {question.question}
//         </p>
//       </div>

//       {/* Options */}
//       <div className="space-y-3 mb-6">
//         {question.options.map((option, index) => {
//           const isSelected = selectedOption === index
//           const showCorrect = showExplanation && index === question.correctAnswer
//           const showIncorrect = showExplanation && isSelected && !isCorrect
          
//           let optionClasses = 'flex items-start gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer '
          
//           if (showCorrect) {
//             optionClasses += 'bg-green-50 border-green-400 '
//           } else if (showIncorrect) {
//             optionClasses += 'bg-red-50 border-red-400 '
//           } else if (isSelected) {
//             optionClasses += 'bg-blue-50 border-blue-400 '
//           } else {
//             optionClasses += 'bg-white border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 '
//           }

//           if (showExplanation) {
//             optionClasses += 'cursor-default '
//           }

//           return (
//             <div
//               key={index}
//               onClick={() => !showExplanation && onSelectOption(index)}
//               className={optionClasses}
//             >
//               <div className={`
//                 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
//                 ${showCorrect ? 'bg-green-500 text-white' :
//                   showIncorrect ? 'bg-red-500 text-white' :
//                   isSelected ? 'bg-blue-500 text-white' :
//                   'bg-gray-100 text-gray-600'}
//               `}>
//                 {optionLetters[index]}
//               </div>
//               <span className="flex-1 text-gray-700">{option}</span>
//               {showCorrect && <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />}
//               {showIncorrect && <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />}
//             </div>
//           )
//         })}
//       </div>

//       {/* Explication */}
//       {showExplanation && (
//         <div className={`p-4 rounded-xl mb-4 ${
//           isCorrect ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'
//         }`}>
//           <div className="flex items-start gap-3">
//             {isCorrect ? (
//               <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
//             ) : (
//               <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
//             )}
//             <div>
//               <p className="font-medium text-gray-900 mb-1">
//                 {isCorrect ? 'Bonne réponse !' : 'Explication'}
//               </p>
//               <p className="text-gray-700 text-sm">
//                 {question.explanation || 
//                   `La réponse correcte est "${question.options[question.correctAnswer]}".`}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// // Composant pour l'écran de résultats
// function QuizResultScreen({ 
//   quiz, 
//   onReset, 
//   onReview 
// }: { 
//   quiz: any, 
//   onReset: () => void, 
//   onReview: () => void 
// }) {
//   const percentage = Math.round((quiz.score / quiz.questions.length) * 100)
//   const getMessage = () => {
//     if (percentage >= 80) return "Excellent travail ! Vous maîtrisez bien le sujet."
//     if (percentage >= 60) return "Bon travail ! Continuez à réviser pour vous améliorer."
//     if (percentage >= 40) return "Pas mal. Un peu plus de révision et vous serez au top !"
//     return "Ne vous découragez pas. C'est en pratiquant qu'on apprend !"
//   }

//   return (
//     <div className="max-w-2xl mx-auto">
//       <div className="text-center mb-8">
//         <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 ${
//           percentage >= 60 ? 'bg-green-100' : 'bg-amber-100'
//         }`}>
//           <Award className={`w-12 h-12 ${
//             percentage >= 60 ? 'text-green-600' : 'text-amber-600'
//           }`} />
//         </div>
//         <h2 className="text-3xl font-bold text-gray-900 mb-2">
//           QCM terminé !
//         </h2>
//         <p className="text-gray-600 mb-2">{getMessage()}</p>
        
//         {/* Score */}
//         <div className="inline-flex items-center gap-2 bg-gray-100 px-6 py-3 rounded-full">
//           <span className="text-3xl font-bold text-gray-900">{quiz.score}</span>
//           <span className="text-xl text-gray-500">/</span>
//           <span className="text-xl text-gray-500">{quiz.questions.length}</span>
//           <span className="ml-2 text-sm text-gray-500">({percentage}%)</span>
//         </div>
//       </div>

//       {/* Détail des questions */}
//       <div className="bg-gray-50 rounded-2xl p-6 mb-6">
//         <h3 className="font-medium text-gray-900 mb-4">Récapitulatif</h3>
//         <div className="space-y-3">
//           {quiz.questions.map((q: any, index: number) => {
//             const userAnswer = quiz.userAnswers[index]
//             const isCorrect = userAnswer === q.correctAnswer
            
//             return (
//               <div key={index} className="flex items-center gap-3">
//                 <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
//                   isCorrect ? 'bg-green-100 text-green-700' : 
//                   userAnswer !== null ? 'bg-red-100 text-red-700' : 
//                   'bg-gray-200 text-gray-500'
//                 }`}>
//                   {index + 1}
//                 </div>
//                 <span className="text-sm text-gray-600 truncate flex-1">{q.question}</span>
//                 {isCorrect ? (
//                   <CheckCircle className="w-5 h-5 text-green-500" />
//                 ) : userAnswer !== null ? (
//                   <XCircle className="w-5 h-5 text-red-500" />
//                 ) : (
//                   <span className="text-xs text-gray-400">Non répondu</span>
//                 )}
//               </div>
//             )
//           })}
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="flex gap-3">
//         <button
//           onClick={onReset}
//           className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
//         >
//           <RotateCcw className="w-4 h-4" />
//           Nouveau QCM
//         </button>
//         <button
//           onClick={onReview}
//           className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md flex items-center justify-center gap-2"
//         >
//           <BookOpen className="w-4 h-4" />
//           Revoir les questions
//         </button>
//       </div>
//     </div>
//   )
// }

// // Composant principal
// export default function QuizInterface({
//   quiz,
//   currentQuestion,
//   selectedOption,
//   showExplanation,
//   isCorrect,
//   loading,
//   progress,
//   totalQuestions,
//   currentIndex,
//   score,
//   onGenerateQuiz,
//   onSelectOption,
//   onNextQuestion,
//   onResetQuiz,
//   onFinishQuiz
// }: QuizInterfaceProps) {
//   const [reviewMode, setReviewMode] = useState<boolean | number>(false)


//   // Écran de démarrage
//   if (!quiz) {
//     return <QuizStartScreen onStart={onGenerateQuiz} loading={loading} />
//   }

//   // Écran de résultats
//   if (quiz.completed && !reviewMode) {
//     return (
//       <QuizResultScreen 
//         quiz={quiz} 
//         onReset={onResetQuiz}
//         onReview={() => setReviewMode(true)}
//       />
//     )
//   }

//   // Mode révision ou quiz actif
//   const displayQuestion = reviewMode 
//     ? quiz.questions[reviewMode === true ? 0 : reviewMode]
//     : currentQuestion

//   return (
//     <div className="max-w-3xl mx-auto">
//       {/* Barre de progression */}
//       {!reviewMode && (
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-2">
//             <span className="text-sm font-medium text-gray-600">
//               Progression
//             </span>
//             <span className="text-sm text-gray-500">
//               {currentIndex + 1}/{totalQuestions}
//             </span>
//           </div>
//           <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//             <div 
//               className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
//               style={{ width: `${progress}%` }}
//             />
//           </div>
//         </div>
//       )}

//       {/* Mode révision : navigation */}
//       {reviewMode && (
//         <div className="mb-6">
//           <button
//             onClick={() => setReviewMode(false)}
//             className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
//           >
//             ← Retour aux résultats
//           </button>
//           <div className="mt-4 flex flex-wrap gap-2">
//             {quiz.questions.map((_: any, index: number) => {
//               const userAnswer = quiz.userAnswers[index]
//               const isCorrect = userAnswer === quiz.questions[index].correctAnswer
              
//               return (
//                 <button
//                   key={index}
//                   onClick={() => setReviewMode(index as any)}
//                   className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
//                     reviewMode === index
//                       ? 'bg-blue-600 text-white shadow-md'
//                       : isCorrect
//                         ? 'bg-green-100 text-green-700 border border-green-300'
//                         : userAnswer !== null
//                           ? 'bg-red-100 text-red-700 border border-red-300'
//                           : 'bg-gray-100 text-gray-600 border border-gray-200'
//                   }`}
//                 >
//                   {index + 1}
//                 </button>
//               )
//             })}
//           </div>
//         </div>
//       )}

//       {/* Question */}
//       {displayQuestion && (
//         <QuizQuestionView
//           question={displayQuestion}
//           selectedOption={reviewMode ? quiz.userAnswers[reviewMode === true ? 0 : reviewMode] : selectedOption}
//           showExplanation={reviewMode ? true : showExplanation}
//           isCorrect={reviewMode 
//             ? quiz.userAnswers[reviewMode === true ? 0 : reviewMode] === displayQuestion.correctAnswer
//             : isCorrect
//           }
//           onSelectOption={reviewMode ? () => {} : onSelectOption}
//           currentIndex={reviewMode ? (reviewMode === true ? 0 : reviewMode) : currentIndex}
//           totalQuestions={totalQuestions}
//           score={score}
//         />
//       )}

//       {/* Bouton suivant */}
//       {!reviewMode && showExplanation && !quiz.completed && (
//         <button
//           onClick={onNextQuestion}
//           className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2"
//         >
//           {currentIndex === totalQuestions - 1 ? 'Voir les résultats' : 'Question suivante'}
//           <ChevronRight className="w-5 h-5" />
//         </button>
//       )}

//       {/* Bouton terminer (optionnel) */}
//       {!reviewMode && !showExplanation && !quiz.completed && (
//         <button
//           onClick={onFinishQuiz}
//           className="w-full mt-4 py-2 text-gray-500 text-sm hover:text-gray-700 flex items-center justify-center gap-1"
//         >
//           <Flag className="w-4 h-4" />
//           Terminer plus tard
//         </button>
//       )}
//     </div>
//   )
// }
