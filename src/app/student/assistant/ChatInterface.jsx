
// // app/student/assistant/ChatInterface.jsx - Version complète avec Quiz intégré
// 'use client'

// import { ArrowUp, FileText, ChevronDown, ChevronUp, BookOpen, Lightbulb, Star, Palette, Target, 
//   FileQuestion, Brain,ChevronLeft, GraduationCap, Map, AlertCircle, Zap, Download, Maximize2, RefreshCw, 
//   Image as ImageIcon, CheckCircle, XCircle, Award, ChevronRight, Loader2, RotateCcw, Flag, Sparkles } from 'lucide-react'
// import { useState, useRef, useEffect, useCallback, useMemo } from 'react'
// import Image from 'next/image'
// import { PiFilePdf, PiFileText } from 'react-icons/pi'
// import { useQuiz } from '@/hooks/useQuiz'

// // Configuration des modèles avec leurs logos
// const MODEL_CONFIG = {
//   'deepseek/deepseek-chat': { name: 'DeepSeek', logo: '/models/deepseek.png' },
//   'anthropic/claude-3-haiku': { name: 'Claude', logo: '/models/claude.svg' },
//   'openai/gpt-4o': { name: 'GPT-4o', logo: '/models/chatgpt.png' },
//   'google/gemini-2.5-flash': { name: 'Gemini', logo: '/models/gemini.jpg' },
//   'meta-llama/llama-3.3-70b-instruct': { name: 'Llama', logo: '/models/llama.png' },
//   'qwen/qwen-2.5-72b-instruct': { name: 'Qwen', logo: '/models/qwen.png' },
//   'google/gemini-2.5-flash-image': { 
//     name: 'Nano Banana', 
//     logo: '/models/nano.webp',
//     isImageModel: true
//   },
// }

// // Configuration centralisée des styles
// const SESSION_STYLES = {
//   apprentissage: {
//     gradient: 'from-green-500 to-green-600',
//     button: 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
//     avatar: 'bg-gradient-to-br from-green-500 to-green-600',
//     badge: 'bg-green-100 text-green-700',
//     label: 'Mode Apprentissage',
//     icon: '📚'
//   },
//   evaluation: {
//     gradient: 'from-blue-500 to-blue-600',
//     button: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
//     avatar: 'bg-gradient-to-br from-blue-500 to-blue-600 text-white',
//     badge: 'bg-blue-100 text-blue-700',
//     label: 'Mode Évaluation',
//     icon: '📝'
//   },
//   conseil: {
//     gradient: 'from-purple-500 to-purple-600',
//     button: 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
//     avatar: 'bg-gradient-to-br from-purple-500 to-purple-600',
//     badge: 'bg-purple-100 text-purple-700',
//     label: 'Mode Conseil',
//     icon: '💡'
//   },
//   default: {
//     gradient: 'from-blue-500 to-blue-600',
//     button: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
//     avatar: 'bg-gradient-to-br from-blue-500 to-blue-600',
//     badge: 'bg-blue-100 text-blue-700',
//     label: 'Assistant',
//     icon: '🤖'
//   }
// }

// const GeneratedImage = ({ imageUrl, prompt, onRegenerate }) => {
//   const [isLoading, setIsLoading] = useState(true)
//   const [isFullscreen, setIsFullscreen] = useState(false)
//   const [hasError, setHasError] = useState(false)
//   const [retryKey, setRetryKey] = useState(0)

//   useEffect(() => {
//     console.log('🖼️ GeneratedImage monté avec URL:', imageUrl?.substring(0, 100))
//     if (!imageUrl) {
//       setHasError(true)
//       setIsLoading(false)
//       return
//     }
//     if (imageUrl.startsWith('data:image/')) {
//       console.log('✅ Format base64 détecté')
//     } else if (imageUrl.startsWith('http')) {
//       console.log('🌐 URL HTTP détectée')
//     } else {
//       console.warn('⚠️ Format d\'URL inconnu:', imageUrl.substring(0, 50))
//     }
//   }, [imageUrl])

//   const handleDownload = () => {
//     if (imageUrl.startsWith('data:image/')) {
//       const link = document.createElement('a')
//       link.href = imageUrl
//       link.download = `image-${Date.now()}.png`
//       document.body.appendChild(link)
//       link.click()
//       document.body.removeChild(link)
//     } else {
//       window.open(imageUrl, '_blank')
//     }
//   }

//   const handleRetry = () => {
//     console.log('🔄 Nouvelle tentative de chargement...')
//     setHasError(false)
//     setIsLoading(true)
//     setRetryKey(prev => prev + 1)
//   }

//   if (hasError) {
//     return (
//       <div className="mt-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
//         <div className="flex items-start gap-2">
//           <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
//           <div className="flex-1">
//             <p className="text-sm text-amber-800 font-medium mb-1">L'image n'a pas pu être chargée</p>
//             <p className="text-xs text-amber-700 mb-2">Prompt: "{prompt}"</p>
//             <div className="flex gap-2">
//               <button onClick={handleRetry} className="text-xs bg-amber-200 hover:bg-amber-300 text-amber-800 px-3 py-1 rounded-full transition-colors">
//                 Réessayer
//               </button>
//               {imageUrl && (
//                 <button onClick={() => window.open(imageUrl, '_blank')} className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-700 px-3 py-1 rounded-full transition-colors">
//                   Ouvrir dans un nouvel onglet
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <>
//       <div className="mt-3 relative group">
//         <div className="relative overflow-hidden flex items-start min-h-[200px]">
//           {isLoading && (
//             <div className="absolute inset-0 flex items-center justify-center bg-gray-100/80 z-10">
//               <div className="flex flex-col items-start gap-2">
//                 <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
//                 <span className="text-xs text-gray-500">Chargement de l'image...</span>
//               </div>
//             </div>
//           )}
//           <img
//             key={retryKey}
//             src={imageUrl}
//             alt={prompt || 'Image générée'}
//             className="w-full h-auto max-h-96 object-contain"
//             onLoad={() => {
//               console.log('✅ Image chargée avec succès')
//               setIsLoading(false)
//               setHasError(false)
//             }}
//             onError={(e) => {
//               console.error('❌ Erreur de chargement de l\'image:', e)
//               setIsLoading(false)
//               setHasError(true)
//             }}
//           />
//           {!isLoading && !hasError && (
//             <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
//               <button onClick={() => setIsFullscreen(true)} className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors" title="Agrandir">
//                 <Maximize2 className="w-4 h-4 text-gray-700" />
//               </button>
//               <button onClick={handleDownload} className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors" title="Télécharger">
//                 <Download className="w-4 h-4 text-gray-700" />
//               </button>
//               {onRegenerate && (
//                 <button onClick={onRegenerate} className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors" title="Régénérer">
//                   <RefreshCw className="w-4 h-4 text-gray-700" />
//                 </button>
//               )}
//             </div>
//           )}
//         </div>
//         {prompt && (
//           <p className="mt-2 text-xs text-gray-500 italic">🎨 Prompt: "{prompt}"</p>
//         )}
//       </div>
//       {isFullscreen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setIsFullscreen(false)}>
//           <img src={imageUrl} alt={prompt || 'Image générée'} className="max-w-full max-h-full object-contain" />
//           <button onClick={() => setIsFullscreen(false)} className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
//             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>
//       )}
//     </>
//   )
// }

// const getSuggestions = (sessionType, coursTitle) => {
//   const baseSuggestions = {
//     apprentissage: [
//       { icon: BookOpen, color: 'text-blue-500', bgColor: 'bg-blue-50', text: 'Concepts principaux', prompt: `Explique-moi les concepts principaux du cours` },
//       { icon: Lightbulb, color: 'text-amber-500', bgColor: 'bg-amber-50', text: 'Exemples concrets', prompt: `Donne-moi des exemples concrets basés sur les documents du cours` },
//       { icon: Star, color: 'text-yellow-500', bgColor: 'bg-yellow-50', text: 'Points clés', prompt: `Quels sont les points importants à retenir de ce cours ?` },
//       { icon: Palette, color: 'text-purple-500', bgColor: 'bg-purple-50', text: 'Générer une illustration', prompt: `Génère une image qui illustre le concept principal de ce cours` }
//     ],
//     evaluation: [
//       { icon: Target, color: 'text-red-500', bgColor: 'bg-red-50', text: 'Commencer évaluation', prompt: `Commence le questionnaire` },
//       { icon: FileQuestion, color: 'text-blue-500', bgColor: 'bg-blue-50', text: 'Générer QCM', prompt: `Génère un QCM basé sur les documents` },
//       { icon: Palette, color: 'text-purple-500', bgColor: 'bg-purple-50', text: 'Schéma explicatif', prompt: `Génère un schéma qui résume les points clés à retenir pour l'évaluation` }
//     ],
//     conseil: [
//       { icon: Brain, color: 'text-indigo-500', bgColor: 'bg-indigo-50', text: 'Mémorisation', prompt: `Comment mémoriser efficacement le contenu de ce cours ?` },
//       { icon: GraduationCap, color: 'text-green-500', bgColor: 'bg-green-50', text: 'Méthodes étude', prompt: `Quelles sont les méthodes d'étude recommandées pour ce type de cours ?` },
//       { icon: Target, color: 'text-orange-500', bgColor: 'bg-orange-50', text: 'Préparation évaluation', prompt: `Comment me préparer pour l'évaluation de ce cours ?` },
//       { icon: Map, color: 'text-emerald-500', bgColor: 'bg-emerald-50', text: 'Carte mentale', prompt: `Génère une carte mentale visuelle pour organiser les idées de ce cours` }
//     ]
//   }
//   return baseSuggestions[sessionType] || baseSuggestions.apprentissage
// }

// // ========== COMPOSANT QUIZ INTÉGRÉ ==========

// // Sous-composant pour l'écran de démarrage du QCM
// const QuizStartScreen = ({ onStart, loading, coursTitre }) => {
//   const [questionCount, setQuestionCount] = useState(5)
//   const [difficulty, setDifficulty] = useState('mixed')

//   const difficultyOptions = [
//     { value: 'mixed', label: 'Mixte', icon: Sparkles, color: 'slate' },
//     { value: 'easy', label: 'Facile', icon: Lightbulb, color: 'emerald' },
//     { value: 'medium', label: 'Moyen', icon: Brain, color: 'blue' },
//     { value: 'hard', label: 'Difficile', icon: Award, color: 'amber' }
//   ]

//   return (
//     <div className="max-w-2xl mx-auto py-">
//       <div className="text-center mb-8">
//         <div className="w-16 h-16 bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto mb-4">
//           <Brain className="w-8 h-8 text-slate-600" />
//         </div>
//         <h2 className="text-2xl font-light tracking-wide text-gray-900 mb-2">
//           Prêt pour l'évaluation ?
//         </h2>
//         <p className="text-sm text-gray-500">
//           Un QCM sera généré à partir des documents du cours "{coursTitre}".
//         </p>
//       </div>

//       <div className="bg-gray-50/50 border border-gray-200 p-6 mb-6">
//         <div className="mb-6">
//           <label className="block text-xs font-medium text-gray-600 mb-3">
//             Nombre de questions
//           </label>
//           <div className="flex gap-2">
//             {[3, 5, 7, 10].map(count => (
//               <button
//                 key={count}
//                 onClick={() => setQuestionCount(count)}
//                 className={`flex-1 py-2 text-sm font-medium transition-colors border ${
//                   questionCount === count
//                     ? 'bg-slate-900 text-white border-slate-900'
//                     : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
//                 }`}
//               >
//                 {count}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div>
//           <label className="block text-xs font-medium text-gray-600 mb-3">
//             Difficulté
//           </label>
//           <div className="grid grid-cols-2 gap-2">
//             {difficultyOptions.map(option => {
//               const Icon = option.icon
//               return (
//                 <button
//                   key={option.value}
//                   onClick={() => setDifficulty(option.value)}
//                   className={`flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium transition-colors border ${
//                     difficulty === option.value
//                       ? 'bg-slate-900 text-white border-slate-900'
//                       : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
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

//       <button
//         onClick={() => onStart(questionCount, difficulty)}
//         disabled={loading}
//         className="w-full py-3 bg-slate-900 text-white text-sm font-medium hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//       >
//         {loading ? (
//           <>
//             <Loader2 className="w-4 h-4 animate-spin" />
//             Génération du QCM...
//           </>
//         ) : (
//           <>
//             Commencer le QCM
//             <ChevronRight className="w-4 h-4" />
//           </>
//         )}
//       </button>
//     </div>
//   )
// }

