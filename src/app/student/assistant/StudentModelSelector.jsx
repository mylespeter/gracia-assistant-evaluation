// // app/student/assistant/StudentModelSelector.jsx
// 'use client'

// import { useState } from 'react'
// import Image from 'next/image'
// import { supabase } from '@/lib/supabase'
// import { FiCpu, FiCheck, FiAlertCircle, FiInfo } from 'react-icons/fi'

// const ACADEMIC_MODELS = [
//   {
//     id: 'deepseek/deepseek-chat',
//     name: 'DeepSeek',
//     logo: '/models/deepseek.png',
//     strengths: ['Mathématiques', 'Sciences', 'Logique']
//   },
//   {
//     id: 'anthropic/claude-3-haiku',
//     name: 'Claude 3 Haiku',
//     logo: '/models/claude.svg',
//     strengths: ['Analyse approfondie', 'Contextuelle', 'Technique']
//   },
//   {
//     id: 'openai/gpt-4o',
//     name: 'GPT-4o',
//     logo: '/models/chatgpt.png',
//     strengths: ['Polyvalence', 'Math', 'Créativité']
//   },
//   {
//     id: 'google/gemini-2.5-flash',
//     name: 'Gemini 2.5 Flash',
//     logo: '/models/gemini.jpg',
//     strengths: ['Contexte (2M tokens)', 'Recherche', 'Multimodale']
//   },
//   {
//     id: 'meta-llama/llama-3.3-70b-instruct',
//     name: 'Llama 3.3 70B',
//     logo: '/models/llama.png',
//     strengths: ['Rapidité', 'Efficacité', 'Culture générale']
//   },
//   {
//     id: 'qwen/qwen-2.5-72b-instruct',
//     name: 'Qwen 2.5 72B',
//     logo: '/models/qwen.png',
//     strengths: ['Support multilingue', 'Raisonnement', 'Haute précision']
//   },
//   {
//    id: 'x-ai/grok-4.3', 
//     name: 'Grok 4.3',
//     logo: '/models/grok1.png',
//     strengths: ['Algorithmique', 'Maths avancées', 'Physique théorique']
//   },
//   {
//     id: 'zhipu/glm-4v-plus',
//     name: 'GLM-4V Plus',
//     logo: '/models/zhipu.svg',
//     strengths: ['Mathématiques', 'Raisonnement abstrait', 'Traitement rapide']
//   }
// ]

// export default function StudentModelSelector({ 
//   coursId, 
//   currentModel = 'deepseek/deepseek-chat',
//   teacherModel = 'deepseek/deepseek-chat',
//   onModelChange,
//   professeurName = 'votre professeur'
// }) {
//   const [selectedModel, setSelectedModel] = useState(currentModel)
//   const [isOpen, setIsOpen] = useState(false)
//   const [saving, setSaving] = useState(false)
//   const [showNotice, setShowNotice] = useState(true)

//   const isTeacherModel = selectedModel === teacherModel

//   const handleModelChange = async (modelId) => {
//     setSaving(true)
//     try {
//       // Sauvegarder la préférence dans le profil étudiant
//       const { error } = await supabase
//         .from('student_model_preferences')
//         .upsert({
//           student_id: (await supabase.auth.getUser()).data.user?.id,
//           cours_id: coursId,
//           model_preference: modelId,
//           updated_at: new Date().toISOString()
//         }, {
//           onConflict: 'student_id,cours_id'
//         })

//       if (error) {
//         console.error('Erreur sauvegarde préférence:', error)
//         // Fallback : sauvegarder dans le localStorage
//         localStorage.setItem(`model_pref_${coursId}`, modelId)
//       }
      
//       setSelectedModel(modelId)
//       setIsOpen(false)
      
//       if (onModelChange) {
//         onModelChange(modelId)
//       }
//     } catch (error) {
//       console.error('Erreur sauvegarde modèle:', error)
//       // Sauvegarde locale en cas d'erreur
//       localStorage.setItem(`model_pref_${coursId}`, modelId)
//       setSelectedModel(modelId)
//       setIsOpen(false)
//     } finally {
//       setSaving(false)
//     }
//   }

//   const currentModelData = ACADEMIC_MODELS.find(m => m.id === selectedModel)
//   const teacherModelData = ACADEMIC_MODELS.find(m => m.id === teacherModel)

//   return (
//     <div className="relative z-50">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="inline-flex items-center gap-2 px-3 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-150"
//         title="Choisir le modèle IA"
//       >
//         {currentModelData?.logo ? (
//           <Image 
//             src={currentModelData.logo} 
//             alt={currentModelData.name} 
//             width={18} 
//             height={18}
//             className="object-contain"
//           />
//         ) : (
//           <FiCpu size={14} />
//         )}
//         <span className="text-sm">{currentModelData?.name || 'DeepSeek'}</span>
//         {!isTeacherModel && (
//           <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" title="Modèle personnalisé" />
//         )}
//       </button>

