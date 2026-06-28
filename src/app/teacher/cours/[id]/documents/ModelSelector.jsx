

// // components/ModelSelector.jsx
// 'use client'

// import { useState } from 'react'
// import Image from 'next/image'
// import { supabase } from '@/lib/supabase'
// import { FiCpu, FiCheck } from 'react-icons/fi'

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
//     strengths: ['Polyvalence', 'math', 'Créativité']
//   },
//   {
//     id: 'google/gemini-2.5-flash',
//     name: 'gemini-2.5-flash',
//     logo: '/models/gemini.jpg',
//     strengths: ['Contexte(2M tokens)', 'Recherche documentaire', 'multimodale']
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
//     strengths: ['Support multilingue', 'Raisonnement ', 'Haute précision']
//   },
//   {
//     id: 'x-ai/grok-2',
//     name: 'Grok 2',
//     logo: '/models/grok1.png',
//     strengths: ['Algorithmique', 'Mathématiques avancées', 'Physique théorique']
//   },
//   {
//     id: 'zhipu/glm-4v-plus',
//     name: 'GLM-4V Plus',
//     logo: '/models/zhipu.svg',
//     strengths: ['Mathématiques', 'Raisonnement abstrait', 'Traitement rapide']
//   }
// ]

// export default function ModelSelector({ coursId, currentModel = 'deepseek/deepseek-chat' }) {
//   const [selectedModel, setSelectedModel] = useState(currentModel)
//   const [isOpen, setIsOpen] = useState(false)
//   const [saving, setSaving] = useState(false)

//   const handleModelChange = async (modelId) => {
//     setSaving(true)
//     try {
//       const { error } = await supabase
//         .from('cours')
//         .update({ model_preference: modelId })
//         .eq('id', coursId)

//       if (error) throw error
      
//       setSelectedModel(modelId)
//       setIsOpen(false)
//     } catch (error) {
//       console.error('Erreur sauvegarde modèle:', error)
//       alert('Erreur lors de la sauvegarde du modèle')
//     } finally {
//       setSaving(false)
//     }
//   }

//   const currentModelData = ACADEMIC_MODELS.find(m => m.id === selectedModel)

//   return (
//     <div className="relative z-50">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="inline-flex items-center gap-2 px-4 py-3 border border-gray-300 text-gray-700  transition-colors duration-150"
//         title="Choisir le modèle IA"
//       >
//         {currentModelData?.logo ? (
//           <Image 
//             src={currentModelData.logo} 
//             alt={currentModelData.name} 
//             width={20} 
//             height={20}
//             className="object-contain"
//           />
//         ) : (
//           <FiCpu size={16} />
//         )}
//         <span className="text-sm">{currentModelData?.name || 'DeepSeek'}</span>
//       </button>

//       {isOpen && (
//         <>
//           <div 
//             className="fixed inset-0 z-40"
//             onClick={() => setIsOpen(false)}
//           />
//           <div className="absolute right-0 mt-2 w-[400px] bg-white border border-gray-200 shadow-xl z-50 max-h-[500px] overflow-y-auto">
//             <div className="p-4 border-b border-gray-200">
//               <h3 className="font-semibold text-gray-900">Choisir le modèle IA</h3>
//               <p className="text-sm text-gray-600 mt-1">
//                 Le modèle sélectionné sera utilisé pour répondre aux questions
//               </p>
//             </div>
            
//             <div className="p-2">
//               {ACADEMIC_MODELS.map((model) => (
//                 <div
//                   key={model.id}
//                   className={`
//                     p-3 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0
//                     ${selectedModel === model.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''}
//                   `}
//                   onClick={() => handleModelChange(model.id)}
//                 >
//                   <div className="flex items-center gap-3">
//                     <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
//                       {model.logo ? (
//                         <Image 
//                           src={model.logo} 
//                           alt={model.name} 
//                           width={24} 
//                           height={24}
//                           className="object-contain"
//                         />
//                       ) : (
//                         <FiCpu size={20} className="text-gray-600" />
//                       )}
//                     </div>
                    
//                     <div className="flex-1">
//                       <div className="flex items-center gap-2">
//                         <h4 className="font-medium text-gray-900">{model.name}</h4>
//                         {selectedModel === model.id && (
//                           <span className="text-blue-600">
//                             <FiCheck size={16} />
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

//             <div className="p-3 bg-gray-50 border-t border-gray-200">
//               <p className="text-xs text-gray-500 text-center">
//                 {ACADEMIC_MODELS.length} modèles disponibles
//               </p>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   )
// }



// components/ModelSelector.jsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { FiCpu, FiCheck } from 'react-icons/fi'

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
    strengths: ['Polyvalence', 'math', 'Créativité']
  },
  {
    id: 'google/gemini-2.5-flash',
    name: 'gemini-2.5-flash',
    logo: '/models/gemini.jpg',
    strengths: ['Contexte(2M tokens)', 'Recherche documentaire', 'multimodale']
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
    strengths: ['Support multilingue', 'Raisonnement ', 'Haute précision']
  },
  {
    id: 'x-ai/grok-4.3',
    name: 'Grok 4.3',
    logo: '/models/grok1.png',
    strengths: ['Algorithmique', 'Mathématiques avancées', 'Physique théorique']
  },
 
]

export default function ModelSelector({ coursId, currentModel = 'deepseek/deepseek-chat' }) {
  const [selectedModel, setSelectedModel] = useState(currentModel)
  const [isOpen, setIsOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleModelChange = async (modelId) => {
    setSaving(true)
    try {
      const { error } = await supabase
        .from('cours')
        .update({ model_preference: modelId })
        .eq('id', coursId)

      if (error) throw error
      
      setSelectedModel(modelId)
      setIsOpen(false)
    } catch (error) {
      console.error('Erreur sauvegarde modèle:', error)
      alert('Erreur lors de la sauvegarde du modèle')
    } finally {
      setSaving(false)
    }
  }

  const currentModelData = ACADEMIC_MODELS.find(m => m.id === selectedModel)

  return (
    <div className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-4 py-3 border border-gray-300 text-gray-700  transition-colors duration-150"
        title="Choisir le modèle IA"
      >
        {currentModelData?.logo ? (
          <Image 
            src={currentModelData.logo} 
            alt={currentModelData.name} 
            width={20} 
            height={20}
            className="object-contain"
          />
        ) : (
          <FiCpu size={16} />
        )}
        <span className="text-sm">{currentModelData?.name || 'DeepSeek'}</span>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-[400px] bg-white border border-gray-200 shadow-xl z-50 max-h-[500px] overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Choisir le modèle IA</h3>
              <p className="text-sm text-gray-600 mt-1">
                Le modèle sélectionné sera utilisé pour répondre aux questions
              </p>
            </div>
            
            <div className="p-2">
              {ACADEMIC_MODELS.map((model) => (
                <div
                  key={model.id}
                  className={`
                    p-3 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0
                    ${selectedModel === model.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''}
                  `}
                  onClick={() => handleModelChange(model.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                      {model.logo ? (
                        <Image 
                          src={model.logo} 
                          alt={model.name} 
                          width={24} 
                          height={24}
                          className="object-contain"
                        />
                      ) : (
                        <FiCpu size={20} className="text-gray-600" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-gray-900">{model.name}</h4>
                        {selectedModel === model.id && (
                          <span className="text-blue-600">
                            <FiCheck size={16} />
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
                {ACADEMIC_MODELS.length} modèles disponibles
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}