// // Sous-composant pour une question
// const QuizQuestionView = ({ question, selectedOption, showExplanation, isCorrect, onSelectOption, currentIndex, totalQuestions, score }) => {
//   const optionLetters = ['A', 'B', 'C', 'D']

//   const getDifficultyBadge = (difficulty) => {
//     const badges = {
//       easy: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
//       medium: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
//       hard: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' }
//     }
//     const badge = badges[difficulty] || badges.medium
//     return (
//       <span className={`text-xs px-2 py-0.5 border ${badge.bg} ${badge.text} ${badge.border}`}>
//         {difficulty === 'easy' ? 'Facile' : 
//          difficulty === 'medium' ? 'Moyen' : 'Difficile'}
//       </span>
//     )
//   }

//   return (
//     <div className="max-w-2xl mx-auto">
//       <div className="flex items-center justify-between mb-6">
//         <div className="flex items-center gap-3">
//           <span className="text-xs text-gray-500">
//             Question {currentIndex + 1}/{totalQuestions}
//           </span>
//           <span className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 px-2 py-1">
//             Score: {score}/{totalQuestions}
//           </span>
//         </div>
//         {question.difficulty && getDifficultyBadge(question.difficulty)}
//       </div>

//       <div className="bg-gray-50/50 border border-gray-200 p-6 mb-6">
//         <p className="text-base text-gray-900">
//           {question.question}
//         </p>
//       </div>

//       <div className="space-y-3 mb-6">
//         {question.options.map((option, index) => {
//           const isSelected = selectedOption === index
//           const showCorrect = showExplanation && index === question.correctAnswer
//           const showIncorrect = showExplanation && isSelected && !isCorrect
          
//           let optionClasses = 'flex items-start gap-4 p-4 border transition-colors '
          
//           if (showCorrect) {
//             optionClasses += 'bg-emerald-50 border-emerald-300 '
//           } else if (showIncorrect) {
//             optionClasses += 'bg-red-50 border-red-300 '
//           } else if (isSelected) {
//             optionClasses += 'bg-slate-50 border-slate-300 '
//           } else {
//             optionClasses += 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50/50 '
//           }

//           if (showExplanation) {
//             optionClasses += 'cursor-default '
//           } else {
//             optionClasses += 'cursor-pointer '
//           }

//           return (
//             <div 
//               key={index} 
//               onClick={() => !showExplanation && onSelectOption(index)} 
//               className={optionClasses}
//             >
//               <div className={`
//                 w-7 h-7 flex items-center justify-center text-xs font-medium border flex-shrink-0
//                 ${showCorrect ? 'bg-emerald-600 text-white border-emerald-600' :
//                   showIncorrect ? 'bg-red-600 text-white border-red-600' :
//                   isSelected ? 'bg-slate-900 text-white border-slate-900' :
//                   'bg-gray-100 text-gray-600 border-gray-200'}
//               `}>
//                 {optionLetters[index]}
//               </div>
//               <span className="flex-1 text-sm text-gray-700">{option}</span>
//               {showCorrect && <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
//               {showIncorrect && <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />}
//             </div>
//           )
//         })}
//       </div>

//       {showExplanation && (
//         <div className={`p-4 border mb-4 ${
//           isCorrect ? 'bg-emerald-50/50 border-emerald-200' : 'bg-amber-50/50 border-amber-200'
//         }`}>
//           <div className="flex items-start gap-3">
//             {isCorrect ? (
//               <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
//             ) : (
//               <Lightbulb className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
//             )}
//             <div>
//               <p className="text-sm font-medium text-gray-900 mb-1">
//                 {isCorrect ? 'Bonne réponse !' : 'Explication'}
//               </p>
//               <p className="text-sm text-gray-600">
//                 {question.explanation || `La réponse correcte est "${question.options[question.correctAnswer]}".`}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// // Sous-composant pour les résultats
// const QuizResultScreen = ({ quiz, onReset, onReview }) => {
//   const percentage = Math.round((quiz.score / quiz.questions.length) * 100)
  
//   const getMessage = () => {
//     if (percentage >= 80) return "Excellent travail ! Vous maîtrisez bien le sujet."
//     if (percentage >= 60) return "Bon travail ! Continuez à réviser pour vous améliorer."
//     if (percentage >= 40) return "Pas mal. Un peu plus de révision et vous serez au top !"
//     return "Ne vous découragez pas. C'est en pratiquant qu'on apprend !"
//   }

//   return (
//     <div className="max-w-2xl mx-auto py-">
//       <div className="text-center mb-8">
//         <div className={`w-20 h-20 border flex items-center justify-center mx-auto mb-4 ${
//           percentage >= 60 
//             ? 'bg-emerald-50 border-emerald-200' 
//             : 'bg-amber-50 border-amber-200'
//         }`}>
//           <Award className={`w-10 h-10 ${
//             percentage >= 60 ? 'text-emerald-600' : 'text-amber-600'
//           }`} />
//         </div>
//         <h2 className="text-2xl font-light tracking-wide text-gray-900 mb-2">
//           QCM terminé !
//         </h2>
//         <p className="text-sm text-gray-500 mb-4">{getMessage()}</p>
        
//         <div className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200 px-6 py-3">
//           <span className="text-3xl font-light text-gray-900">{quiz.score}</span>
//           <span className="text-xl text-gray-400">/</span>
//           <span className="text-xl text-gray-500">{quiz.questions.length}</span>
//           <span className="ml-2 text-xs text-gray-500">({percentage}%)</span>
//         </div>
//       </div>

//       <div className="bg-gray-50/50 border border-gray-200 p-6 mb-6">
//         <h3 className="text-sm font-medium text-gray-700 mb-4">Récapitulatif</h3>
//         <div className="space-y-3">
//           {quiz.questions.map((q, index) => {
//             const userAnswer = quiz.userAnswers[index]
//             const isCorrect = userAnswer !== null && userAnswer === q.correctAnswer
            
//             return (
//               <div key={index} className="flex items-center gap-3">
//                 <div className={`w-7 h-7 flex items-center justify-center text-xs border ${
//                   isCorrect ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
//                   userAnswer !== null ? 'bg-red-50 text-red-700 border-red-200' : 
//                   'bg-gray-100 text-gray-500 border-gray-200'
//                 }`}>
//                   {index + 1}
//                 </div>
//                 <span className="text-sm text-gray-600 truncate flex-1">{q.question}</span>
//                 {isCorrect ? (
//                   <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
//                 ) : userAnswer !== null ? (
//                   <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
//                 ) : (
//                   <span className="text-xs text-gray-400">Non répondu</span>
//                 )}
//               </div>
//             )
//           })}
//         </div>
//       </div>

//       <div className="flex gap-3">
//         <button
//           onClick={onReset}
//           className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
//         >
//           <RotateCcw className="w-4 h-4" />
//           Nouveau QCM
//         </button>
//         <button
//           onClick={onReview}
//           className="flex-1 py-3 bg-slate-900 text-white text-sm hover:bg-black transition-colors flex items-center justify-center gap-2"
//         >
//           <BookOpen className="w-4 h-4" />
//           Revoir les questions
//         </button>
//       </div>
//     </div>
//   )
// }

// // ========== COMPOSANT PRINCIPAL CHATINTERFACE ==========

// export default function ChatInterface({ 
//   messages, 
//   loading, 
//   error, 
//   onSendMessage,
//   sessionType,
//   user,
//   coursInfo,
//   hasDocuments = false,
//   documentsCount = 0,
//   noteProfesseur = null,
//   isGeneratingImage = false,
//   sessionId = null,
//   currentModel = null 
  
// }) {
//   const [input, setInput] = useState('')
//   const [expandedSources, setExpandedSources] = useState({})
//   const messagesEndRef = useRef(null)
//   const inputRef = useRef(null)
//   const textareaRef = useRef(null)
  
//   // État pour le mode QCM
//   const [showQuiz, setShowQuiz] = useState(false)
//   const [quizReviewMode, setQuizReviewMode] = useState(false)

//   const styles = SESSION_STYLES[sessionType] || SESSION_STYLES.default
//   const suggestions = getSuggestions(sessionType, coursInfo?.titre)
//   // const modelInfo = MODEL_CONFIG[coursInfo?.model_preference] || MODEL_CONFIG['deepseek/deepseek-chat']
// const modelInfo = MODEL_CONFIG[currentModel] || MODEL_CONFIG[coursInfo?.model_preference] || MODEL_CONFIG['deepseek/deepseek-chat']
//   // Hook du quiz
//   const {
//     quiz,
//     currentQuestion,
//     selectedOption: quizSelectedOption,
//     showExplanation: quizShowExplanation,
//     isCorrect: quizIsCorrect,
//     loading: quizLoading,
//     progress: quizProgress,
//     totalQuestions,
//     currentIndex,
//     score,
//     generateQuiz,
//     selectOption,
//     nextQuestion,
//     resetQuiz,
//     finishQuiz
//   } = useQuiz({
//     userId: user?.id,
//     coursId: coursInfo?.id,
//     sessionId: sessionId,
//     coursInfo,
//     onCreditConsumed: () => {}
//   })

//   // Scroll automatique
//   const scrollToBottom = useCallback(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
//   }, [])

//   useEffect(() => {
//     if (!showQuiz) {
//       scrollToBottom()
//     }
//   }, [messages, scrollToBottom, showQuiz])

//   useEffect(() => {
//     if (!loading && !isGeneratingImage && !showQuiz) {
//       inputRef.current?.focus()
//     }
//   }, [loading, isGeneratingImage, showQuiz])

//   const adjustTextareaHeight = useCallback(() => {
//     const textarea = textareaRef.current
//     if (textarea) {
//       textarea.style.height = 'auto'
//       textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px'
//     }
//   }, [])

//   useEffect(() => {
//     adjustTextareaHeight()
//   }, [input, adjustTextareaHeight])

//   const handleSubmit = useCallback(async (e) => {
//     e.preventDefault()
//     if (!input.trim() || loading || isGeneratingImage) return

//     const message = input
//     setInput('')
//     setTimeout(() => {
//       if (textareaRef.current) {
//         textareaRef.current.style.height = 'auto'
//       }
//     }, 0)
//     await onSendMessage(message)
//   }, [input, loading, isGeneratingImage, onSendMessage])

//   const getIntroMessage = useCallback(() => {
//     const firstName = user?.full_name?.split(' ')[0] || ''
//     const professeurNom = coursInfo?.professeur?.full_name?.split(' ')[0] || 'votre professeur'
    
//     const messagesMap = {
//       evaluation: `Bonjour ${firstName} ! Je suis votre assistant pour l'évaluation du cours "${coursInfo?.titre || 'ce cours'}". Je vais vous aider à vous préparer en vous posant des questions basées sur le contenu fourni par ${professeurNom}. Répondez et je vous corrigerai !`,
//       apprentissage: `Bonjour ${firstName} ! Je suis ravi de vous aider à apprendre "${coursInfo?.titre || 'ce cours'}" préparé par ${professeurNom}. Posez-moi toutes vos questions, je m'appuierai sur les documents du cours pour vous expliquer clairement. Je peux aussi générer des images et des schémas pour illustrer les concepts !`,
//       conseil: `Bonjour ${firstName} ! Je vais vous donner des conseils spécifiques pour étudier efficacement "${coursInfo?.titre || 'ce cours'}" de ${professeurNom}. Je peux également générer des visuels pour vous aider à organiser vos idées. Que voulez-vous savoir ?`,
//       default: `Bonjour ${firstName} ! Comment puis-je vous aider pour le cours "${coursInfo?.titre || 'ce cours'}" ?`
//     }
    
//     return messagesMap[sessionType] || messagesMap.default
//   }, [user, coursInfo, sessionType])

//   const extractDocumentReferences = useCallback((content) => {
//     if (!content) return []
//     const references = []
//     const docPattern = /\[Document (\d+)\]/g
//     let match
    
//     while ((match = docPattern.exec(content)) !== null) {
//       references.push(parseInt(match[1]))
//     }
    
//     return [...new Set(references)]
//   }, [])

//   const toggleSource = useCallback((index) => {
//     setExpandedSources(prev => ({
//       ...prev,
//       [index]: !prev[index]
//     }))
//   }, [])