//       {isOpen && (
//         <>
//           <div 
//             className="fixed inset-0 z-40"
//             onClick={() => setIsOpen(false)}
//           />
//           <div className="absolute right-0 mt-2 w-[420px] bg-white border border-gray-200 shadow-xl z-50 max-h-[600px] overflow-y-auto">
//             {/* En-tête avec info professeur */}
//             <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
//               <h3 className="font-semibold text-gray-900 flex items-center gap-2">
//                 <FiCpu size={16} className="text-gray-600" />
//                 Modèle IA pour ce cours
//               </h3>
//               <p className="text-sm text-gray-600 mt-1">
//                 Personnalisez votre expérience d'apprentissage
//               </p>
//             </div>

//             {/* Avis important */}
//             {showNotice && (
//               <div className="mx-4 mt-4 p-3 bg-amber-50 border border-amber-200">
//                 <div className="flex items-start gap-2">
//                   <FiInfo className="text-amber-600 mt-0.5 flex-shrink-0" size={16} />
//                   <div className="flex-1">
//                     <p className="text-sm font-medium text-amber-800 mb-1">
//                       Recommandation du professeur
//                     </p>
//                     <p className="text-xs text-amber-700">
//                       {professeurName} a sélectionné <strong>{teacherModelData?.name}</strong> comme modèle 
//                       le plus adapté pour ce cours. Ce choix est basé sur la nature du contenu 
//                       et les besoins pédagogiques. Vous pouvez néanmoins choisir un autre modèle 
//                       selon vos préférences d'apprentissage.
//                     </p>
//                     <button 
//                       onClick={() => setShowNotice(false)}
//                       className="mt-2 text-xs text-amber-600 hover:text-amber-800 underline"
//                     >
//                       Compris, masquer ce message
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
            
//             {/* Modèle du professeur - mis en avant */}
//             <div className="p-2 px-4 pt-4">
//               <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
//                 Modèle recommandé par le professeur
//               </div>
//               <div
//                 className={`
//                   p-3 cursor-pointer transition-all border-2
//                   ${selectedModel === teacherModel 
//                     ? 'bg-green-50 border-green-400' 
//                     : 'bg-green-50/50 border-green-200 hover:border-green-300'
//                   }
//                 `}
//                 onClick={() => handleModelChange(teacherModel)}
//               >
//                 <div className="flex items-center gap-3">
//                   <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
//                     {teacherModelData?.logo ? (
//                       <Image 
//                         src={teacherModelData.logo} 
//                         alt={teacherModelData.name} 
//                         width={28} 
//                         height={28}
//                         className="object-contain"
//                       />
//                     ) : (
//                       <FiCpu size={22} className="text-green-600" />
//                     )}
//                   </div>
                  
//                   <div className="flex-1">
//                     <div className="flex items-center gap-2">
//                       <h4 className="font-semibold text-gray-900">{teacherModelData?.name}</h4>
//                       {selectedModel === teacherModel && (
//                         <span className="text-green-600">
//                           <FiCheck size={16} />
//                         </span>
//                       )}
//                     </div>
//                     <div className="flex items-center gap-2 mt-1">
//                       <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium">
//                         Recommandé
//                       </span>
//                       <span className="text-xs text-green-700">
//                         Choix de {professeurName}
//                       </span>
//                     </div>
//                     {teacherModelData?.strengths && (
//                       <div className="flex flex-wrap gap-1 mt-2">
//                         {teacherModelData.strengths.map((strength, idx) => (
//                           <span 
//                             key={idx}
//                             className="px-2 py-0.5 bg-green-50 text-green-700 text-xs border border-green-200"
//                           >
//                             {strength}
//                           </span>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Séparateur */}
//             <div className="px-4 py-3">
//               <div className="border-t border-gray-200 relative">
//                 <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white px-3 text-xs text-gray-500">
//                   Autres modèles disponibles
//                 </span>
//               </div>
//             </div>
            
//             {/* Liste des autres modèles */}
//             <div className="px-4 pb-4 space-y-2">
//               {ACADEMIC_MODELS.filter(m => m.id !== teacherModel).map((model) => (
//                 <div
//                   key={model.id}
//                   className={`
//                     p-3 cursor-pointer hover:bg-gray-50 transition-all border
//                     ${selectedModel === model.id 
//                       ? 'bg-blue-50 border-blue-300' 
//                       : 'border-gray-200 hover:border-gray-300'
//                     }
//                   `}
//                   onClick={() => handleModelChange(model.id)}
//                 >
//                   <div className="flex items-center gap-3">
//                     <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
//                       {model.logo ? (
//                         <Image 
//                           src={model.logo} 
//                           alt={model.name} 
//                           width={22} 
//                           height={22}
//                           className="object-contain"
//                         />
//                       ) : (
//                         <FiCpu size={18} className="text-gray-600" />
//                       )}
//                     </div>
                    
