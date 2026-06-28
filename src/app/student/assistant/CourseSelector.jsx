
// app/student/assistant/CourseSelector.jsx
'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { 
  FiFile, 
  FiClock,
  FiUser,
  FiChevronLeft,
  FiChevronRight,
  FiBookOpen,
  FiFileText
} from 'react-icons/fi'
import { 
  BsFileEarmarkImage,
  BsFileEarmarkZip,
  BsFileEarmarkPlay 
} from 'react-icons/bs'
import { PiMicrosoftPowerpointLogoLight, PiFileTxtLight, PiMicrosoftExcelLogoFill, PiFilePdfLight, PiMicrosoftWordLogoFill } from "react-icons/pi"

// Configuration des modèles avec leurs logos
// app/student/assistant/CourseSelector.jsx - Vérifier MODEL_CONFIG
const MODEL_CONFIG = {
  'deepseek/deepseek-chat': { name: 'DeepSeek', logo: '/models/deepseek.png' },
  'anthropic/claude-3-haiku': { name: 'Claude', logo: '/models/claude.svg' },
  'openai/gpt-4o': { name: 'GPT-4o', logo: '/models/chatgpt.png' },
  'google/gemini-2.5-flash': { name: 'Gemini', logo: '/models/gemini.jpg' },
  'meta-llama/llama-3.3-70b-instruct': { name: 'Llama', logo: '/models/llama.png' },
  'qwen/qwen-2.5-72b-instruct': { name: 'Qwen', logo: '/models/qwen.png' },
  'x-ai/grok-4.3': { name: 'Grok 4.3', logo: '/models/grok1.png' },  // ← CORRIGER
}