//   const formatText = useCallback((text) => {
//     if (!text) return <span> </span>
    
//     const lines = text.split('\n')
//     const elements = []
//     let inList = false
//     let listType = null
//     let listItems = []
//     let listStartIndex = 0

//     const flushList = () => {
//       if (listItems.length > 0) {
//         const ListTag = listType === 'ul' ? 'ul' : 'ol'
//         elements.push(
//           <ListTag key={`list-${listStartIndex}`} className={`${listType === 'ul' ? 'list-disc' : 'list-decimal'} pl-5 my-3 space-y-1.5`}>
//             {listItems}
//           </ListTag>
//         )
//         listItems = []
//         inList = false
//         listType = null
//       }
//     }

//     for (let i = 0; i < lines.length; i++) {
//       const line = lines[i]
//       const trimmedLine = line.trim()

//       if (trimmedLine.startsWith('# ')) {
//         flushList()
//         elements.push(<h1 key={i} className="text-2xl font-bold mt-5 mb-3 text-gray-800 border-b border-gray-200 pb-2">{formatInlineMarkdown(trimmedLine.substring(2))}</h1>)
//         continue
//       }
      
//       if (trimmedLine.startsWith('## ')) {
//         flushList()
//         elements.push(<h2 key={i} className="text-xl font-bold mt-4 mb-2 text-gray-800">{formatInlineMarkdown(trimmedLine.substring(3))}</h2>)
//         continue
//       }
      
//       if (trimmedLine.startsWith('### ')) {
//         flushList()
//         elements.push(<h3 key={i} className="text-lg font-semibold mt-3 mb-2 text-gray-800">{formatInlineMarkdown(trimmedLine.substring(4))}</h3>)
//         continue
//       }

//       if (trimmedLine.match(/^[-*•]\s/)) {
//         if (!inList) {
//           flushList()
//           inList = true
//           listType = 'ul'
//           listStartIndex = i
//         }
//         const listItem = trimmedLine.replace(/^[-*•]\s/, '')
//         listItems.push(<li key={i} className="text-gray-700 leading-relaxed">{formatInlineMarkdown(listItem)}</li>)
//         continue
//       }

//       if (trimmedLine.match(/^\d+\.\s/)) {
//         if (!inList) {
//           flushList()
//           inList = true
//           listType = 'ol'
//           listStartIndex = i
//         }
//         const listItem = trimmedLine.replace(/^\d+\.\s/, '')
//         listItems.push(<li key={i} className="text-gray-700 leading-relaxed">{formatInlineMarkdown(listItem)}</li>)
//         continue
//       }

//       if (trimmedLine === '') {
//         flushList()
//         elements.push(<br key={i} />)
//         continue
//       }

//       flushList()
      
//       if (trimmedLine.startsWith('```')) {
//         let codeContent = ''
//         let j = i + 1
//         while (j < lines.length && !lines[j].trim().startsWith('```')) {
//           codeContent += lines[j] + '\n'
//           j++
//         }
//         elements.push(<pre key={i} className="bg-gray-900 text-gray-100 p-3 my-3 overflow-x-auto text-sm font-mono rounded"><code>{codeContent.trim()}</code></pre>)
//         i = j
//         continue
//       }

//       if (trimmedLine.startsWith('> ')) {
//         elements.push(<blockquote key={i} className="border-l-4 border-blue-400 pl-4 my-3 text-gray-600 italic">{formatInlineMarkdown(trimmedLine.substring(2))}</blockquote>)
//         continue
//       }

//       if (trimmedLine.match(/^[-*_]{3,}$/)) {
//         elements.push(<hr key={i} className="my-4 border-gray-200" />)
//         continue
//       }

//       elements.push(<p key={i} className="mb-3 leading-relaxed text-gray-700">{formatInlineMarkdown(line)}</p>)
//     }

//     flushList()
//     return elements
//   }, [])

//   const formatInlineMarkdown = useCallback((text) => {
//     if (!text) return text
//     let result = text
//     result = result.replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1.5 py-0.5 text-sm font-mono text-red-600 rounded">$1</code>')
//     result = result.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold">$1</strong>')
//     result = result.replace(/__([^_]+)__/g, '<strong class="font-bold">$1</strong>')
//     result = result.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>')
//     result = result.replace(/_([^_]+)_/g, '<em class="italic">$1</em>')
//     result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" class="text-blue-600 hover:underline">$1</a>')
//     return <span dangerouslySetInnerHTML={{ __html: result }} />
//   }, [])

//   const getInitials = useCallback((name) => {
//     if (!name) return '?'
//     return name.split(' ').map(part => part.charAt(0).toUpperCase()).join('').slice(0, 2)
//   }, [])

//   const Avatar = useCallback(({ role, name, image }) => {
//     if (role === 'user') {
//       if (image) {
//         return <img src={image} alt={name} className="w-8 h-8 rounded-full object-cover border-2 border-green-200 flex-shrink-0" />
//       }
//       return <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{getInitials(name)}</div>
//     }
//     return <div className={`w-8 h-8 ${styles.avatar} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-sm`}>AI</div>
//   }, [styles.avatar, getInitials])

//   const SuggestionsList = useCallback(() => {
//     if (messages.length > 0) return null
//     const currentSuggestions = getSuggestions(sessionType, coursInfo?.titre)
    
//     return (
//       <div className="max-w-3xl mx-auto mt-4">
//         <div className="flex flex-wrap gap-2">
//           {currentSuggestions.map((suggestion, idx) => {
//             const IconComponent = suggestion.icon
//             return (
//               <button
//                 key={idx}
//                 onClick={() => setInput(suggestion.prompt)}
//                 className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-gray-50 to-white border border-gray-200/80 shadow-sm hover:shadow transition-all duration-200 hover:border-gray-300 hover:scale-[1.02] active:scale-[0.98]"
//               >
//                 <IconComponent className={`w-4 h-4 ${suggestion.color} transition-transform group-hover:scale-110`} />
//                 <span className="text-sm text-gray-600 group-hover:text-gray-800">{suggestion.text}</span>
//               </button>
//             )
//           })}
//         </div>
//       </div>
//     )
//   }, [messages.length, sessionType, coursInfo?.titre])

//   // Gestionnaire pour démarrer le quiz
//   const handleStartQuiz = async (questionCount, difficulty) => {
//     await generateQuiz(questionCount, difficulty)
//   }

//   // Gestionnaire pour passer à la question suivante
//   const handleNextQuestion = () => {
//     nextQuestion()
//   }

//   // Gestionnaire pour réinitialiser le quiz
//   const handleResetQuiz = () => {
//     resetQuiz()
//     setQuizReviewMode(false)
//   }

//   // Gestionnaire pour revoir les questions
//   const handleReviewQuiz = () => {
//     setQuizReviewMode(true)
//   }

//   // Gestionnaire pour fermer le quiz
//   const handleCloseQuiz = () => {
//     setShowQuiz(false)
//     resetQuiz()
//     setQuizReviewMode(false)
//   }

//   return (
//     <div className="flex-1 pb-28 pt-4 flex flex-col min-w-0">
//       {/* Zone des messages OU Zone du Quiz */}
//       <div className="flex-1 overflow-y-auto  space-y-4">
//         {/* Bouton pour revenir au chat depuis le quiz */}
//         {showQuiz && (
//           <div className="max-w-3xl mx-auto mb-4">
//             <button
//               onClick={handleCloseQuiz}
//               className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
//             >
//               <ChevronLeft className="w-4 h-4" />
//               Retour au chat
//             </button>
//           </div>
//         )}

//         {/* CONTENU PRINCIPAL : Chat ou Quiz */}
//         {showQuiz ? (
//           // ========== ZONE QUIZ ==========
//           <div className="max-w-3xl mx-auto w-full">
//             {!quiz ? (
//               // Écran de démarrage
//               <QuizStartScreen 
//                 onStart={handleStartQuiz} 
//                 loading={quizLoading}
//                 coursTitre={coursInfo?.titre}
//               />
//             ) : quiz.completed && !quizReviewMode ? (
//               // Écran de résultats
//               <QuizResultScreen 
//                 quiz={quiz}
//                 onReset={handleResetQuiz}
//                 onReview={handleReviewQuiz}
//               />
//             ) : (
//               // Question active ou mode révision
//               <>
//                 {/* Barre de progression (sauf en mode révision) */}
//                 {!quizReviewMode && (
//                   <div className="mb-6">
//                     <div className="flex items-center justify-between mb-2">
//                       <span className="text-sm font-medium text-gray-600">Progression</span>
//                       <span className="text-sm text-gray-500">{currentIndex + 1}/{totalQuestions}</span>
//                     </div>
//                     <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                       <div 
//                         className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
//                         style={{ width: `${quizProgress}%` }}
//                       />
//                     </div>
//                   </div>
//                 )}

//                 {/* Navigation en mode révision */}
//                 {quizReviewMode && (
//                   <div className="mb-6">
//                     <button
//                       onClick={() => setQuizReviewMode(false)}
//                       className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
//                     >
//                       ← Retour aux résultats
//                     </button>
//                     <div className="mt-4 flex flex-wrap gap-2">
//                       {quiz.questions.map((_, index) => {
//                         const userAnswer = quiz.userAnswers[index]
//                         const isCorrect = userAnswer !== null && userAnswer === quiz.questions[index].correctAnswer
                        
//                         return (
//                           <button
//                             key={index}
//                             onClick={() => {
//                               // En mode révision, on pourrait naviguer entre les questions
//                               // Pour simplifier, on affiche juste la première
//                             }}
//                             className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
//                               isCorrect
//                                 ? 'bg-green-100 text-green-700 border border-green-300'
//                                 : userAnswer !== null
//                                   ? 'bg-red-100 text-red-700 border border-red-300'
//                                   : 'bg-gray-100 text-gray-600 border border-gray-200'
//                             }`}
//                           >
//                             {index + 1}
//                           </button>
//                         )
//                       })}
//                     </div>
//                   </div>
//                 )}

//                 {/* Question */}
//                 {currentQuestion && !quizReviewMode && (
//                   <>
//                     <QuizQuestionView
//                       question={currentQuestion}
//                       selectedOption={quizSelectedOption}
//                       showExplanation={quizShowExplanation}
//                       isCorrect={quizIsCorrect}
//                       onSelectOption={selectOption}
//                       currentIndex={currentIndex}
//                       totalQuestions={totalQuestions}
//                       score={score}
//                     />

//                     {/* Bouton suivant */}
//                     {quizShowExplanation && !quiz.completed && (
//                       <button
//                         onClick={handleNextQuestion}
//                         className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2 mt-6"
//                       >
//                         {currentIndex === totalQuestions - 1 ? 'Voir les résultats' : 'Question suivante'}
//                         <ChevronRight className="w-5 h-5" />
//                       </button>
//                     )}

//                     {/* Bouton terminer */}
//                     {!quizShowExplanation && !quiz.completed && (
//                       <button
//                         onClick={finishQuiz}
//                         className="w-full mt-4 py-2 text-gray-500 text-sm hover:text-gray-700 flex items-center justify-center gap-1"
//                       >
//                         <Flag className="w-4 h-4" />
//                         Terminer plus tard
//                       </button>
//                     )}
//                   </>
//                 )}

//                 {/* Mode révision - afficher toutes les questions avec leurs réponses */}
//                 {quizReviewMode && (
//                   <div className="space-y-8">
//                     {quiz.questions.map((q, index) => {
//                       const userAnswer = quiz.userAnswers[index]
//                       const isCorrect = userAnswer !== null && userAnswer === q.correctAnswer
//                       const optionLetters = ['A', 'B', 'C', 'D']
                      
//                       return (
//                         <div key={index} className="border border-gray-200  p-6">
//                           <div className="flex items-center gap-3 mb-4">
//                             <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
//                               isCorrect ? 'bg-green-100 text-green-700' : 
//                               userAnswer !== null ? 'bg-red-100 text-red-700' : 
//                               'bg-gray-200 text-gray-500'
//                             }`}>
//                               {index + 1}
//                             </div>
//                             <p className="font-medium text-gray-900">{q.question}</p>
//                           </div>
                          
//                           <div className="space-y-2 ml-11">
//                             {q.options.map((option, optIndex) => {
//                               const isUserAnswer = userAnswer === optIndex
//                               const isCorrectAnswer = optIndex === q.correctAnswer
                              