//                     <div className="flex-1">
//                       <div className="flex items-center gap-2">
//                         <h4 className="font-medium text-gray-900 text-sm">{model.name}</h4>
//                         {selectedModel === model.id && (
//                           <span className="text-blue-600">
//                             <FiCheck size={14} />
//                           </span>
//                         )}
//                       </div>
//                       <div className="flex flex-wrap gap-1 mt-1">
//                         {model.strengths.map((strength, idx) => (
//                           <span 
//                             key={idx}
//                             className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs"
//                           >
//                             {strength}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Footer */}
//             <div className="p-3 bg-gray-50 border-t border-gray-200">
//               <p className="text-xs text-gray-500 text-center">
//                 {isTeacherModel 
//                   ? '✅ Vous utilisez le modèle recommandé par votre professeur'
//                   : '⚠️ Vous utilisez un modèle différent de celui recommandé'
//                 }
//               </p>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   )
// }

// app/student/assistant/StudentModelSelector.jsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { FiCpu, FiCheck, FiInfo } from 'react-icons/fi'

const ACADEMIC_MODELS = [
  {
    id: 'deepseek/deepseek-chat',
    name: 'DeepSeek',
    logo: '/models/deepseek.png',
    strengths: ['Mathématiques', 'Sciences', 'Logique']
  },
  {
    id: 'anthropic/claude-3-haiku',
    name: 'Claude 3 Haiku',
    logo: '/models/claude.svg',
    strengths: ['Analyse approfondie', 'Contextuelle', 'Technique']
  },
  {
    id: 'openai/gpt-4o',
    name: 'GPT-4o',
    logo: '/models/chatgpt.png',
    strengths: ['Polyvalence', 'Math', 'Créativité']
  },
  {
    id: 'google/gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    logo: '/models/gemini.jpg',
    strengths: ['Contexte (2M tokens)', 'Recherche', 'Multimodale']
  },
  {
    id: 'meta-llama/llama-3.3-70b-instruct',
    name: 'Llama 3.3 70B',
    logo: '/models/llama.png',
    strengths: ['Rapidité', 'Efficacité', 'Culture générale']
  },
  {
    id: 'qwen/qwen-2.5-72b-instruct',
    name: 'Qwen 2.5 72B',
    logo: '/models/qwen.png',
    strengths: ['Support multilingue', 'Raisonnement', 'Haute précision']
  },
  {
    id: 'x-ai/grok-4.3',
    name: 'Grok 4.3',
    logo: '/models/grok1.png',
    strengths: ['Algorithmique', 'Maths avancées', 'Physique théorique']
  },

]