// Mapping des types MIME vers icônes
const FILE_ICON_MAP = {
  'application/pdf': { icon: PiFilePdfLight, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
  'application/msword': { icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { 
    icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' 
  },
  'application/vnd.ms-excel': { icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { 
    icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' 
  },
  'application/vnd.ms-powerpoint': { icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': { 
    icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' 
  },
  'image/jpeg': { icon: BsFileEarmarkImage, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  'image/png': { icon: BsFileEarmarkImage, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  'image/gif': { icon: BsFileEarmarkImage, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  'application/zip': { icon: BsFileEarmarkZip, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  'application/x-rar-compressed': { icon: BsFileEarmarkZip, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  'video/mp4': { icon: BsFileEarmarkPlay, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  'text/plain': { icon: PiFileTxtLight, color: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200' },
}

const DEFAULT_ICON = { icon: FiFile, color: 'text-gray-400', bg: 'bg-gray-50', border: 'border-gray-200' }

function getFileIcon(fileType) {
  return FILE_ICON_MAP[fileType] || DEFAULT_ICON
}

function getRelativeTime(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now - date) / 1000)
  
  const intervals = {
    année: 31536000,
    mois: 2592000,
    semaine: 604800,
    jour: 86400,
    heure: 3600,
    minute: 60
  }
  
  for (const [unit, seconds] of Object.entries(intervals)) {
    const interval = Math.floor(diffInSeconds / seconds)
    
    if (interval >= 1) {
      if (interval === 1) {
        return `il y a 1 ${unit}`
      } else {
        let pluralUnit = unit
        if (unit === 'mois') {
          pluralUnit = 'mois'
        } else {
          pluralUnit = unit + 's'
        }
        return `il y a ${interval} ${pluralUnit}`
      }
    }
  }
  
  return 'il y a quelques secondes'
}

export default function CourseSelector({ cours, onSelect, disabled, studentPromo }) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 3
  
  // Calculer la pagination
  const totalPages = Math.ceil(cours.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentCours = cours.slice(startIndex, endIndex)
  
  // Réinitialiser à la page 1 quand la liste des cours change
  useEffect(() => {
    setCurrentPage(1)
  }, [cours.length])
  
  useEffect(() => {
    console.log('🎓 CourseSelector reçoit:', {
      nombreCours: cours.length,
      studentPromo,
      pageActuelle: currentPage,
      totalPages
    })
  }, [cours, studentPromo, currentPage, totalPages])

  const handlePageChange = (page) => {
    setCurrentPage(page)
    // Scroll en haut de la liste
    document.querySelector('.courses-list')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  return (
    <div className="bg-white border border-gray-200 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <FiBookOpen className="text-gray-700" size={20} />
              Choisir un cours
              {studentPromo && (
                <span className="ml-2 text-sm font-medium text-gray-500">
                  Promotion {studentPromo}
                </span>
              )}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Sélectionnez un cours pour commencer l'assistant
            </p>
          </div>
          
          {cours.length > 0 && (
            <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 border border-gray-200">
              {cours.length} cours disponible{cours.length > 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>
      
      {/* Liste des cours */}
      <div className="p-6 courses-list">
        {cours.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-50 border border-gray-200 flex items-center justify-center mx-auto mb-4">
              <FiBookOpen className="text-gray-300" size={32} />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Aucun cours disponible</h3>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              Aucun cours n'est actuellement disponible pour votre promotion ({studentPromo}).
              <br />
              Veuillez contacter vos enseignants pour plus d'informations.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {currentCours.map((c) => {
                const coursDocs = c.documents || []
                const hasDocs = coursDocs.length > 0
                const documentsCount = coursDocs.length
                const remainingDocs = documentsCount - 3
                const relativeTime = getRelativeTime(c.created_at)
                const professeur = c.professeur || {}
                const modelInfo = MODEL_CONFIG[c.model_preference] || MODEL_CONFIG['deepseek/deepseek-chat']
                
                return (
                  <button
                    key={c.id}
                    onClick={() => onSelect(c)}
                    disabled={disabled}
                    className={`w-full text-left transition-all px-4 py-1 ${
                      disabled 
                        ? ' border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                        : ' border-gray-200 hover:border-gray-900 hover:shadow-md hover:bg-gray-50'
                    }`}
                  >
                    <div className="">
                      {/* En-tête du cours */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-base mb-1">
                            {c.titre}
                          </h3>
                          
                          {/* Description sur une ligne avec truncate */}
                          {c.description && (
                            <div className="flex items-center gap-1.5 mb-2">
                              <FiFileText size={12} className="text-gray-400 flex-shrink-0" />
                              <p className="text-xs text-gray-500 truncate">
                                {c.description}
                              </p>
                            </div>
                          )}
                          
                          {/* Professeur et Modèle IA sur la même ligne */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {professeur.profile_image ? (
                                <img 
                                  src={professeur.profile_image} 
                                  alt={professeur.full_name || 'Professeur'}
                                  className="w-6 h-6 border border-gray-200 rounded-full object-cover"
                                />
                              ) : (
                                <div className="w-6 h-6 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
                                  <FiUser size={12} className="text-gray-500" />
                                </div>
                              )}
                              <span className="text-sm text-gray-700 font-medium">
                                {professeur.full_name || 'Professeur'}
                              </span>
                              <span className="text-gray-300">•</span>
                              <span className="text-xs text-gray-500 flex items-center gap-1">
                                <FiClock size={11} />
                                {relativeTime}
                              </span>
                            </div>
                            
                            {/* Modèle IA utilisé */}
                            <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 border border-gray-200">
                              {modelInfo.logo && (
                                <Image 
                                  src={modelInfo.logo} 
                                  alt={modelInfo.name}
                                  width={14}
                                  height={14}
                                  className="object-contain"
                                />
                              )}
                              <span className="text-xs text-gray-600 font-medium">
                                {modelInfo.name}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        {!disabled && (
                          <svg className="w-5 h-5 text-gray-400 flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                          </svg>
                        )}
                      </div>
                      
                      {/* Documents */}
                      <div className="mt-3">
                        {hasDocs ? (
                          <>
                            <div className="flex items-center gap-2 mb-2">
                              {coursDocs.slice(0, 3).map((doc, idx) => {
                                const { icon: Icon, color, bg, border } = getFileIcon(doc.file_type)
                                return (
                                  <div
                                    key={idx}
                                    className={`w-8 h-8 ${bg} border ${border} flex items-center justify-center`}
                                    title={doc.file_name}
                                  >
                                    <Icon className={color} size={15} />
                                  </div>
                                )
                              })}
                              {remainingDocs > 0 && (
                                <div className="w-8 h-8 bg-gray-50 border border-gray-200 flex items-center justify-center">
                                  <span className="text-xs font-medium text-gray-600">
                                    +{remainingDocs}
                                  </span>
                                </div>
                              )}
                            </div>
                            <p className="text-xs text-gray-500">
                              {documentsCount} document{documentsCount > 1 ? 's' : ''}
                            </p>
                          </>
                        ) : (
                          <span className="text-xs font-medium px-2.5 py-1 bg-gray-100 text-gray-600 border border-gray-200">
                            Aucun document
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
                <div className="text-xs text-gray-500">
                  Page {currentPage} sur {totalPages}
                </div>
                
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`w-8 h-8 flex items-center justify-center border transition-all ${
                      currentPage === 1
                        ? 'border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50'
                        : 'border-gray-200 text-gray-700 hover:border-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <FiChevronLeft size={16} />
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-8 h-8 flex items-center justify-center text-sm font-medium transition-all border ${
                        currentPage === page
                          ? 'bg-gray-900 text-white border-gray-900'
                          : 'border-gray-200 text-gray-700 hover:border-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`w-8 h-8 flex items-center justify-center border transition-all ${
                      currentPage === totalPages
                        ? 'border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50'
                        : 'border-gray-200 text-gray-700 hover:border-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <FiChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      
      {/* Footer */}
      {cours.length > 0 && (
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          {disabled ? (
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 bg-gray-400"></span>
              Sélectionnez d'abord un mode d'apprentissage
            </p>
          ) : (
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 bg-green-500"></span>
              Prêt à commencer - Choisissez un cours
            </p>
          )}
        </div>
      )}
    </div>
  )
}