//                               return (
//                                 <div key={optIndex} className={`flex items-center gap-3 p-3 rounded- ${
//                                   isCorrectAnswer ? 'bg-green-50 border border-green-200' :
//                                   isUserAnswer && !isCorrect ? 'bg-red-50 border border-red-200' :
//                                   'bg-gray-50'
//                                 }`}>
//                                   <span className="w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center text-xs font-medium">
//                                     {optionLetters[optIndex]}
//                                   </span>
//                                   <span className="flex-1 text-sm">{option}</span>
//                                   {isCorrectAnswer && <CheckCircle className="w-4 h-4 text-green-500" />}
//                                   {isUserAnswer && !isCorrect && <XCircle className="w-4 h-4 text-red-500" />}
//                                 </div>
//                               )
//                             })}
//                           </div>
                          
//                           {q.explanation && (
//                             <p className="ml-11 mt-3 text-sm text-gray-600 bg-blue-50 p-3 ">
//                               💡 {q.explanation}
//                             </p>
//                           )}
//                         </div>
//                       )
//                     })}
                    
//                     <button
//                       onClick={() => setQuizReviewMode(false)}
//                       className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all"
//                     >
//                       Retour aux résultats
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         ) : (
//           // ========== ZONE CHAT (EXISTANTE) ==========
//           <>
//             {/* Bouton pour démarrer le QCM (uniquement en mode évaluation) */}
//             {sessionType === 'evaluation' && messages.length === 0 && (
//               <div className="max-w-3xl mx-auto">
//                 <button
//                   onClick={() => setShowQuiz(true)}
//                   className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm -medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-3 mb-6"
//                 >
//                   <Brain className="w-5 h-5" />
//                   Commencer un QCM
//                 </button>
//               </div>
//             )}

//             {/* Affichage du modèle IA utilisé */}
//             {messages.length === 0 && (
//               <div className="max-w-3xl mx-auto mb-4">
//                 <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200">
//                   {modelInfo.logo && (
//                     <Image src={modelInfo.logo} alt={modelInfo.name} width={16} height={16} className="object-contain" />
//                   )}
//                   <span className="text-xs text-gray-600">
//                     Assistant propulsé par <span className="font-medium">{modelInfo.name}</span>
//                   </span>
//                   <span className="text-xs text-purple-600 ml-2 border-l border-gray-300 pl-2">
//                     <ImageIcon className="w-3 h-3 inline mr-1" />
//                     Génération d'images disponible
//                   </span>
//                 </div>
//               </div>
//             )}

//             {/* Message d'avertissement si pas de documents */}
//             {!hasDocuments && messages.length === 0 && (
//               <div className="max-w-3xl mx-auto border border-amber-200 p-4">
//                 <div className="flex items-start gap-3">
//                   <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
//                   <div>
//                     <p className="font-medium text-amber-800 mb-1">Aucun document disponible pour ce cours</p>
//                     <p className="text-sm text-amber-700">
//                       Les réponses de l'assistant seront limitées car aucun document n'a été ajouté à ce cours.
//                     </p>
//                     {coursInfo?.professeur && (
//                       <p className="text-xs text-amber-600 mt-2">
//                         Contactez {coursInfo.professeur.full_name} pour obtenir les supports de cours
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Message d'intro */}
//             {messages.length === 0 && (
//               <div className="max-w-3xl mx-auto">
//                 <div className="bg-gradient-to-br p-6">
//                   <div className="flex items-start gap-4">
//                     <div className="w-12 h-12 items-center justify-center text-white text-xl font-bold">
//                       <img src="/models/star.png" alt="Assistant" />
//                     </div>
//                     <div className="flex-1">
//                       <p className="font-semibold text-gray-900 mb-2">Assistant d'étude</p>
//                       <p className="text-gray-700 leading-relaxed">{getIntroMessage()}</p>
//                       {hasDocuments && (
//                         <div className="mt-3 items-center gap-2 text-xs text-blue-600 bg-blue-100 inline-flex px-3 py-1">
//                           <PiFilePdf className="w-3 h-3" />
//                           <span>{documentsCount} document(s) disponible(s)</span>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <SuggestionsList />
//               </div>
//             )}

//             {/* Messages */}
//             {messages.map((msg, index) => {
//               const references = msg.role === 'assistant' ? extractDocumentReferences(msg.content) : []
//               const hasImage = msg.imageUrl
              
//               return (
//                 <div key={index} className={`flex items-start gap-3 max-w-3xl mx-auto ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
//                   <Avatar role={msg.role} name={user?.full_name} image={user?.profile_image} />
                  
//                   <div className={`flex-1 ${msg.role === 'user' ? 'flex justify-end' : ''}`}>
//                     <div className={`inline-block px-4 py-3 text-left max-w-full ${
//                       msg.role === 'user' 
//                         ? `${styles.avatar} text-white shadow-lg rounded-2xl rounded-tr-none`
//                         : 'bg-gray text-gray-800 rounded-2xl rounded-tl-none'
//                     }`}>
//                       <div className={`max-w-none ${
//                         msg.role === 'user' 
//                           ? 'text-white [&_*]:!text-white [&_p]:!text-white [&_li]:!text-white'
//                           : 'prose prose-sm'
//                       }`}>
//                         {formatText(msg.content)}
//                       </div>
                      
//                       {hasImage && (
//                         <GeneratedImage 
//                           imageUrl={msg.imageUrl}
//                           prompt={msg.imagePrompt}
//                           onRegenerate={msg.imagePrompt ? () => onSendMessage(`Régénère l'image: ${msg.imagePrompt}`) : null}
//                         />
//                       )}
                      
//                       {references.length > 0 && msg.role === 'assistant' && (
//                         <div className="mt-3 pt-3 border-t border-gray-200">
//                           <button onClick={() => toggleSource(index)} className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
//                             <FileText className="w-3 h-3" />
//                             <span>{references.length} source(s)</span>
//                             {expandedSources[index] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
//                           </button>
                          
//                           {expandedSources[index] && (
//                             <div className="mt-2 text-xs text-gray-500 space-y-1">
//                               {references.map((ref, i) => (
//                                 <div key={i} className="flex items-center gap-1">
//                                   <span className="w-1 h-1 bg-gray-400 rounded-full" />
//                                   <span>Document {ref}</span>
//                                 </div>
//                               ))}
//                             </div>
//                           )}
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               )
//             })}

//             {/* Indicateur de chargement */}
//             {(loading || isGeneratingImage) && (
//               <div className="flex items-center gap-3 max-w-3xl mx-auto">
//                 <div className={`w-8 h-8 ${styles.avatar} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
//                   AI
//                 </div>
//                 <div className="bg-gray-100 rounded-2xl rounded-tl-none px-4 py-3">
//                   <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
//                     <span className="text-sm text-gray-500">
//                       {isGeneratingImage ? '🎨 Génération de l\'image en cours...' : 'Réflexion en cours...'}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Erreur */}
//             {error && (
//               <div className="max-w-3xl mx-auto bg-red-50 border border-red-200 p-4">
//                 <div className="flex items-center gap-2 text-red-700">
//                   <AlertCircle className="w-5 h-5" />
//                   <span className="text-sm">{error}</span>
//                 </div>
//               </div>
//             )}

//             <div ref={messagesEndRef} />
//           </>
//         )}
//       </div>

//       {/* Zone de saisie - Uniquement affichée en mode chat */}
//       {!showQuiz && (
//         <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-3xl px-4 pb-4 pt-2">
//           <div className="absolute inset-0 -top-8 bg-gradient-to-t from-white via-white to-transparent pointer-events-none" />
          