export default function StudentModelSelector({ 
  coursId, 
  currentModel = 'deepseek/deepseek-chat',
  teacherModel = 'deepseek/deepseek-chat',
  onModelChange,
  professeurName = 'votre professeur'
}) {
  const [selectedModel, setSelectedModel] = useState(currentModel)
  const [isOpen, setIsOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [showNotice, setShowNotice] = useState(true)

  const isTeacherModel = selectedModel === teacherModel

  const handleModelChange = async (modelId) => {
    setSaving(true)
    
    console.log('🔄 Changement modèle étudiant:', {
      coursId,
      ancien: selectedModel,
      nouveau: modelId,
      modeleProf: teacherModel,
      estModeleProf: modelId === teacherModel
    })
    
    // Toujours sauvegarder dans le localStorage d'abord (fiable)
    try {
      localStorage.setItem(`model_pref_${coursId}`, modelId)
      console.log('✅ Modèle sauvegardé dans localStorage')
    } catch (e) {
      console.warn('localStorage non disponible:', e)
    }

    // Essayer de sauvegarder dans Supabase (optionnel)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { error } = await supabase
          .from('student_model_preferences')
          .upsert({
            student_id: user.id,
            cours_id: coursId,
            model_preference: modelId,
            updated_at: new Date().toISOString()
          }, {
            onConflict: 'student_id,cours_id'
          })

        if (error) {
          console.warn('Sauvegarde BDD ignorée (table manquante ou accès refusé):', error.message)
        } else {
          console.log('✅ Modèle sauvegardé dans Supabase')
        }
      }
    } catch (error) {
      console.warn('Sauvegarde Supabase ignorée:', error.message || error)
    } finally {
      setSelectedModel(modelId)
      setIsOpen(false)
      setSaving(false)
      
      // Notifier le parent
      if (onModelChange) {
        console.log('📤 Notification parent avec:', modelId)
        onModelChange(modelId)
      }
    }
  }

  const currentModelData = ACADEMIC_MODELS.find(m => m.id === selectedModel)
  const teacherModelData = ACADEMIC_MODELS.find(m => m.id === teacherModel)

  return (
    <div className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={saving}
        className="inline-flex items-center gap-2 px-3 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-150 disabled:opacity-50"
        title="Choisir le modèle IA"
      >
        {currentModelData?.logo ? (
          <Image 
            src={currentModelData.logo} 
            alt={currentModelData.name} 
            width={18} 
            height={18}
            className="object-contain"
          />
        ) : (
          <FiCpu size={14} />
        )}
        <span className="text-sm">{currentModelData?.name || 'DeepSeek'}</span>
        {!isTeacherModel && (
          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" title="Modèle personnalisé" />
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-[420px] bg-white border border-gray-200 shadow-xl z-50 max-h-[600px] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <FiCpu size={16} className="text-gray-600" />
                Modèle IA pour ce cours
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Personnalisez votre expérience d'apprentissage
              </p>
            </div>

            {showNotice && (
              <div className="mx-4 mt-4 p-3 bg-amber-50 border border-amber-200">
                <div className="flex items-start gap-2">
                  <FiInfo className="text-amber-600 mt-0.5 flex-shrink-0" size={16} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-amber-800 mb-1">
                      Recommandation du professeur
                    </p>
                    <p className="text-xs text-amber-700">
                      {professeurName} a sélectionné <strong>{teacherModelData?.name}</strong> comme modèle 
                      le plus adapté pour ce cours. Ce choix est basé sur la nature du contenu 
                      et les besoins pédagogiques. Vous pouvez néanmoins choisir un autre modèle 
                      selon vos préférences d'apprentissage.
                    </p>
                    <button 
                      onClick={() => setShowNotice(false)}
                      className="mt-2 text-xs text-amber-600 hover:text-amber-800 underline"
                    >
                      Compris, masquer ce message
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            <div className="p-2 px-4 pt-4">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                Modèle recommandé par le professeur
              </div>
              <div
                className={`
                  p-3 cursor-pointer transition-all border-2
                  ${selectedModel === teacherModel 
                    ? 'bg-green-50 border-green-400' 
                    : 'bg-green-50/50 border-green-200 hover:border-green-300'
                  }
                `}
                onClick={() => handleModelChange(teacherModel)}
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                    {teacherModelData?.logo ? (
                      <Image 
                        src={teacherModelData.logo} 
                        alt={teacherModelData.name} 
                        width={28} 
                        height={28}
                        className="object-contain"
                      />
                    ) : (
                      <FiCpu size={22} className="text-green-600" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-gray-900">{teacherModelData?.name}</h4>
                      {selectedModel === teacherModel && (
                        <span className="text-green-600">
                          <FiCheck size={16} />
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium">
                        Recommandé
                      </span>
                      <span className="text-xs text-green-700">
                        Choix de {professeurName}
                      </span>
                    </div>
                    {teacherModelData?.strengths && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {teacherModelData.strengths.map((strength, idx) => (
                          <span 
                            key={idx}
                            className="px-2 py-0.5 bg-green-50 text-green-700 text-xs border border-green-200"
                          >
                            {strength}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 py-3">
              <div className="border-t border-gray-200 relative">
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white px-3 text-xs text-gray-500">
                  Autres modèles disponibles
                </span>
              </div>
            </div>
            
            <div className="px-4 pb-4 space-y-2">
              {ACADEMIC_MODELS.filter(m => m.id !== teacherModel).map((model) => (
                <div
                  key={model.id}
                  className={`
                    p-3 cursor-pointer hover:bg-gray-50 transition-all border
                    ${selectedModel === model.id 
                      ? 'bg-blue-50 border-blue-300' 
                      : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                  onClick={() => handleModelChange(model.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                      {model.logo ? (
                        <Image 
                          src={model.logo} 
                          alt={model.name} 
                          width={22} 
                          height={22}
                          className="object-contain"
                        />
                      ) : (
                        <FiCpu size={18} className="text-gray-600" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-gray-900 text-sm">{model.name}</h4>
                        {selectedModel === model.id && (
                          <span className="text-blue-600">
                            <FiCheck size={14} />
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {model.strengths.map((strength, idx) => (
                          <span 
                            key={idx}
                            className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs"
                          >
                            {strength}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                {isTeacherModel 
                  ? '✅ Vous utilisez le modèle recommandé par votre professeur'
                  : '⚠️ Vous utilisez un modèle différent de celui recommandé'
                }
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}