//           <form onSubmit={handleSubmit} className="w-full relative">
//             <div className={`relative flex flex-col bg-white rounded-3xl border shadow-lg transition-all duration-300 ${
//               loading || isGeneratingImage 
//                 ? 'border-purple-200 shadow-purple-100/50' 
//                 : 'border-gray-200/80 shadow-gray-200/50 hover:shadow-xl hover:border-gray-300'
//             } focus-within:border-purple-400 focus-within:shadow-xl focus-within:shadow-purple-100/50 ${
//               input.trim() ? 'ring-2 ring-purple-200/50' : ''
//             }`}>
//               <textarea
//                 ref={textareaRef}
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === 'Enter' && !e.shiftKey) {
//                     e.preventDefault()
//                     handleSubmit(e)
//                   }
//                 }}
//                 placeholder={
//                   isGeneratingImage 
//                     ? "🎨 Génération de l'image en cours..." 
//                     : loading 
//                       ? "💭 L'assistant réfléchit..."
//                       : `✨ Posez votre question ou demandez une image sur "${coursInfo?.titre || 'le cours'}"...`
//                 }
//                 disabled={loading || isGeneratingImage}
//                 rows={1}
//                 className="w-full px-5 pt-4 pb-3 bg-transparent text-gray-700 placeholder:text-gray-400 text-base leading-relaxed focus:outline-none resize-none overflow-y-auto max-h-[200px] disabled:opacity-60 disabled:cursor-not-allowed"
//                 style={{ minHeight: '56px', scrollbarWidth: 'thin', scrollbarColor: '#CBD5E1 transparent' }}
//               />

//               <div className="flex items-center justify-between px-3 pb-3 pt-1">
//                 <div className="flex items-center gap-2">
//                   {hasDocuments && (
//                     <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-purple-50 rounded-full">
//                       <FileText className="w-3.5 h-3.5 text-purple-500" />
//                       <span className="text-xs font-medium text-purple-600">
//                         {documentsCount} document{documentsCount > 1 ? 's' : ''}
//                       </span>
//                     </div>
//                   )}
                  
//                   {(input.toLowerCase().includes('image') || input.toLowerCase().includes('génère')) && (
//                     <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full">
//                       <ImageIcon className="w-3.5 h-3.5 text-purple-500" />
//                       <span className="text-xs font-medium text-purple-600">Mode image activé</span>
//                     </div>
//                   )}
//                 </div>

//                 <div className="flex items-center gap-1">
//                   {input.length > 0 && (
//                     <span className="text-xs text-gray-400 mr-2">{input.length}</span>
//                   )}

//                   <button
//                     type="submit"
//                     disabled={loading || isGeneratingImage || !input.trim()}
//                     className={`relative group p-2.5 rounded-full transition-all duration-300 ease-out ${
//                       input.trim() && !loading && !isGeneratingImage
//                         ? `${styles.button} text-white shadow-md hover:shadow-lg hover:scale-105`
//                         : 'bg-gray-200 text-gray-400 cursor-not-allowed'
//                     } disabled:cursor-not-allowed`}
//                     aria-label="Envoyer le message"
//                   >
//                     {input.trim() && !loading && !isGeneratingImage && (
//                       <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
//                     )}
                    
//                     {loading || isGeneratingImage ? (
//                       <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                     ) : (
//                       <ArrowUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
//                     )}
//                   </button>
//                 </div>
//               </div>
//             </div>

//             <div className="absolute -bottom-6 right-3 text-xs text-gray-400">
//               <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 text-[10px] font-mono">↵</kbd>
//               <span className="ml-1">Envoyer</span>
//               <span className="mx-1">•</span>
//               <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 text-[10px] font-mono">⇧↵</kbd>
//               <span className="ml-1">Nouvelle ligne</span>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   )
// }


// app/student/assistant/ChatInterface.jsx - Version complète avec Quiz intégré + Tutoriel interactif
'use client'

import { ArrowUp, FileText, ChevronDown, ChevronUp, BookOpen, Lightbulb, Star, Palette, Target, 
  FileQuestion, Brain,ChevronLeft, GraduationCap, Map, AlertCircle, Zap, Download, Maximize2, RefreshCw, 
  Image as ImageIcon, CheckCircle, XCircle, Award, ChevronRight, Loader2, RotateCcw, Flag, Sparkles,
  X, HelpCircle, MessageSquare, ImageIcon as TutorialImageIcon, FileQuestionIcon, Info } from 'lucide-react'
import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { PiFilePdf, PiFileText } from 'react-icons/pi'
import { useQuiz } from '@/hooks/useQuiz'

// Configuration des modèles avec leurs logos
const MODEL_CONFIG = {
  'deepseek/deepseek-chat': { name: 'DeepSeek', logo: '/models/deepseek.png' },
  'anthropic/claude-3-haiku': { name: 'Claude', logo: '/models/claude.svg' },
  'openai/gpt-4o': { name: 'GPT-4o', logo: '/models/chatgpt.png' },
  'google/gemini-2.5-flash': { name: 'Gemini', logo: '/models/gemini.jpg' },
  'meta-llama/llama-3.3-70b-instruct': { name: 'Llama', logo: '/models/llama.png' },
  'qwen/qwen-2.5-72b-instruct': { name: 'Qwen', logo: '/models/qwen.png' },
  'google/gemini-2.5-flash-image': { 
    name: 'Nano Banana', 
    logo: '/models/nano.webp',
    isImageModel: true
  },
}

// Configuration centralisée des styles
const SESSION_STYLES = {
  apprentissage: {
    gradient: 'from-green-500 to-green-600',
    button: 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
    avatar: 'bg-gradient-to-br from-green-500 to-green-600',
    badge: 'bg-green-100 text-green-700',
    label: 'Mode Apprentissage',
    icon: '📚'
  },
  evaluation: {
    gradient: 'from-blue-500 to-blue-600',
    button: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
    avatar: 'bg-gradient-to-br from-blue-500 to-blue-600 text-white',
    badge: 'bg-blue-100 text-blue-700',
    label: 'Mode Évaluation',
    icon: '📝'
  },
  conseil: {
    gradient: 'from-purple-500 to-purple-600',
    button: 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
    avatar: 'bg-gradient-to-br from-purple-500 to-purple-600',
    badge: 'bg-purple-100 text-purple-700',
    label: 'Mode Conseil',
    icon: '💡'
  },
  default: {
    gradient: 'from-blue-500 to-blue-600',
    button: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
    avatar: 'bg-gradient-to-br from-blue-500 to-blue-600',
    badge: 'bg-blue-100 text-blue-700',
    label: 'Assistant',
    icon: '🤖'
  }
}

// ========== COMPOSANT TUTORIAL INTERACTIF ==========
const InteractiveTutorial = ({ onComplete, sessionType, onSkip }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const tutorialSteps = [
    {
      id: 'welcome',
      title: 'Bienvenue !',
      subtitle: 'Votre assistant d\'étude intelligent',
      description: 'Découvrons ensemble comment utiliser cet assistant pour optimiser votre apprentissage.',
      icon: GraduationCap,
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'bg-indigo-50',
      emoji: '🎓',
      image: '/tutorial/welcome.svg',
      features: [
        { icon: MessageSquare, text: 'Posez des questions', color: 'text-blue-600', bg: 'bg-blue-50' },
        { icon: TutorialImageIcon, text: 'Générez des images', color: 'text-purple-600', bg: 'bg-purple-50' },
        { icon: FileQuestionIcon, text: 'Faites des QCM', color: 'text-emerald-600', bg: 'bg-emerald-50' },
      ]
    },
    {
      id: 'question',
      title: 'Posez vos questions',
      subtitle: 'Obtenez des réponses précises',
      description: 'Tapez votre question dans la zone de texte en bas de l\'écran. L\'assistant analyse vos documents de cours pour vous répondre avec précision.',
      icon: MessageSquare,
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-50',
      emoji: '💭',
      tips: [
        { icon: Target, text: 'Soyez précis dans vos questions pour des réponses plus pertinentes' },
        { icon: Zap, text: 'Appuyez sur Entrée pour envoyer, Shift+Entrée pour nouvelle ligne' },
        { icon: Sparkles, text: 'L\'assistant cite les documents sources dans ses réponses' },
      ],
      highlightElement: 'input-area'
    },
    {
      id: 'image',
      title: 'Générez des illustrations',
      subtitle: 'Visualisez les concepts',
      description: 'Demandez à l\'assistant de créer des images, schémas ou cartes mentales. Parfait pour comprendre les concepts complexes !',
      icon: TutorialImageIcon,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      emoji: '🎨',
      tips: [
        { icon: Lightbulb, text: 'Écrivez "Génère une image de..." ou "Crée un schéma..."' },
        { icon: Download, text: 'Téléchargez les images générées en un clic' },
        { icon: Maximize2, text: 'Agrandissez les images pour les voir en plein écran' },
      ],
      highlightElement: 'image-feature'
    },
    {
      id: 'quiz',
      title: 'Évaluez vos connaissances',
      subtitle: 'Testez-vous avec des QCM',
      description: sessionType === 'evaluation' 
        ? 'Cliquez sur "Commencer un QCM" pour lancer une évaluation basée sur vos documents de cours. Choisissez le nombre de questions et la difficulté !'
        : 'Passez en mode évaluation pour accéder aux QCM générés automatiquement à partir de vos cours.',
      icon: FileQuestionIcon,
      color: 'from-emerald-500 to-green-600',
      bgColor: 'bg-emerald-50',
      emoji: '📝',
      tips: [
        { icon: Brain, text: 'Les questions sont générées à partir de vos documents de cours' },
        { icon: Award, text: 'Recevez votre score et des explications détaillées' },
        { icon: RotateCcw, text: 'Recommencez autant de fois que vous le souhaitez' },
      ],
      highlightElement: 'quiz-button'
    },
    {
      id: 'documents',
      title: 'Documents du cours',
      subtitle: 'Source de connaissances',
      description: 'L\'assistant utilise les documents fournis par votre professeur pour répondre. Plus il y a de documents, plus les réponses sont précises !',
      icon: FileText,
      color: 'from-rose-500 to-pink-600',
      bgColor: 'bg-rose-50',
      emoji: '📚',
      tips: [
        { icon: CheckCircle, text: 'Vérifiez que les documents sont disponibles pour ce cours' },
        { icon: Info, text: 'Le nombre de documents disponibles est affiché en bas' },
        { icon: AlertCircle, text: 'Sans documents, les réponses seront limitées' },
      ],
      highlightElement: 'documents-indicator'
    },
    {
      id: 'complete',
      title: 'Vous êtes prêt !',
      subtitle: 'Commencez à apprendre',
      description: 'Vous connaissez maintenant les bases. Lancez-vous et découvrez tout ce que cet assistant peut faire pour vous !',
      icon: Sparkles,
      color: 'from-violet-500 to-purple-600',
      bgColor: 'bg-violet-50',
      emoji: '🚀',
      isLast: true,
      tips: [
        { icon: Star, text: 'Explorez les suggestions de questions proposées' },
        { icon: HelpCircle, text: 'Cliquez sur l\'icône d\'aide pour revoir ce tutoriel' },
        { icon: ChevronRight, text: 'L\'assistant s\'adapte à votre mode d\'apprentissage' },
      ],
    }
  ]

  const totalSteps = tutorialSteps.length

  const handleNext = useCallback(() => {
    if (currentStep < totalSteps - 1) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentStep(prev => prev + 1)
        setIsAnimating(false)
      }, 300)
    }
  }, [currentStep, totalSteps])

  const handlePrevious = useCallback(() => {
    if (currentStep > 0) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentStep(prev => prev - 1)
        setIsAnimating(false)
      }, 300)
    }
  }, [currentStep])

  const handleComplete = useCallback(() => {
    setShowConfetti(true)
    setTimeout(() => {
      setIsVisible(false)
      setTimeout(() => {
        onComplete?.()
      }, 300)
    }, 1200)
  }, [onComplete])

  const handleClose = useCallback(() => {
    setIsVisible(false)
    setTimeout(() => {
      onSkip?.()
    }, 300)
  }, [onSkip])

  if (!isVisible) return null

  const step = tutorialSteps[currentStep]
  const StepIcon = step.icon
  const progress = ((currentStep + 1) / totalSteps) * 100

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay avec flou */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={handleClose}
      />
      
      {/* Confettis de fin */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-5%`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random() * 2}s`,
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'][i % 6],
                width: `${6 + Math.random() * 6}px`,
                height: `${6 + Math.random() * 6}px`,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Conteneur principal du tutoriel */}
      <div 
        className={`
          relative z-10 w-full max-w-2xl mx-4 
          bg-white rounded-3xl shadow-2xl overflow-hidden
          transition-all duration-300 ease-out
          ${isAnimating ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'}
          ${showConfetti ? 'opacity-0 scale-90' : ''}
        `}
      >
        {/* Barre de progression subtile */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-100">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Bouton fermer */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white shadow-sm transition-all hover:shadow-md"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>

        {/* Header avec dégradé */}
        <div className={`bg-gradient-to-br ${step.color} p-8 pt-10 relative overflow-hidden`}>
          {/* Motif de fond */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white rounded-full" />
          </div>

          <div className="relative z-10">
            {/* Étape et émoji */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-white/80 text-sm font-medium">
                Étape {currentStep + 1} sur {totalSteps}
              </span>
              <span className="text-4xl animate-bounce-gentle">{step.emoji}</span>
            </div>

            {/* Icône */}
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <StepIcon className="w-8 h-8 text-white" />
            </div>

            {/* Titres */}
            <h2 className="text-2xl font-bold text-white mb-2">
              {step.title}
            </h2>
            <p className="text-white/90 text-lg font-medium mb-2">
              {step.subtitle}
            </p>
            <p className="text-white/80 text-sm leading-relaxed max-w-lg">
              {step.description}
            </p>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-8">
          {/* Fonctionnalités ou astuces */}
          <div className="space-y-4">
            {step.features && (
              <div className="grid grid-cols-3 gap-3 mb-4">
                {step.features.map((feature, idx) => {
                  const FeatureIcon = feature.icon
                  return (
                    <div 
                      key={idx}
                      className={`${feature.bg} rounded-xl p-4 text-center transition-all hover:scale-105`}
                    >
                      <FeatureIcon className={`w-6 h-6 ${feature.color} mx-auto mb-2`} />
                      <span className="text-xs font-medium text-gray-700">{feature.text}</span>
                    </div>
                  )
                })}
              </div>
            )}

            {step.tips && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  Astuces
                </h3>
                {step.tips.map((tip, idx) => {
                  const TipIcon = tip.icon
                  return (
                    <div 
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                        <TipIcon className="w-4 h-4 text-indigo-500" />
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed pt-1">{tip.text}</p>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            {/* Boutons de navigation */}
            <div className="flex gap-2">
              {currentStep > 0 && (
                <button
                  onClick={handlePrevious}
                  className="px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Précédent
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleClose}
                className="px-4 py-2.5 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                Passer
              </button>
              
              {step.isLast ? (
                <button
                  onClick={handleComplete}
                  className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                  Commencer
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                  Suivant
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Indicateurs d'étapes */}
          <div className="flex justify-center gap-2 mt-6">
            {tutorialSteps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStep(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentStep 
                    ? 'w-8 bg-indigo-500' 
                    : idx < currentStep 
                      ? 'w-2 bg-indigo-300' 
                      : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Éléments décoratifs */}
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full opacity-50 pointer-events-none" />
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full opacity-50 pointer-events-none" />
      </div>

      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-5%) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(105vh) rotate(720deg);
            opacity: 0;
          }
        }
        
        .animate-confetti {
          animation: confetti-fall linear forwards;
        }

        @keyframes bounce-gentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

// ========== SOUS-COMPOSANTS EXISTANTS ==========

const GeneratedImage = ({ imageUrl, prompt, onRegenerate }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    console.log('🖼️ GeneratedImage monté avec URL:', imageUrl?.substring(0, 100))
    if (!imageUrl) {
      setHasError(true)
      setIsLoading(false)
      return
    }
    if (imageUrl.startsWith('data:image/')) {
      console.log('✅ Format base64 détecté')
    } else if (imageUrl.startsWith('http')) {
      console.log('🌐 URL HTTP détectée')
    } else {
      console.warn('⚠️ Format d\'URL inconnu:', imageUrl.substring(0, 50))
    }
  }, [imageUrl])

  const handleDownload = () => {
    if (imageUrl.startsWith('data:image/')) {
      const link = document.createElement('a')
      link.href = imageUrl
      link.download = `image-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else {
      window.open(imageUrl, '_blank')
    }
  }

  const handleRetry = () => {
    console.log('🔄 Nouvelle tentative de chargement...')
    setHasError(false)
    setIsLoading(true)
    setRetryKey(prev => prev + 1)
  }

  if (hasError) {
    return (
      <div className="mt-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-amber-800 font-medium mb-1">L'image n'a pas pu être chargée</p>
            <p className="text-xs text-amber-700 mb-2">Prompt: "{prompt}"</p>
            <div className="flex gap-2">
              <button onClick={handleRetry} className="text-xs bg-amber-200 hover:bg-amber-300 text-amber-800 px-3 py-1 rounded-full transition-colors">
                Réessayer
              </button>
              {imageUrl && (
                <button onClick={() => window.open(imageUrl, '_blank')} className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-700 px-3 py-1 rounded-full transition-colors">
                  Ouvrir dans un nouvel onglet
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="mt-3 relative group" id="image-feature">
        <div className="relative overflow-hidden flex items-start min-h-[200px]">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100/80 z-10">
              <div className="flex flex-col items-start gap-2">
                <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs text-gray-500">Chargement de l'image...</span>
              </div>
            </div>
          )}
          <img
            key={retryKey}
            src={imageUrl}
            alt={prompt || 'Image générée'}
            className="w-full h-auto max-h-96 object-contain"
            onLoad={() => {
              console.log('✅ Image chargée avec succès')
              setIsLoading(false)
              setHasError(false)
            }}
            onError={(e) => {
              console.error('❌ Erreur de chargement de l\'image:', e)
              setIsLoading(false)
              setHasError(true)
            }}
          />
          {!isLoading && !hasError && (
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
              <button onClick={() => setIsFullscreen(true)} className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors" title="Agrandir">
                <Maximize2 className="w-4 h-4 text-gray-700" />
              </button>
              <button onClick={handleDownload} className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors" title="Télécharger">
                <Download className="w-4 h-4 text-gray-700" />
              </button>
              {onRegenerate && (
                <button onClick={onRegenerate} className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-colors" title="Régénérer">
                  <RefreshCw className="w-4 h-4 text-gray-700" />
                </button>
              )}
            </div>
          )}
        </div>
        {prompt && (
          <p className="mt-2 text-xs text-gray-500 italic">🎨 Prompt: "{prompt}"</p>
        )}
      </div>
      {isFullscreen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setIsFullscreen(false)}>
          <img src={imageUrl} alt={prompt || 'Image générée'} className="max-w-full max-h-full object-contain" />
          <button onClick={() => setIsFullscreen(false)} className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </>
  )
}

const getSuggestions = (sessionType, coursTitle) => {
  const baseSuggestions = {
    apprentissage: [
      { icon: BookOpen, color: 'text-blue-500', bgColor: 'bg-blue-50', text: 'Concepts principaux', prompt: `Explique-moi les concepts principaux du cours` },
      { icon: Lightbulb, color: 'text-amber-500', bgColor: 'bg-amber-50', text: 'Exemples concrets', prompt: `Donne-moi des exemples concrets basés sur les documents du cours` },
      { icon: Star, color: 'text-yellow-500', bgColor: 'bg-yellow-50', text: 'Points clés', prompt: `Quels sont les points importants à retenir de ce cours ?` },
      { icon: Palette, color: 'text-purple-500', bgColor: 'bg-purple-50', text: 'Générer une illustration', prompt: `Génère une image qui illustre le concept principal de ce cours` }
    ],
    evaluation: [
      { icon: Target, color: 'text-red-500', bgColor: 'bg-red-50', text: 'Commencer évaluation', prompt: `Commence le questionnaire` },
      { icon: FileQuestion, color: 'text-blue-500', bgColor: 'bg-blue-50', text: 'Générer QCM', prompt: `Génère un QCM basé sur les documents` },
      { icon: Palette, color: 'text-purple-500', bgColor: 'bg-purple-50', text: 'Schéma explicatif', prompt: `Génère un schéma qui résume les points clés à retenir pour l'évaluation` }
    ],
    conseil: [
      { icon: Brain, color: 'text-indigo-500', bgColor: 'bg-indigo-50', text: 'Mémorisation', prompt: `Comment mémoriser efficacement le contenu de ce cours ?` },
      { icon: GraduationCap, color: 'text-green-500', bgColor: 'bg-green-50', text: 'Méthodes étude', prompt: `Quelles sont les méthodes d'étude recommandées pour ce type de cours ?` },
      { icon: Target, color: 'text-orange-500', bgColor: 'bg-orange-50', text: 'Préparation évaluation', prompt: `Comment me préparer pour l'évaluation de ce cours ?` },
      { icon: Map, color: 'text-emerald-500', bgColor: 'bg-emerald-50', text: 'Carte mentale', prompt: `Génère une carte mentale visuelle pour organiser les idées de ce cours` }
    ]
  }
  return baseSuggestions[sessionType] || baseSuggestions.apprentissage
}

// ========== COMPOSANT QUIZ INTÉGRÉ ==========

const QuizStartScreen = ({ onStart, loading, coursTitre }) => {
  const [questionCount, setQuestionCount] = useState(5)
  const [difficulty, setDifficulty] = useState('mixed')

  const difficultyOptions = [
    { value: 'mixed', label: 'Mixte', icon: Sparkles, color: 'slate' },
    { value: 'easy', label: 'Facile', icon: Lightbulb, color: 'emerald' },
    { value: 'medium', label: 'Moyen', icon: Brain, color: 'blue' },
    { value: 'hard', label: 'Difficile', icon: Award, color: 'amber' }
  ]

  return (
    <div className="max-w-2xl mx-auto py-">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto mb-4">
          <Brain className="w-8 h-8 text-slate-600" />
        </div>
        <h2 className="text-2xl font-light tracking-wide text-gray-900 mb-2">
          Prêt pour l'évaluation ?
        </h2>
        <p className="text-sm text-gray-500">
          Un QCM sera généré à partir des documents du cours "{coursTitre}".
        </p>
      </div>

      <div className="bg-gray-50/50 border border-gray-200 p-6 mb-6">
        <div className="mb-6">
          <label className="block text-xs font-medium text-gray-600 mb-3">
            Nombre de questions
          </label>
          <div className="flex gap-2">
            {[3, 5, 7, 10].map(count => (
              <button
                key={count}
                onClick={() => setQuestionCount(count)}
                className={`flex-1 py-2 text-sm font-medium transition-colors border ${
                  questionCount === count
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-3">
            Difficulté
          </label>
          <div className="grid grid-cols-2 gap-2">
            {difficultyOptions.map(option => {
              const Icon = option.icon
              return (
                <button
                  key={option.value}
                  onClick={() => setDifficulty(option.value)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium transition-colors border ${
                    difficulty === option.value
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <button
        onClick={() => onStart(questionCount, difficulty)}
        disabled={loading}
        className="w-full py-3 bg-slate-900 text-white text-sm font-medium hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Génération du QCM...
          </>
        ) : (
          <>
            Commencer le QCM
            <ChevronRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  )
}

const QuizQuestionView = ({ question, selectedOption, showExplanation, isCorrect, onSelectOption, currentIndex, totalQuestions, score }) => {
  const optionLetters = ['A', 'B', 'C', 'D']

  const getDifficultyBadge = (difficulty) => {
    const badges = {
      easy: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
      medium: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
      hard: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' }
    }
    const badge = badges[difficulty] || badges.medium
    return (
      <span className={`text-xs px-2 py-0.5 border ${badge.bg} ${badge.text} ${badge.border}`}>
        {difficulty === 'easy' ? 'Facile' : 
         difficulty === 'medium' ? 'Moyen' : 'Difficile'}
      </span>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">
            Question {currentIndex + 1}/{totalQuestions}
          </span>
          <span className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 px-2 py-1">
            Score: {score}/{totalQuestions}
          </span>
        </div>
        {question.difficulty && getDifficultyBadge(question.difficulty)}
      </div>

      <div className="bg-gray-50/50 border border-gray-200 p-6 mb-6">
        <p className="text-base text-gray-900">
          {question.question}
        </p>
      </div>

      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index
          const showCorrect = showExplanation && index === question.correctAnswer
          const showIncorrect = showExplanation && isSelected && !isCorrect
          
          let optionClasses = 'flex items-start gap-4 p-4 border transition-colors '
          
          if (showCorrect) {
            optionClasses += 'bg-emerald-50 border-emerald-300 '
          } else if (showIncorrect) {
            optionClasses += 'bg-red-50 border-red-300 '
          } else if (isSelected) {
            optionClasses += 'bg-slate-50 border-slate-300 '
          } else {
            optionClasses += 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50/50 '
          }

          if (showExplanation) {
            optionClasses += 'cursor-default '
          } else {
            optionClasses += 'cursor-pointer '
          }

          return (
            <div 
              key={index} 
              onClick={() => !showExplanation && onSelectOption(index)} 
              className={optionClasses}
            >
              <div className={`
                w-7 h-7 flex items-center justify-center text-xs font-medium border flex-shrink-0
                ${showCorrect ? 'bg-emerald-600 text-white border-emerald-600' :
                  showIncorrect ? 'bg-red-600 text-white border-red-600' :
                  isSelected ? 'bg-slate-900 text-white border-slate-900' :
                  'bg-gray-100 text-gray-600 border-gray-200'}
              `}>
                {optionLetters[index]}
              </div>
              <span className="flex-1 text-sm text-gray-700">{option}</span>
              {showCorrect && <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
              {showIncorrect && <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />}
            </div>
          )
        })}
      </div>

      {showExplanation && (
        <div className={`p-4 border mb-4 ${
          isCorrect ? 'bg-emerald-50/50 border-emerald-200' : 'bg-amber-50/50 border-amber-200'
        }`}>
          <div className="flex items-start gap-3">
            {isCorrect ? (
              <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
            ) : (
              <Lightbulb className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            )}
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">
                {isCorrect ? 'Bonne réponse !' : 'Explication'}
              </p>
              <p className="text-sm text-gray-600">
                {question.explanation || `La réponse correcte est "${question.options[question.correctAnswer]}".`}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const QuizResultScreen = ({ quiz, onReset, onReview }) => {
  const percentage = Math.round((quiz.score / quiz.questions.length) * 100)
  
  const getMessage = () => {
    if (percentage >= 80) return "Excellent travail ! Vous maîtrisez bien le sujet."
    if (percentage >= 60) return "Bon travail ! Continuez à réviser pour vous améliorer."
    if (percentage >= 40) return "Pas mal. Un peu plus de révision et vous serez au top !"
    return "Ne vous découragez pas. C'est en pratiquant qu'on apprend !"
  }

  return (
    <div className="max-w-2xl mx-auto py-">
      <div className="text-center mb-8">
        <div className={`w-20 h-20 border flex items-center justify-center mx-auto mb-4 ${
          percentage >= 60 
            ? 'bg-emerald-50 border-emerald-200' 
            : 'bg-amber-50 border-amber-200'
        }`}>
          <Award className={`w-10 h-10 ${
            percentage >= 60 ? 'text-emerald-600' : 'text-amber-600'
          }`} />
        </div>
        <h2 className="text-2xl font-light tracking-wide text-gray-900 mb-2">
          QCM terminé !
        </h2>
        <p className="text-sm text-gray-500 mb-4">{getMessage()}</p>
        
        <div className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200 px-6 py-3">
          <span className="text-3xl font-light text-gray-900">{quiz.score}</span>
          <span className="text-xl text-gray-400">/</span>
          <span className="text-xl text-gray-500">{quiz.questions.length}</span>
          <span className="ml-2 text-xs text-gray-500">({percentage}%)</span>
        </div>
      </div>

      <div className="bg-gray-50/50 border border-gray-200 p-6 mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-4">Récapitulatif</h3>
        <div className="space-y-3">
          {quiz.questions.map((q, index) => {
            const userAnswer = quiz.userAnswers[index]
            const isCorrect = userAnswer !== null && userAnswer === q.correctAnswer
            
            return (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-7 h-7 flex items-center justify-center text-xs border ${
                  isCorrect ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                  userAnswer !== null ? 'bg-red-50 text-red-700 border-red-200' : 
                  'bg-gray-100 text-gray-500 border-gray-200'
                }`}>
                  {index + 1}
                </div>
                <span className="text-sm text-gray-600 truncate flex-1">{q.question}</span>
                {isCorrect ? (
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : userAnswer !== null ? (
                  <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                ) : (
                  <span className="text-xs text-gray-400">Non répondu</span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Nouveau QCM
        </button>
        <button
          onClick={onReview}
          className="flex-1 py-3 bg-slate-900 text-white text-sm hover:bg-black transition-colors flex items-center justify-center gap-2"
        >
          <BookOpen className="w-4 h-4" />
          Revoir les questions
        </button>
      </div>
    </div>
  )
}

// ========== COMPOSANT PRINCIPAL CHATINTERFACE ==========

export default function ChatInterface({ 
  messages, 
  loading, 
  error, 
  onSendMessage,
  sessionType,
  user,
  coursInfo,
  hasDocuments = false,
  documentsCount = 0,
  noteProfesseur = null,
  isGeneratingImage = false,
  sessionId = null,
  currentModel = null 
}) {
  const [input, setInput] = useState('')
  const [expandedSources, setExpandedSources] = useState({})
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const textareaRef = useRef(null)
  
  // État pour le mode QCM
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizReviewMode, setQuizReviewMode] = useState(false)
  
  // État pour le tutoriel
  const [showTutorial, setShowTutorial] = useState(false)
  const [tutorialCompleted, setTutorialCompleted] = useState(false)

  const styles = SESSION_STYLES[sessionType] || SESSION_STYLES.default
  const suggestions = getSuggestions(sessionType, coursInfo?.titre)
  const modelInfo = MODEL_CONFIG[currentModel] || MODEL_CONFIG[coursInfo?.model_preference] || MODEL_CONFIG['deepseek/deepseek-chat']

  // Vérifier si c'est la première visite pour afficher le tutoriel
  useEffect(() => {
    const tutorialSeen = localStorage.getItem('chatTutorialSeen')
    if (!tutorialSeen) {
      // Petit délai pour que l'interface se charge d'abord
      const timer = setTimeout(() => {
        setShowTutorial(true)
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [])

  // Hook du quiz
  const {
    quiz,
    currentQuestion,
    selectedOption: quizSelectedOption,
    showExplanation: quizShowExplanation,
    isCorrect: quizIsCorrect,
    loading: quizLoading,
    progress: quizProgress,
    totalQuestions,
    currentIndex,
    score,
    generateQuiz,
    selectOption,
    nextQuestion,
    resetQuiz,
    finishQuiz
  } = useQuiz({
    userId: user?.id,
    coursId: coursInfo?.id,
    sessionId: sessionId,
    coursInfo,
    onCreditConsumed: () => {}
  })

  // Scroll automatique
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    if (!showQuiz) {
      scrollToBottom()
    }
  }, [messages, scrollToBottom, showQuiz])

  useEffect(() => {
    if (!loading && !isGeneratingImage && !showQuiz) {
      inputRef.current?.focus()
    }
  }, [loading, isGeneratingImage, showQuiz])

  const adjustTextareaHeight = useCallback(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px'
    }
  }, [])

  useEffect(() => {
    adjustTextareaHeight()
  }, [input, adjustTextareaHeight])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    if (!input.trim() || loading || isGeneratingImage) return

    const message = input
    setInput('')
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }, 0)
    await onSendMessage(message)
  }, [input, loading, isGeneratingImage, onSendMessage])

  const getIntroMessage = useCallback(() => {
    const firstName = user?.full_name?.split(' ')[0] || ''
    const professeurNom = coursInfo?.professeur?.full_name?.split(' ')[0] || 'votre professeur'
    
    const messagesMap = {
      evaluation: `Bonjour ${firstName} ! Je suis votre assistant pour l'évaluation du cours "${coursInfo?.titre || 'ce cours'}". Je vais vous aider à vous préparer en vous posant des questions basées sur le contenu fourni par ${professeurNom}. Répondez et je vous corrigerai !`,
      apprentissage: `Bonjour ${firstName} ! Je suis ravi de vous aider à apprendre "${coursInfo?.titre || 'ce cours'}" préparé par ${professeurNom}. Posez-moi toutes vos questions, je m'appuierai sur les documents du cours pour vous expliquer clairement. Je peux aussi générer des images et des schémas pour illustrer les concepts !`,
      conseil: `Bonjour ${firstName} ! Je vais vous donner des conseils spécifiques pour étudier efficacement "${coursInfo?.titre || 'ce cours'}" de ${professeurNom}. Je peux également générer des visuels pour vous aider à organiser vos idées. Que voulez-vous savoir ?`,
      default: `Bonjour ${firstName} ! Comment puis-je vous aider pour le cours "${coursInfo?.titre || 'ce cours'}" ?`
    }
    
    return messagesMap[sessionType] || messagesMap.default
  }, [user, coursInfo, sessionType])

  const extractDocumentReferences = useCallback((content) => {
    if (!content) return []
    const references = []
    const docPattern = /\[Document (\d+)\]/g
    let match
    
    while ((match = docPattern.exec(content)) !== null) {
      references.push(parseInt(match[1]))
    }
    
    return [...new Set(references)]
  }, [])

  const toggleSource = useCallback((index) => {
    setExpandedSources(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }, [])

  const formatText = useCallback((text) => {
    if (!text) return <span> </span>
    
    const lines = text.split('\n')
    const elements = []
    let inList = false
    let listType = null
    let listItems = []
    let listStartIndex = 0

    const flushList = () => {
      if (listItems.length > 0) {
        const ListTag = listType === 'ul' ? 'ul' : 'ol'
        elements.push(
          <ListTag key={`list-${listStartIndex}`} className={`${listType === 'ul' ? 'list-disc' : 'list-decimal'} pl-5 my-3 space-y-1.5`}>
            {listItems}
          </ListTag>
        )
        listItems = []
        inList = false
        listType = null
      }
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      const trimmedLine = line.trim()

      if (trimmedLine.startsWith('# ')) {
        flushList()
        elements.push(<h1 key={i} className="text-2xl font-bold mt-5 mb-3 text-gray-800 border-b border-gray-200 pb-2">{formatInlineMarkdown(trimmedLine.substring(2))}</h1>)
        continue
      }
      
      if (trimmedLine.startsWith('## ')) {
        flushList()
        elements.push(<h2 key={i} className="text-xl font-bold mt-4 mb-2 text-gray-800">{formatInlineMarkdown(trimmedLine.substring(3))}</h2>)
        continue
      }
      
      if (trimmedLine.startsWith('### ')) {
        flushList()
        elements.push(<h3 key={i} className="text-lg font-semibold mt-3 mb-2 text-gray-800">{formatInlineMarkdown(trimmedLine.substring(4))}</h3>)
        continue
      }

      if (trimmedLine.match(/^[-*•]\s/)) {
        if (!inList) {
          flushList()
          inList = true
          listType = 'ul'
          listStartIndex = i
        }
        const listItem = trimmedLine.replace(/^[-*•]\s/, '')
        listItems.push(<li key={i} className="text-gray-700 leading-relaxed">{formatInlineMarkdown(listItem)}</li>)
        continue
      }

      if (trimmedLine.match(/^\d+\.\s/)) {
        if (!inList) {
          flushList()
          inList = true
          listType = 'ol'
          listStartIndex = i
        }
        const listItem = trimmedLine.replace(/^\d+\.\s/, '')
        listItems.push(<li key={i} className="text-gray-700 leading-relaxed">{formatInlineMarkdown(listItem)}</li>)
        continue
      }

      if (trimmedLine === '') {
        flushList()
        elements.push(<br key={i} />)
        continue
      }

      flushList()
      
      if (trimmedLine.startsWith('```')) {
        let codeContent = ''
        let j = i + 1
        while (j < lines.length && !lines[j].trim().startsWith('```')) {
          codeContent += lines[j] + '\n'
          j++
        }
        elements.push(<pre key={i} className="bg-gray-900 text-gray-100 p-3 my-3 overflow-x-auto text-sm font-mono rounded"><code>{codeContent.trim()}</code></pre>)
        i = j
        continue
      }

      if (trimmedLine.startsWith('> ')) {
        elements.push(<blockquote key={i} className="border-l-4 border-blue-400 pl-4 my-3 text-gray-600 italic">{formatInlineMarkdown(trimmedLine.substring(2))}</blockquote>)
        continue
      }

      if (trimmedLine.match(/^[-*_]{3,}$/)) {
        elements.push(<hr key={i} className="my-4 border-gray-200" />)
        continue
      }

      elements.push(<p key={i} className="mb-3 leading-relaxed text-gray-700">{formatInlineMarkdown(line)}</p>)
    }

    flushList()
    return elements
  }, [])

  const formatInlineMarkdown = useCallback((text) => {
    if (!text) return text
    let result = text
    result = result.replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1.5 py-0.5 text-sm font-mono text-red-600 rounded">$1</code>')
    result = result.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold">$1</strong>')
    result = result.replace(/__([^_]+)__/g, '<strong class="font-bold">$1</strong>')
    result = result.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>')
    result = result.replace(/_([^_]+)_/g, '<em class="italic">$1</em>')
    result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" class="text-blue-600 hover:underline">$1</a>')
    return <span dangerouslySetInnerHTML={{ __html: result }} />
  }, [])

  const getInitials = useCallback((name) => {
    if (!name) return '?'
    return name.split(' ').map(part => part.charAt(0).toUpperCase()).join('').slice(0, 2)
  }, [])

  const Avatar = useCallback(({ role, name, image }) => {
    if (role === 'user') {
      if (image) {
        return <img src={image} alt={name} className="w-8 h-8 rounded-full object-cover border-2 border-green-200 flex-shrink-0" />
      }
      return <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{getInitials(name)}</div>
    }
    return <div className={`w-8 h-8 ${styles.avatar} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-sm`}>AI</div>
  }, [styles.avatar, getInitials])

  const SuggestionsList = useCallback(() => {
    if (messages.length > 0) return null
    const currentSuggestions = getSuggestions(sessionType, coursInfo?.titre)
    
    return (
      <div className="max-w-3xl mx-auto mt-4">
        <div className="flex flex-wrap gap-2">
          {currentSuggestions.map((suggestion, idx) => {
            const IconComponent = suggestion.icon
            return (
              <button
                key={idx}
                onClick={() => setInput(suggestion.prompt)}
                className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-gray-50 to-white border border-gray-200/80 shadow-sm hover:shadow transition-all duration-200 hover:border-gray-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <IconComponent className={`w-4 h-4 ${suggestion.color} transition-transform group-hover:scale-110`} />
                <span className="text-sm text-gray-600 group-hover:text-gray-800">{suggestion.text}</span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }, [messages.length, sessionType, coursInfo?.titre])

  // Gestionnaires pour le quiz
  const handleStartQuiz = async (questionCount, difficulty) => {
    await generateQuiz(questionCount, difficulty)
  }

  const handleNextQuestion = () => {
    nextQuestion()
  }

  const handleResetQuiz = () => {
    resetQuiz()
    setQuizReviewMode(false)
  }

  const handleReviewQuiz = () => {
    setQuizReviewMode(true)
  }

  const handleCloseQuiz = () => {
    setShowQuiz(false)
    resetQuiz()
    setQuizReviewMode(false)
  }

  // Gestionnaires pour le tutoriel
  const handleTutorialComplete = () => {
    localStorage.setItem('chatTutorialSeen', 'true')
    setTutorialCompleted(true)
    setShowTutorial(false)
  }

  const handleTutorialSkip = () => {
    localStorage.setItem('chatTutorialSeen', 'true')
    setTutorialCompleted(true)
    setShowTutorial(false)
  }

  const handleRestartTutorial = () => {
    setShowTutorial(true)
  }

  return (
    <div className="flex-1 pb-28 pt-4 flex flex-col min-w-0">
      {/* Bouton d'aide pour relancer le tutoriel */}
      <div className="max-w-3xl mx-auto w-full mb-2">
        <button
          onClick={handleRestartTutorial}
          className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors ml-auto"
          title="Voir le tutoriel"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Tutoriel</span>
        </button>
      </div>

      {/* Tutoriel interactif */}
      {showTutorial && (
        <InteractiveTutorial
          onComplete={handleTutorialComplete}
          onSkip={handleTutorialSkip}
          sessionType={sessionType}
        />
      )}

      {/* Zone des messages OU Zone du Quiz */}
      <div className="flex-1 overflow-y-auto  space-y-4">
        {/* Bouton pour revenir au chat depuis le quiz */}
        {showQuiz && (
          <div className="max-w-3xl mx-auto mb-4">
            <button
              onClick={handleCloseQuiz}
              className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              Retour au chat
            </button>
          </div>
        )}

        {/* CONTENU PRINCIPAL : Chat ou Quiz */}
        {showQuiz ? (
          // ========== ZONE QUIZ ==========
          <div className="max-w-3xl mx-auto w-full">
            {!quiz ? (
              <QuizStartScreen 
                onStart={handleStartQuiz} 
                loading={quizLoading}
                coursTitre={coursInfo?.titre}
              />
            ) : quiz.completed && !quizReviewMode ? (
              <QuizResultScreen 
                quiz={quiz}
                onReset={handleResetQuiz}
                onReview={handleReviewQuiz}
              />
            ) : (
              <>
                {!quizReviewMode && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Progression</span>
                      <span className="text-sm text-gray-500">{currentIndex + 1}/{totalQuestions}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
                        style={{ width: `${quizProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {quizReviewMode && (
                  <div className="mb-6">
                    <button
                      onClick={() => setQuizReviewMode(false)}
                      className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      ← Retour aux résultats
                    </button>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {quiz.questions.map((_, index) => {
                        const userAnswer = quiz.userAnswers[index]
                        const isCorrect = userAnswer !== null && userAnswer === quiz.questions[index].correctAnswer
                        
                        return (
                          <button
                            key={index}
                            className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
                              isCorrect
                                ? 'bg-green-100 text-green-700 border border-green-300'
                                : userAnswer !== null
                                  ? 'bg-red-100 text-red-700 border border-red-300'
                                  : 'bg-gray-100 text-gray-600 border border-gray-200'
                            }`}
                          >
                            {index + 1}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {currentQuestion && !quizReviewMode && (
                  <>
                    <QuizQuestionView
                      question={currentQuestion}
                      selectedOption={quizSelectedOption}
                      showExplanation={quizShowExplanation}
                      isCorrect={quizIsCorrect}
                      onSelectOption={selectOption}
                      currentIndex={currentIndex}
                      totalQuestions={totalQuestions}
                      score={score}
                    />

                    {quizShowExplanation && !quiz.completed && (
                      <button
                        onClick={handleNextQuestion}
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2 mt-6"
                      >
                        {currentIndex === totalQuestions - 1 ? 'Voir les résultats' : 'Question suivante'}
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    )}

                    {!quizShowExplanation && !quiz.completed && (
                      <button
                        onClick={finishQuiz}
                        className="w-full mt-4 py-2 text-gray-500 text-sm hover:text-gray-700 flex items-center justify-center gap-1"
                      >
                        <Flag className="w-4 h-4" />
                        Terminer plus tard
                      </button>
                    )}
                  </>
                )}

                {quizReviewMode && (
                  <div className="space-y-8">
                    {quiz.questions.map((q, index) => {
                      const userAnswer = quiz.userAnswers[index]
                      const isCorrect = userAnswer !== null && userAnswer === q.correctAnswer
                      const optionLetters = ['A', 'B', 'C', 'D']
                      
                      return (
                        <div key={index} className="border border-gray-200  p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                              isCorrect ? 'bg-green-100 text-green-700' : 
                              userAnswer !== null ? 'bg-red-100 text-red-700' : 
                              'bg-gray-200 text-gray-500'
                            }`}>
                              {index + 1}
                            </div>
                            <p className="font-medium text-gray-900">{q.question}</p>
                          </div>
                          
                          <div className="space-y-2 ml-11">
                            {q.options.map((option, optIndex) => {
                              const isUserAnswer = userAnswer === optIndex
                              const isCorrectAnswer = optIndex === q.correctAnswer
                              
                              return (
                                <div key={optIndex} className={`flex items-center gap-3 p-3 rounded- ${
                                  isCorrectAnswer ? 'bg-green-50 border border-green-200' :
                                  isUserAnswer && !isCorrect ? 'bg-red-50 border border-red-200' :
                                  'bg-gray-50'
                                }`}>
                                  <span className="w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center text-xs font-medium">
                                    {optionLetters[optIndex]}
                                  </span>
                                  <span className="flex-1 text-sm">{option}</span>
                                  {isCorrectAnswer && <CheckCircle className="w-4 h-4 text-green-500" />}
                                  {isUserAnswer && !isCorrect && <XCircle className="w-4 h-4 text-red-500" />}
                                </div>
                              )
                            })}
                          </div>
                          
                          {q.explanation && (
                            <p className="ml-11 mt-3 text-sm text-gray-600 bg-blue-50 p-3 ">
                              💡 {q.explanation}
                            </p>
                          )}
                        </div>
                      )
                    })}
                    
                    <button
                      onClick={() => setQuizReviewMode(false)}
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all"
                    >
                      Retour aux résultats
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          // ========== ZONE CHAT (EXISTANTE) ==========
          <>
            {/* Bouton pour démarrer le QCM (uniquement en mode évaluation) */}
            {sessionType === 'evaluation' && messages.length === 0 && (
              <div className="max-w-3xl mx-auto" id="quiz-button">
                <button
                  onClick={() => setShowQuiz(true)}
                  className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm -medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-3 mb-6"
                >
                  <Brain className="w-5 h-5" />
                  Commencer un QCM
                </button>
              </div>
            )}

            {/* Affichage du modèle IA utilisé */}
            {messages.length === 0 && (
              <div className="max-w-3xl mx-auto mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200">
                  {modelInfo.logo && (
                    <Image src={modelInfo.logo} alt={modelInfo.name} width={16} height={16} className="object-contain" />
                  )}
                  <span className="text-xs text-gray-600">
                    Assistant propulsé par <span className="font-medium">{modelInfo.name}</span>
                  </span>
                  <span className="text-xs text-purple-600 ml-2 border-l border-gray-300 pl-2">
                    <ImageIcon className="w-3 h-3 inline mr-1" />
                    Génération d'images disponible
                  </span>
                </div>
              </div>
            )}

            {/* Message d'avertissement si pas de documents */}
            {!hasDocuments && messages.length === 0 && (
              <div className="max-w-3xl mx-auto border border-amber-200 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-amber-800 mb-1">Aucun document disponible pour ce cours</p>
                    <p className="text-sm text-amber-700">
                      Les réponses de l'assistant seront limitées car aucun document n'a été ajouté à ce cours.
                    </p>
                    {coursInfo?.professeur && (
                      <p className="text-xs text-amber-600 mt-2">
                        Contactez {coursInfo.professeur.full_name} pour obtenir les supports de cours
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Message d'intro */}
            {messages.length === 0 && (
              <div className="max-w-3xl mx-auto">
                <div className="bg-gradient-to-br p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 items-center justify-center text-white text-xl font-bold">
                      <img src="/models/star.png" alt="Assistant" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 mb-2">Assistant d'étude</p>
                      <p className="text-gray-700 leading-relaxed">{getIntroMessage()}</p>
                      {hasDocuments && (
                        <div className="mt-3 items-center gap-2 text-xs text-blue-600 bg-blue-100 inline-flex px-3 py-1" id="documents-indicator">
                          <PiFilePdf className="w-3 h-3" />
                          <span>{documentsCount} document(s) disponible(s)</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <SuggestionsList />
              </div>
            )}

            {/* Messages */}
            {messages.map((msg, index) => {
              const references = msg.role === 'assistant' ? extractDocumentReferences(msg.content) : []
              const hasImage = msg.imageUrl
              
              return (
                <div key={index} className={`flex items-start gap-3 max-w-3xl mx-auto ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <Avatar role={msg.role} name={user?.full_name} image={user?.profile_image} />
                  
                  <div className={`flex-1 ${msg.role === 'user' ? 'flex justify-end' : ''}`}>
                    <div className={`inline-block px-4 py-3 text-left max-w-full ${
                      msg.role === 'user' 
                        ? `${styles.avatar} text-white shadow-lg rounded-2xl rounded-tr-none`
                        : 'bg-gray text-gray-800 rounded-2xl rounded-tl-none'
                    }`}>
                      <div className={`max-w-none ${
                        msg.role === 'user' 
                          ? 'text-white [&_*]:!text-white [&_p]:!text-white [&_li]:!text-white'
                          : 'prose prose-sm'
                      }`}>
                        {formatText(msg.content)}
                      </div>
                      
                      {hasImage && (
                        <GeneratedImage 
                          imageUrl={msg.imageUrl}
                          prompt={msg.imagePrompt}
                          onRegenerate={msg.imagePrompt ? () => onSendMessage(`Régénère l'image: ${msg.imagePrompt}`) : null}
                        />
                      )}
                      
                      {references.length > 0 && msg.role === 'assistant' && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <button onClick={() => toggleSource(index)} className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
                            <FileText className="w-3 h-3" />
                            <span>{references.length} source(s)</span>
                            {expandedSources[index] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          </button>
                          
                          {expandedSources[index] && (
                            <div className="mt-2 text-xs text-gray-500 space-y-1">
                              {references.map((ref, i) => (
                                <div key={i} className="flex items-center gap-1">
                                  <span className="w-1 h-1 bg-gray-400 rounded-full" />
                                  <span>Document {ref}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Indicateur de chargement */}
            {(loading || isGeneratingImage) && (
              <div className="flex items-center gap-3 max-w-3xl mx-auto">
                <div className={`w-8 h-8 ${styles.avatar} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  AI
                </div>
                <div className="bg-gray-100 rounded-2xl rounded-tl-none px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm text-gray-500">
                      {isGeneratingImage ? '🎨 Génération de l\'image en cours...' : 'Réflexion en cours...'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Erreur */}
            {error && (
              <div className="max-w-3xl mx-auto bg-red-50 border border-red-200 p-4">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm">{error}</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Zone de saisie - Uniquement affichée en mode chat */}
      {!showQuiz && (
        <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-3xl px-4 pb-4 pt-2">
          <div className="absolute inset-0 -top-8 bg-gradient-to-t from-white via-white to-transparent pointer-events-none" />
          
          <form onSubmit={handleSubmit} className="w-full relative" id="input-area">
            <div className={`relative flex flex-col bg-white rounded-3xl border shadow-lg transition-all duration-300 ${
              loading || isGeneratingImage 
                ? 'border-purple-200 shadow-purple-100/50' 
                : 'border-gray-200/80 shadow-gray-200/50 hover:shadow-xl hover:border-gray-300'
            } focus-within:border-purple-400 focus-within:shadow-xl focus-within:shadow-purple-100/50 ${
              input.trim() ? 'ring-2 ring-purple-200/50' : ''
            }`}>
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmit(e)
                  }
                }}
                placeholder={
                  isGeneratingImage 
                    ? "🎨 Génération de l'image en cours..." 
                    : loading 
                      ? "💭 L'assistant réfléchit..."
                      : `✨ Posez votre question ou demandez une image sur "${coursInfo?.titre || 'le cours'}"...`
                }
                disabled={loading || isGeneratingImage}
                rows={1}
                className="w-full px-5 pt-4 pb-3 bg-transparent text-gray-700 placeholder:text-gray-400 text-base leading-relaxed focus:outline-none resize-none overflow-y-auto max-h-[200px] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ minHeight: '56px', scrollbarWidth: 'thin', scrollbarColor: '#CBD5E1 transparent' }}
              />

              <div className="flex items-center justify-between px-3 pb-3 pt-1">
                <div className="flex items-center gap-2">
                  {hasDocuments && (
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-purple-50 rounded-full" id="documents-indicator">
                      <FileText className="w-3.5 h-3.5 text-purple-500" />
                      <span className="text-xs font-medium text-purple-600">
                        {documentsCount} document{documentsCount > 1 ? 's' : ''}
                      </span>
                    </div>
                  )}
                  
                  {(input.toLowerCase().includes('image') || input.toLowerCase().includes('génère')) && (
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full">
                      <ImageIcon className="w-3.5 h-3.5 text-purple-500" />
                      <span className="text-xs font-medium text-purple-600">Mode image activé</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {input.length > 0 && (
                    <span className="text-xs text-gray-400 mr-2">{input.length}</span>
                  )}

                  <button
                    type="submit"
                    disabled={loading || isGeneratingImage || !input.trim()}
                    className={`relative group p-2.5 rounded-full transition-all duration-300 ease-out ${
                      input.trim() && !loading && !isGeneratingImage
                        ? `${styles.button} text-white shadow-md hover:shadow-lg hover:scale-105`
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    } disabled:cursor-not-allowed`}
                    aria-label="Envoyer le message"
                  >
                    {input.trim() && !loading && !isGeneratingImage && (
                      <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    )}
                    
                    {loading || isGeneratingImage ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <ArrowUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 right-3 text-xs text-gray-400">
              <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 text-[10px] font-mono">↵</kbd>
              <span className="ml-1">Envoyer</span>
              <span className="mx-1">•</span>
              <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 text-[10px] font-mono">⇧↵</kbd>
              <span className="ml-1">Nouvelle ligne</span>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}