
// // // app/student/assistant/AssistantClient.jsx
// // 'use client'

// // import { useState, useEffect, useMemo } from 'react'
// // import { 
// //   BookOpen, 
// //   GraduationCap, 
// //   FileText, 
// //   Lightbulb,
// //   ChevronLeft,
// //   User,
// //   Calendar,
// //   Layers,
// //   X,
// //   Menu,
// //   File,
// //   ChevronRight,
// //   AlertCircle,
// //   CheckCircle,
// //   FileWarning,
// //   MessageSquare,
// //   MoreVertical
// // } from 'lucide-react'
// // import { useLearningSession } from '@/hooks/useLearningSession'
// // import ChatInterface from './ChatInterface'
// // import CourseSelector from './CourseSelector'
// // import SessionTypeSelector from './SessionTypeSelector'
// // import { PiFilePdfLight, PiMicrosoftWordLogoFill, PiMicrosoftExcelLogoFill, PiMicrosoftPowerpointLogoLight, PiFileTxtLight } from "react-icons/pi"
// // import { BsFileEarmarkImage, BsFileEarmarkZip, BsFileEarmarkPlay } from "react-icons/bs"
// // import { FiFile } from "react-icons/fi"

// // // Mapping des types MIME vers icônes
// // const FILE_ICON_MAP = {
// //   // PDF
// //   'application/pdf': { icon: PiFilePdfLight, color: 'text-red-500', bg: 'bg-red-50' },
// //   // Word
// //   'application/msword': { icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50' },
// //   'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { 
// //     icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50' 
// //   },
// //   // Excel
// //   'application/vnd.ms-excel': { icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' },
// //   'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { 
// //     icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' 
// //   },
// //   // PowerPoint
// //   'application/vnd.ms-powerpoint': { icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50' },
// //   'application/vnd.openxmlformats-officedocument.presentationml.presentation': { 
// //     icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50' 
// //   },
// //   // Images
// //   'image/jpeg': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
// //   'image/png': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
// //   'image/gif': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
// //   'image/webp': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
// //   // Archives
// //   'application/zip': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
// //   'application/x-rar-compressed': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
// //   'application/x-7z-compressed': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
// //   // Videos
// //   'video/mp4': { icon: BsFileEarmarkPlay, color: 'text-indigo-500', bg: 'bg-indigo-50' },
// //   'video/webm': { icon: BsFileEarmarkPlay, color: 'text-indigo-500', bg: 'bg-indigo-50' },
// //   // Text
// //   'text/plain': { icon: PiFileTxtLight, color: 'text-gray-600', bg: 'bg-gray-50' },
// //   'text/markdown': { icon: PiFileTxtLight, color: 'text-gray-600', bg: 'bg-gray-50' },
// //   // CSV
// //   'text/csv': { icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' },
// // }

// // const DEFAULT_ICON = { icon: FiFile, color: 'text-gray-400', bg: 'bg-gray-50' }

// // function getFileIcon(fileType) {
// //   return FILE_ICON_MAP[fileType] || DEFAULT_ICON
// // }

// // export default function AssistantClient({ user, cours }) {
// //   const [selectedCours, setSelectedCours] = useState(null)
// //   const [sessionType, setSessionType] = useState(null)
// //   const [showDocumentsModal, setShowDocumentsModal] = useState(false)
// //   const [showMobileMenu, setShowMobileMenu] = useState(false)
  
// //   useEffect(() => {
// //     console.log('👤 AssistantClient reçoit:', {
// //       userId: user?.id,
// //       userFullName: user?.full_name,
// //       userPromotion: user?.promotion,
// //       coursTotal: cours?.length || 0,
// //       userPrenom: user?.full_name?.split(' ')[0]
// //     })
// //   }, [user, cours])

// //   const memoizedCours = useMemo(() => cours || [], [cours])

// //   // Utiliser le hook avec le nom complet de l'utilisateur
// //   const {
// //     messages,
// //     loading,
// //     error,
// //     sendMessage,
// //     endSession,
// //     coursInfo,
// //     hasDocuments,
// //     documentsCount,
// //     availableTopics,
// //     noteProfesseur  // ← Récupérer la note du professeur du hook
// //   } = useLearningSession(user?.id, selectedCours?.id, sessionType, user?.full_name)

// //   // Filtrer les cours accessibles à l'étudiant
// //   const availableCours = useMemo(() => {
// //     return memoizedCours.filter(c => {
// //       if (c.promotion) {
// //         return c.promotion === user?.promotion
// //       }
// //       return true
// //     })
// //   }, [memoizedCours, user?.promotion])

// //   const handleStartSession = (cours, type) => {
// //     console.log('🎯 Session démarrée:', { 
// //       cours: cours.titre, 
// //       type,
// //       coursId: cours.id,
// //       professeur: cours.professeur?.full_name
// //     })
// //     setSelectedCours(cours)
// //     setSessionType(type)
// //     setShowDocumentsModal(false)
// //     setShowMobileMenu(false)
// //   }

// //   const handleEndSession = () => {
// //     console.log('🛑 Fin de session')
// //     endSession()
// //     setSelectedCours(null)
// //     setSessionType(null)
// //   }

// //   const getInitials = (name) => {
// //     if (!name) return '?'
// //     return name
// //       .split(' ')
// //       .map(part => part.charAt(0).toUpperCase())
// //       .join('')
// //       .slice(0, 2)
// //   }

// //   const getSessionIcon = () => {
// //     switch(sessionType) {
// //       case 'apprentissage': return BookOpen
// //       case 'evaluation': return FileText
// //       case 'conseil': return Lightbulb
// //       default: return MessageSquare
// //     }
// //   }

// //   const getSessionLabel = () => {
// //     switch(sessionType) {
// //       case 'apprentissage': return 'Apprentissage'
// //       case 'evaluation': return 'Évaluation'
// //       case 'conseil': return 'Conseils'
// //       default: return 'Assistant'
// //     }
// //   }

// //   const getSessionColor = () => {
// //     switch(sessionType) {
// //       case 'apprentissage': return 'green'
// //       case 'evaluation': return 'blue'
// //       case 'conseil': return 'purple'
// //       default: return 'gray'
// //     }
// //   }

// //   const getDocumentCount = () => {
// //     if (!selectedCours) return 0
    
// //     if (selectedCours.documents) {
// //       if (Array.isArray(selectedCours.documents)) {
// //         return selectedCours.documents.length
// //       } else if (typeof selectedCours.documents === 'object') {
// //         return selectedCours.documents.count || 0
// //       }
// //     }
    
// //     if (selectedCours.document_count) {
// //       return selectedCours.document_count
// //     }
    
// //     return documentsCount || 0
// //   }

// //   const getAllDocuments = () => {
// //     if (!selectedCours) return []
    
// //     // Si les documents sont déjà chargés dans selectedCours
// //     if (selectedCours.documents && Array.isArray(selectedCours.documents)) {
// //       return selectedCours.documents
// //     }
    
// //     return []
// //   }

// //   const formatFileSize = (bytes) => {
// //     if (!bytes) return 'Taille inconnue'
// //     const sizes = ['o', 'Ko', 'Mo', 'Go']
// //     const i = Math.floor(Math.log(bytes) / Math.log(1024))
// //     return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
// //   }

// //   const handleDocumentClick = (doc) => {
// //     if (doc.file_url) {
// //       window.open(doc.file_url, '_blank')
// //     } else if (doc.file_path) {
// //       // Construire l'URL publique si nécessaire
// //       const publicUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/documents/${doc.file_path}`
// //       window.open(publicUrl, '_blank')
// //     }
// //   }

// //   // Écran de sélection des cours
// //   if (!selectedCours || !sessionType) {
// //     return (
// //       <div className="h-full bg-gray-50">
// //         <div className="max-w-7xl mx-auto px-4 mt-2">
// //           {/* En-tête */}
// //           <div className="mb-2 text-center">
// //             <h1 className="text-2xl font-bold text-gray-900 mb-2">
// //               Assistant d'Apprentissage
// //             </h1>
          
// //           </div>
          
// //           <div className="grid lg:grid-cols-2 gap-8">
// //             <CourseSelector 
// //               cours={availableCours} 
// //               onSelect={(c) => handleStartSession(c, sessionType)}
// //               disabled={!sessionType}
// //               studentPromo={user?.promotion}
// //             />
// //             <SessionTypeSelector 
// //               onSelect={(type) => setSessionType(type)}
// //               selectedType={sessionType}
// //             />
// //           </div>
// //         </div>
// //       </div>
// //     )
// //   }

// //   const SessionIcon = getSessionIcon()
// //   const sessionColor = getSessionColor()

// //   return (
// //     <div className="flex h-full ">
// //       {/* Overlay mobile */}
// //       {showMobileMenu && (
// //         <div 
// //           className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-all duration-300"
// //           onClick={() => setShowMobileMenu(false)}
// //         />
// //       )}

// //       {/* Modal des documents */}
// //       {showDocumentsModal && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
// //           {/* Overlay de fond */}
// //           <div 
// //             className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
// //             onClick={() => setShowDocumentsModal(false)}
// //           />
          
// //           {/* Contenu de la modal */}
// //           <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-[80vh] animate-in fade-in zoom-in duration-200">
// //             {/* Header de la modal */}
// //             <div className="sticky top-0 bg-white rounded-t-2xl border-b border-gray-200 px-6 py-4 flex items-center justify-between">
// //               <div className="flex items-center gap-3">
// //                 <div className="p-2 bg-blue-50 rounded-xl">
// //                   <FileText className="w-5 h-5 text-blue-600" />
// //                 </div>
// //                 <div>
// //                   <h3 className="font-semibold text-gray-900">Documents du cours</h3>
// //                   <p className="text-sm text-gray-500 truncate max-w-[200px]">{selectedCours?.titre}</p>
// //                 </div>
// //               </div>
// //               <button
// //                 onClick={() => setShowDocumentsModal(false)}
// //                 className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
// //               >
// //                 <X className="w-5 h-5 text-gray-500" />
// //               </button>
// //             </div>
            
// //             {/* Contenu de la modal */}
// //             <div className="flex-1 overflow-y-auto p-6">
// //               {/* État des documents */}
// //               <div className={`mb-6 p-4 rounded-xl ${
// //                 getDocumentCount() > 0 
// //                   ? 'bg-green-50 border border-green-100' 
// //                   : 'bg-amber-50 border border-amber-100'
// //               }`}>
// //                 {getDocumentCount() > 0 ? (
// //                   <div className="flex items-center gap-2 text-green-700">
// //                     <CheckCircle className="w-5 h-5" />
// //                     <span className="text-sm font-medium">
// //                       {getDocumentCount()} document{getDocumentCount() > 1 ? 's' : ''} disponible{getDocumentCount() > 1 ? 's' : ''}
// //                     </span>
// //                   </div>
// //                 ) : (
// //                   <div className="flex items-center gap-2 text-amber-700">
// //                     <FileWarning className="w-5 h-5" />
// //                     <span className="text-sm font-medium">Aucun document disponible</span>
// //                   </div>
// //                 )}
// //                 {getDocumentCount() === 0 && selectedCours?.professeur && (
// //                   <p className="text-xs text-amber-600 mt-2">
// //                     Contactez {selectedCours.professeur.full_name} pour obtenir les supports de cours
// //                   </p>
// //                 )}
// //               </div>
              
// //               {/* Note du professeur dans la modal */}
// //               {noteProfesseur && (
// //                 <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
// //                   <div className="flex items-start gap-2">
// //                     <MessageSquare className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
// //                     <div>
// //                       <p className="text-xs font-medium text-blue-800 mb-1">
// //                         Note de {selectedCours?.professeur?.full_name || 'votre professeur'}
// //                       </p>
// //                       <p className="text-xs text-blue-700 line-clamp-3">
// //                         {noteProfesseur}
// //                       </p>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}
              
// //               {/* Liste des documents avec icônes spécifiques par type */}
// //               <div className="space-y-3">
// //                 {getAllDocuments().map((doc, idx) => {
// //                   const { icon: Icon, color, bg } = getFileIcon(doc.file_type)
// //                   return (
// //                     <div 
// //                       key={doc.id || idx} 
// //                       className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-all duration-200 group cursor-pointer border border-transparent hover:border-gray-200"
// //                       onClick={() => handleDocumentClick(doc)}
// //                     >
// //                       <div className="flex items-center gap-3">
// //                         <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 shadow-sm`}>
// //                           <Icon className={`w-6 h-6 ${color}`} />
// //                         </div>
// //                         <div className="flex-1 min-w-0">
// //                           <p className="text-sm font-medium text-gray-800 truncate group-hover:text-blue-600 transition-colors" title={doc.file_name}>
// //                             {doc.file_name}
// //                           </p>
// //                           <div className="flex items-center gap-2 mt-1">
// //                             {doc.size && (
// //                               <p className="text-xs text-gray-400">
// //                                 {formatFileSize(doc.size)}
// //                               </p>
// //                             )}
// //                             {doc.file_type && (
// //                               <p className="text-xs text-gray-400 uppercase">
// //                                 {doc.file_type.split('/')[1] || doc.file_type}
// //                               </p>
// //                             )}
// //                           </div>
// //                         </div>
// //                         <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
// //                       </div>
// //                     </div>
// //                   )
// //                 })}
                
// //                 {getAllDocuments().length === 0 && (
// //                   <div className="text-center py-12">
// //                     <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
// //                       <FileText className="w-10 h-10 text-gray-400" />
// //                     </div>
// //                     <p className="text-gray-500 font-medium mb-1">Aucun document disponible</p>
// //                     <p className="text-xs text-gray-400">
// //                       Les réponses seront basées sur les connaissances générales
// //                     </p>
// //                   </div>
// //                 )}
// //               </div>

// //               {/* Pied de page avec statistiques */}
// //               {getDocumentCount() > 0 && (
// //                 <div className="mt-6 pt-4 border-t border-gray-100">
// //                   <p className="text-xs text-gray-400 text-center">
// //                     📄 {getDocumentCount()} document{getDocumentCount() > 1 ? 's' : ''} au total
// //                     {availableTopics?.length > 0 && (
// //                       <span className="ml-2">
// //                         • {availableTopics.length} sujets détectés
// //                       </span>
// //                     )}
// //                   </p>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Zone principale du chat */}
// //       <div className="flex-1 flex flex-col items-center ">
// //         {/* Header moderne et minimal */}
// //         <div className="bg-white border-b   border-gray-200 px-4 py-2 flex items-center justify-between sticky top-0 z-10 shadow-sm">
// //           {/* Partie gauche */}
// //           <div className="flex items-center gap-3">
// //             {/* Bouton menu mobile */}
// //             <button
// //               onClick={() => setShowMobileMenu(!showMobileMenu)}
// //               className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
// //             >
// //               <Menu className="w-5 h-5 text-gray-600" />
// //             </button>

// //             {/* Bouton changer de cours */}
// //             <button
// //               onClick={handleEndSession}
// //               className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
// //             >
// //               <ChevronLeft className="h-4 w-4" />
// //               <span className="hidden sm:inline">Changer</span>
// //             </button>

// //             {/* Séparateur */}
// //             <div className="h-6 w-px bg-gray-200 hidden sm:block" />

// //             {/* Infos session */}
// //             <div className="flex items-center gap-2">
// //               <div className={`p-1.5 bg-${sessionColor}-100 rounded-lg`}>
// //                 <SessionIcon className={`w-4 h-4 text-${sessionColor}-600`} />
// //               </div>
// //               <div className="hidden sm:block">
// //                 <p className="text-sm font-medium text-gray-900">
// //                   {getSessionLabel()}
// //                 </p>
// //                 <p className="text-xs text-gray-500 truncate max-w-[150px]">
// //                   {selectedCours.titre}
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Infos professeur - version minimaliste */}
// //             {selectedCours.professeur && (
// //               <div className="hidden md:flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded-lg">
// //                 {selectedCours.professeur.profile_image ? (
// //                   <img 
// //                     src={selectedCours.professeur.profile_image}
// //                     alt={selectedCours.professeur.full_name}
// //                     className="w-5 h-5 rounded-full object-cover"
// //                   />
// //                 ) : (
// //                   <User className="w-3 h-3 text-gray-400" />
// //                 )}
// //                 <span className="text-xs text-gray-500">
// //                   {selectedCours.professeur.full_name?.split(' ')[0]}
// //                 </span>
// //               </div>
// //             )}

// //             {/* Indicateur de note du professeur */}
// //             {noteProfesseur && (
// //               <div className="hidden lg:block">
// //                 <div className="px-2 py-0.5 bg-blue-50 rounded-full flex items-center gap-1">
// //                   <MessageSquare className="w-3 h-3 text-blue-500" />
// //                   <span className="text-xs text-blue-600">Note dispo</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //           {/* Partie droite */}
// //           <div className="flex items-center gap-2">
// //             {/* Bouton documents avec icônes miniatures */}
// //             <button
// //               onClick={() => setShowDocumentsModal(true)}
// //               className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
// //             >
// //               <div className="flex items-center -space-x-1">
// //                 {getAllDocuments().slice(0, 3).map((doc, idx) => {
// //                   const { icon: Icon, color } = getFileIcon(doc.file_type)
// //                   return (
// //                     <div key={idx} className="w-5 h-5 bg-white rounded border border-gray-200 flex items-center justify-center shadow-sm">
// //                       <Icon className={`w-3 h-3 ${color}`} />
// //                     </div>
// //                   )
// //                 })}
// //                 {getDocumentCount() > 3 && (
// //                   <div className="w-5 h-5 bg-gray-100 rounded border border-gray-200 flex items-center justify-center shadow-sm">
// //                     <span className="text-[10px] font-medium text-gray-600">+{getDocumentCount() - 3}</span>
// //                   </div>
// //                 )}
// //                 {getDocumentCount() === 0 && (
// //                   <File className="h-4 w-4 text-gray-400" />
// //                 )}
// //               </div>
// //               <span className="hidden sm:inline">Documents</span>
// //               {getDocumentCount() > 0 && (
// //                 <span className="bg-gray-100 text-gray-600 text-xs px-1.5 py-0.5 rounded-full">
// //                   {getDocumentCount()}
// //                 </span>
// //               )}
// //             </button>

// //             {/* Séparateur */}
// //             <div className="h-6 w-px bg-gray-200 hidden sm:block" />

// //             {/* Avatar utilisateur - version minimaliste */}
// //             <div className="flex items-center gap-2">
// //               {user?.profile_image ? (
// //                 <img 
// //                   src={user.profile_image} 
// //                   alt={user.full_name}
// //                   className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-100"
// //                 />
// //               ) : (
// //                 <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-sm">
// //                   <span className="text-xs font-medium text-white">
// //                     {getInitials(user?.full_name)}
// //                   </span>
// //                 </div>
// //               )}
// //               <div className="hidden sm:block">
// //                 <p className="text-sm font-medium text-gray-900">
// //                   {user?.full_name?.split(' ')[0]}
// //                 </p>
// //                 <p className="text-xs text-gray-500">
// //                   {user?.promotion || 'Étudiant'}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Chat Interface avec toutes les props nécessaires */}
// //         <ChatInterface
// //           messages={messages}
// //           loading={loading}
// //           error={error}
// //           onSendMessage={sendMessage}
// //           sessionType={sessionType}
// //           user={user}
// //           coursInfo={selectedCours}
// //           hasDocuments={getDocumentCount() > 0}
// //           documentsCount={getDocumentCount()}
// //           noteProfesseur={noteProfesseur}  // ← Passer la note du professeur
// //         />
// //       </div>
// //     </div>
// //   )
// // }

// // app/student/assistant/AssistantClient.jsx
// 'use client'

// import { useState, useEffect, useMemo, useCallback } from 'react'
// import { 
//   BookOpen, 
//   GraduationCap, 
//   FileText, 
//   Lightbulb,
//   ChevronLeft,
//   User,
//   Calendar,
//   Layers,
//   X,
//   Menu,
//   File,
//   ChevronRight,
//   AlertCircle,
//   CheckCircle,
//   FileWarning,
//   MessageSquare,
//   MoreVertical
// } from 'lucide-react'
// import { useLearningSession } from '@/hooks/useLearningSession'
// import ChatInterface from './ChatInterface'
// import CourseSelector from './CourseSelector'
// import SessionTypeSelector from './SessionTypeSelector'
// import StudentModelSelector from './StudentModelSelector'
// import { PiFilePdfLight, PiMicrosoftWordLogoFill, PiMicrosoftExcelLogoFill, PiMicrosoftPowerpointLogoLight, PiFileTxtLight } from "react-icons/pi"
// import { BsFileEarmarkImage, BsFileEarmarkZip, BsFileEarmarkPlay } from "react-icons/bs"
// import { FiFile } from "react-icons/fi"

// // Mapping des types MIME vers icônes
// const FILE_ICON_MAP = {
//   // PDF
//   'application/pdf': { icon: PiFilePdfLight, color: 'text-red-500', bg: 'bg-red-50' },
//   // Word
//   'application/msword': { icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50' },
//   'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { 
//     icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50' 
//   },
//   // Excel
//   'application/vnd.ms-excel': { icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' },
//   'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { 
//     icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' 
//   },
//   // PowerPoint
//   'application/vnd.ms-powerpoint': { icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50' },
//   'application/vnd.openxmlformats-officedocument.presentationml.presentation': { 
//     icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50' 
//   },
//   // Images
//   'image/jpeg': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
//   'image/png': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
//   'image/gif': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
//   'image/webp': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
//   // Archives
//   'application/zip': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
//   'application/x-rar-compressed': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
//   'application/x-7z-compressed': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
//   // Videos
//   'video/mp4': { icon: BsFileEarmarkPlay, color: 'text-indigo-500', bg: 'bg-indigo-50' },
//   'video/webm': { icon: BsFileEarmarkPlay, color: 'text-indigo-500', bg: 'bg-indigo-50' },
//   // Text
//   'text/plain': { icon: PiFileTxtLight, color: 'text-gray-600', bg: 'bg-gray-50' },
//   'text/markdown': { icon: PiFileTxtLight, color: 'text-gray-600', bg: 'bg-gray-50' },
//   // CSV
//   'text/csv': { icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' },
// }

// const DEFAULT_ICON = { icon: FiFile, color: 'text-gray-400', bg: 'bg-gray-50' }

// function getFileIcon(fileType) {
//   return FILE_ICON_MAP[fileType] || DEFAULT_ICON
// }

// export default function AssistantClient({ user, cours }) {
//   const [selectedCours, setSelectedCours] = useState(null)
//   const [sessionType, setSessionType] = useState(null)
//   const [showDocumentsModal, setShowDocumentsModal] = useState(false)
//   const [showMobileMenu, setShowMobileMenu] = useState(false)
//   const [currentModel, setCurrentModel] = useState(null)
  
//   useEffect(() => {
//     console.log('👤 AssistantClient reçoit:', {
//       userId: user?.id,
//       userFullName: user?.full_name,
//       userPromotion: user?.promotion,
//       coursTotal: cours?.length || 0,
//       userPrenom: user?.full_name?.split(' ')[0]
//     })
//   }, [user, cours])

//   // Initialiser le modèle quand le cours change
//   useEffect(() => {
//     if (selectedCours) {
//       // Priorité : préférence sauvegardée > préférence étudiant en BDD > préférence prof > défaut
//       const savedPref = localStorage.getItem(`model_pref_${selectedCours.id}`)
//       const studentPref = selectedCours.student_model_preference
//       const teacherPref = selectedCours.model_preference
      
//       setCurrentModel(savedPref || studentPref || teacherPref || 'deepseek/deepseek-chat')
//     }
//   }, [selectedCours])

//   const memoizedCours = useMemo(() => cours || [], [cours])

//   // Utiliser le hook avec le nom complet de l'utilisateur et le modèle choisi
//   const {
//     messages,
//     loading,
//     error,
//     sendMessage,
//     endSession,
//     coursInfo,
//     hasDocuments,
//     documentsCount,
//     availableTopics,
//     noteProfesseur
//   } = useLearningSession(
//     user?.id, 
//     selectedCours?.id, 
//     sessionType, 
//     user?.full_name,
//     currentModel // Passer le modèle courant au hook
//   )

//   // Filtrer les cours accessibles à l'étudiant
//   const availableCours = useMemo(() => {
//     return memoizedCours.filter(c => {
//       if (c.promotion) {
//         return c.promotion === user?.promotion
//       }
//       return true
//     })
//   }, [memoizedCours, user?.promotion])

//   const handleStartSession = (cours, type) => {
//     console.log('🎯 Session démarrée:', { 
//       cours: cours.titre, 
//       type,
//       coursId: cours.id,
//       professeur: cours.professeur?.full_name
//     })
//     setSelectedCours(cours)
//     setSessionType(type)
//     setShowDocumentsModal(false)
//     setShowMobileMenu(false)
//   }

//   const handleEndSession = () => {
//     console.log('🛑 Fin de session')
//     endSession()
//     setSelectedCours(null)
//     setSessionType(null)
//     setCurrentModel(null)
//   }

//   // Gestionnaire de changement de modèle
//   const handleModelChange = useCallback((newModel) => {
//     setCurrentModel(newModel)
//     // Sauvegarder dans le localStorage comme fallback
//     if (selectedCours) {
//       localStorage.setItem(`model_pref_${selectedCours.id}`, newModel)
//     }
//     console.log('🔄 Modèle changé pour:', newModel)
//   }, [selectedCours])

//   const getInitials = (name) => {
//     if (!name) return '?'
//     return name
//       .split(' ')
//       .map(part => part.charAt(0).toUpperCase())
//       .join('')
//       .slice(0, 2)
//   }

//   const getSessionIcon = () => {
//     switch(sessionType) {
//       case 'apprentissage': return BookOpen
//       case 'evaluation': return FileText
//       case 'conseil': return Lightbulb
//       default: return MessageSquare
//     }
//   }

//   const getSessionLabel = () => {
//     switch(sessionType) {
//       case 'apprentissage': return 'Apprentissage'
//       case 'evaluation': return 'Évaluation'
//       case 'conseil': return 'Conseils'
//       default: return 'Assistant'
//     }
//   }

//   const getSessionColor = () => {
//     switch(sessionType) {
//       case 'apprentissage': return 'green'
//       case 'evaluation': return 'blue'
//       case 'conseil': return 'purple'
//       default: return 'gray'
//     }
//   }

//   const getDocumentCount = () => {
//     if (!selectedCours) return 0
    
//     if (selectedCours.documents) {
//       if (Array.isArray(selectedCours.documents)) {
//         return selectedCours.documents.length
//       } else if (typeof selectedCours.documents === 'object') {
//         return selectedCours.documents.count || 0
//       }
//     }
    
//     if (selectedCours.document_count) {
//       return selectedCours.document_count
//     }
    
//     return documentsCount || 0
//   }

//   const getAllDocuments = () => {
//     if (!selectedCours) return []
    
//     // Si les documents sont déjà chargés dans selectedCours
//     if (selectedCours.documents && Array.isArray(selectedCours.documents)) {
//       return selectedCours.documents
//     }
    
//     return []
//   }

//   const formatFileSize = (bytes) => {
//     if (!bytes) return 'Taille inconnue'
//     const sizes = ['o', 'Ko', 'Mo', 'Go']
//     const i = Math.floor(Math.log(bytes) / Math.log(1024))
//     return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
//   }

//   const handleDocumentClick = (doc) => {
//     if (doc.file_url) {
//       window.open(doc.file_url, '_blank')
//     } else if (doc.file_path) {
//       // Construire l'URL publique si nécessaire
//       const publicUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/documents/${doc.file_path}`
//       window.open(publicUrl, '_blank')
//     }
//   }

//   // Écran de sélection des cours
//   if (!selectedCours || !sessionType) {
//     return (
//       <div className="h-full bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 mt-2">
//           {/* En-tête */}
//           <div className="mb-2 text-center">
//             <h1 className="text-2xl font-bold text-gray-900 mb-2">
//               Assistant d'Apprentissage
//             </h1>
//           </div>
          
//           <div className="grid lg:grid-cols-2 gap-8">
//             <CourseSelector 
//               cours={availableCours} 
//               onSelect={(c) => handleStartSession(c, sessionType)}
//               disabled={!sessionType}
//               studentPromo={user?.promotion}
//             />
//             <SessionTypeSelector 
//               onSelect={(type) => setSessionType(type)}
//               selectedType={sessionType}
//             />
//           </div>
//         </div>
//       </div>
//     )
//   }

//   const SessionIcon = getSessionIcon()
//   const sessionColor = getSessionColor()

//   return (
//     <div className="flex h-full">
//       {/* Overlay mobile */}
//       {showMobileMenu && (
//         <div 
//           className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-all duration-300"
//           onClick={() => setShowMobileMenu(false)}
//         />
//       )}

//       {/* Modal des documents */}
//       {showDocumentsModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           {/* Overlay de fond */}
//           <div 
//             className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
//             onClick={() => setShowDocumentsModal(false)}
//           />
          
//           {/* Contenu de la modal */}
//           <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-[80vh] animate-in fade-in zoom-in duration-200">
//             {/* Header de la modal */}
//             <div className="sticky top-0 bg-white rounded-t-2xl border-b border-gray-200 px-6 py-4 flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="p-2 bg-blue-50 rounded-xl">
//                   <FileText className="w-5 h-5 text-blue-600" />
//                 </div>
//                 <div>
//                   <h3 className="font-semibold text-gray-900">Documents du cours</h3>
//                   <p className="text-sm text-gray-500 truncate max-w-[200px]">{selectedCours?.titre}</p>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setShowDocumentsModal(false)}
//                 className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//               >
//                 <X className="w-5 h-5 text-gray-500" />
//               </button>
//             </div>
            
//             {/* Contenu de la modal */}
//             <div className="flex-1 overflow-y-auto p-6">
//               {/* État des documents */}
//               <div className={`mb-6 p-4 rounded-xl ${
//                 getDocumentCount() > 0 
//                   ? 'bg-green-50 border border-green-100' 
//                   : 'bg-amber-50 border border-amber-100'
//               }`}>
//                 {getDocumentCount() > 0 ? (
//                   <div className="flex items-center gap-2 text-green-700">
//                     <CheckCircle className="w-5 h-5" />
//                     <span className="text-sm font-medium">
//                       {getDocumentCount()} document{getDocumentCount() > 1 ? 's' : ''} disponible{getDocumentCount() > 1 ? 's' : ''}
//                     </span>
//                   </div>
//                 ) : (
//                   <div className="flex items-center gap-2 text-amber-700">
//                     <FileWarning className="w-5 h-5" />
//                     <span className="text-sm font-medium">Aucun document disponible</span>
//                   </div>
//                 )}
//                 {getDocumentCount() === 0 && selectedCours?.professeur && (
//                   <p className="text-xs text-amber-600 mt-2">
//                     Contactez {selectedCours.professeur.full_name} pour obtenir les supports de cours
//                   </p>
//                 )}
//               </div>
              
//               {/* Note du professeur dans la modal */}
//               {noteProfesseur && (
//                 <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
//                   <div className="flex items-start gap-2">
//                     <MessageSquare className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
//                     <div>
//                       <p className="text-xs font-medium text-blue-800 mb-1">
//                         Note de {selectedCours?.professeur?.full_name || 'votre professeur'}
//                       </p>
//                       <p className="text-xs text-blue-700 line-clamp-3">
//                         {noteProfesseur}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}
              
//               {/* Liste des documents avec icônes spécifiques par type */}
//               <div className="space-y-3">
//                 {getAllDocuments().map((doc, idx) => {
//                   const { icon: Icon, color, bg } = getFileIcon(doc.file_type)
//                   return (
//                     <div 
//                       key={doc.id || idx} 
//                       className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-all duration-200 group cursor-pointer border border-transparent hover:border-gray-200"
//                       onClick={() => handleDocumentClick(doc)}
//                     >
//                       <div className="flex items-center gap-3">
//                         <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 shadow-sm`}>
//                           <Icon className={`w-6 h-6 ${color}`} />
//                         </div>
//                         <div className="flex-1 min-w-0">
//                           <p className="text-sm font-medium text-gray-800 truncate group-hover:text-blue-600 transition-colors" title={doc.file_name}>
//                             {doc.file_name}
//                           </p>
//                           <div className="flex items-center gap-2 mt-1">
//                             {doc.size && (
//                               <p className="text-xs text-gray-400">
//                                 {formatFileSize(doc.size)}
//                               </p>
//                             )}
//                             {doc.file_type && (
//                               <p className="text-xs text-gray-400 uppercase">
//                                 {doc.file_type.split('/')[1] || doc.file_type}
//                               </p>
//                             )}
//                           </div>
//                         </div>
//                         <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
//                       </div>
//                     </div>
//                   )
//                 })}
                
//                 {getAllDocuments().length === 0 && (
//                   <div className="text-center py-12">
//                     <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
//                       <FileText className="w-10 h-10 text-gray-400" />
//                     </div>
//                     <p className="text-gray-500 font-medium mb-1">Aucun document disponible</p>
//                     <p className="text-xs text-gray-400">
//                       Les réponses seront basées sur les connaissances générales
//                     </p>
//                   </div>
//                 )}
//               </div>

//               {/* Pied de page avec statistiques */}
//               {getDocumentCount() > 0 && (
//                 <div className="mt-6 pt-4 border-t border-gray-100">
//                   <p className="text-xs text-gray-400 text-center">
//                     📄 {getDocumentCount()} document{getDocumentCount() > 1 ? 's' : ''} au total
//                     {availableTopics?.length > 0 && (
//                       <span className="ml-2">
//                         • {availableTopics.length} sujets détectés
//                       </span>
//                     )}
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Zone principale du chat */}
//       <div className="flex-1 flex flex-col items-center">
//         {/* Header moderne et minimal */}
//         <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between sticky top-0 z-10 shadow-sm">
//           {/* Partie gauche */}
//           <div className="flex items-center gap-3">
//             {/* Bouton menu mobile */}
//             <button
//               onClick={() => setShowMobileMenu(!showMobileMenu)}
//               className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
//             >
//               <Menu className="w-5 h-5 text-gray-600" />
//             </button>

//             {/* Bouton changer de cours */}
//             <button
//               onClick={handleEndSession}
//               className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
//             >
//               <ChevronLeft className="h-4 w-4" />
//               <span className="hidden sm:inline">Changer</span>
//             </button>

//             {/* Séparateur */}
//             <div className="h-6 w-px bg-gray-200 hidden sm:block" />

//             {/* Infos session */}
//             <div className="flex items-center gap-2">
//               <div className={`p-1.5 bg-${sessionColor}-100 rounded-lg`}>
//                 <SessionIcon className={`w-4 h-4 text-${sessionColor}-600`} />
//               </div>
//               <div className="hidden sm:block">
//                 <p className="text-sm font-medium text-gray-900">
//                   {getSessionLabel()}
//                 </p>
//                 <p className="text-xs text-gray-500 truncate max-w-[150px]">
//                   {selectedCours.titre}
//                 </p>
//               </div>
//             </div>

//             {/* Infos professeur - version minimaliste */}
//             {selectedCours.professeur && (
//               <div className="hidden md:flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded-lg">
//                 {selectedCours.professeur.profile_image ? (
//                   <img 
//                     src={selectedCours.professeur.profile_image}
//                     alt={selectedCours.professeur.full_name}
//                     className="w-5 h-5 rounded-full object-cover"
//                   />
//                 ) : (
//                   <User className="w-3 h-3 text-gray-400" />
//                 )}
//                 <span className="text-xs text-gray-500">
//                   {selectedCours.professeur.full_name?.split(' ')[0]}
//                 </span>
//               </div>
//             )}

//             {/* Indicateur de note du professeur */}
//             {noteProfesseur && (
//               <div className="hidden lg:block">
//                 <div className="px-2 py-0.5 bg-blue-50 rounded-full flex items-center gap-1">
//                   <MessageSquare className="w-3 h-3 text-blue-500" />
//                   <span className="text-xs text-blue-600">Note dispo</span>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Partie droite */}
//           <div className="flex items-center gap-2">
//             {/* NOUVEAU : Sélecteur de modèle pour l'étudiant */}
//             {selectedCours && currentModel && (
//               <StudentModelSelector 
//                 coursId={selectedCours.id}
//                 currentModel={currentModel}
//                 teacherModel={selectedCours.model_preference || 'deepseek/deepseek-chat'}
//                 onModelChange={handleModelChange}
//                 professeurName={selectedCours.professeur?.full_name?.split(' ')[0] || 'votre professeur'}
//               />
//             )}

//             {/* Séparateur */}
//             <div className="h-6 w-px bg-gray-200" />

//             {/* Bouton documents avec icônes miniatures */}
//             <button
//               onClick={() => setShowDocumentsModal(true)}
//               className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
//             >
//               <div className="flex items-center -space-x-1">
//                 {getAllDocuments().slice(0, 3).map((doc, idx) => {
//                   const { icon: Icon, color } = getFileIcon(doc.file_type)
//                   return (
//                     <div key={idx} className="w-5 h-5 bg-white rounded border border-gray-200 flex items-center justify-center shadow-sm">
//                       <Icon className={`w-3 h-3 ${color}`} />
//                     </div>
//                   )
//                 })}
//                 {getDocumentCount() > 3 && (
//                   <div className="w-5 h-5 bg-gray-100 rounded border border-gray-200 flex items-center justify-center shadow-sm">
//                     <span className="text-[10px] font-medium text-gray-600">+{getDocumentCount() - 3}</span>
//                   </div>
//                 )}
//                 {getDocumentCount() === 0 && (
//                   <File className="h-4 w-4 text-gray-400" />
//                 )}
//               </div>
//               <span className="hidden sm:inline">Documents</span>
//               {getDocumentCount() > 0 && (
//                 <span className="bg-gray-100 text-gray-600 text-xs px-1.5 py-0.5 rounded-full">
//                   {getDocumentCount()}
//                 </span>
//               )}
//             </button>

//             {/* Séparateur */}
//             <div className="h-6 w-px bg-gray-200 hidden sm:block" />

//             {/* Avatar utilisateur - version minimaliste */}
//             <div className="flex items-center gap-2">
//               {user?.profile_image ? (
//                 <img 
//                   src={user.profile_image} 
//                   alt={user.full_name}
//                   className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-100"
//                 />
//               ) : (
//                 <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-sm">
//                   <span className="text-xs font-medium text-white">
//                     {getInitials(user?.full_name)}
//                   </span>
//                 </div>
//               )}
//               <div className="hidden sm:block">
//                 <p className="text-sm font-medium text-gray-900">
//                   {user?.full_name?.split(' ')[0]}
//                 </p>
//                 <p className="text-xs text-gray-500">
//                   {user?.promotion || 'Étudiant'}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Chat Interface avec toutes les props nécessaires */}
//         <ChatInterface
//           messages={messages}
//           loading={loading}
//           error={error}
//           onSendMessage={sendMessage}
//           sessionType={sessionType}
//           user={user}
//           coursInfo={selectedCours}
//           hasDocuments={getDocumentCount() > 0}
//           documentsCount={getDocumentCount()}
//           noteProfesseur={noteProfesseur}
//         />
//       </div>
//     </div>
//   )
// }

// app/student/assistant/AssistantClient.jsx
'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Lightbulb,
  ChevronLeft,
  User,
  Calendar,
  Layers,
  X,
  Menu,
  File,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  FileWarning,
  MessageSquare,
  MoreVertical
} from 'lucide-react'
import { useLearningSession } from '@/hooks/useLearningSession'
import ChatInterface from './ChatInterface'
import CourseSelector from './CourseSelector'
import SessionTypeSelector from './SessionTypeSelector'
import StudentModelSelector from './StudentModelSelector'
import { PiFilePdfLight, PiMicrosoftWordLogoFill, PiMicrosoftExcelLogoFill, PiMicrosoftPowerpointLogoLight, PiFileTxtLight } from "react-icons/pi"
import { BsFileEarmarkImage, BsFileEarmarkZip, BsFileEarmarkPlay } from "react-icons/bs"
import { FiFile } from "react-icons/fi"

// Mapping des types MIME vers icônes
const FILE_ICON_MAP = {
  'application/pdf': { icon: PiFilePdfLight, color: 'text-red-500', bg: 'bg-red-50' },
  'application/msword': { icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { 
    icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50' 
  },
  'application/vnd.ms-excel': { icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' },
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { 
    icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' 
  },
  'application/vnd.ms-powerpoint': { icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50' },
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': { 
    icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50' 
  },
  'image/jpeg': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
  'image/png': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
  'image/gif': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
  'image/webp': { icon: BsFileEarmarkImage, color: 'text-purple-500', bg: 'bg-purple-50' },
  'application/zip': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  'application/x-rar-compressed': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  'application/x-7z-compressed': { icon: BsFileEarmarkZip, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  'video/mp4': { icon: BsFileEarmarkPlay, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  'video/webm': { icon: BsFileEarmarkPlay, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  'text/plain': { icon: PiFileTxtLight, color: 'text-gray-600', bg: 'bg-gray-50' },
  'text/markdown': { icon: PiFileTxtLight, color: 'text-gray-600', bg: 'bg-gray-50' },
  'text/csv': { icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50' },
}

const DEFAULT_ICON = { icon: FiFile, color: 'text-gray-400', bg: 'bg-gray-50' }

function getFileIcon(fileType) {
  return FILE_ICON_MAP[fileType] || DEFAULT_ICON
}

export default function AssistantClient({ user, cours }) {
  const [selectedCours, setSelectedCours] = useState(null)
  const [sessionType, setSessionType] = useState(null)
  const [showDocumentsModal, setShowDocumentsModal] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [currentModel, setCurrentModel] = useState(null)
  
  useEffect(() => {
    console.log('👤 AssistantClient reçoit:', {
      userId: user?.id,
      userFullName: user?.full_name,
      userPromotion: user?.promotion,
      coursTotal: cours?.length || 0,
      userPrenom: user?.full_name?.split(' ')[0]
    })
  }, [user, cours])

  // Initialiser le modèle quand le cours change
  useEffect(() => {
    if (selectedCours) {
      // Priorité : préférence sauvegardée (localStorage) > préférence étudiant (BDD) > préférence prof > défaut
      const savedPref = localStorage.getItem(`model_pref_${selectedCours.id}`)
      const studentPref = selectedCours.student_model_preference
      const teacherPref = selectedCours.model_preference
      
      const initialModel = savedPref || studentPref || teacherPref || 'deepseek/deepseek-chat'
      
      console.log('🔍 Initialisation modèle:', {
        savedPref,
        studentPref,
        teacherPref,
        initialModel
      })
      
      setCurrentModel(initialModel)
    }
  }, [selectedCours])

  const memoizedCours = useMemo(() => cours || [], [cours])

  // Utiliser le hook avec le nom complet de l'utilisateur ET le modèle courant
  const {
    messages,
    loading,
    error,
    sendMessage,
    endSession,
    coursInfo,
    hasDocuments,
    documentsCount,
    availableTopics,
    noteProfesseur
  } = useLearningSession(
    user?.id, 
    selectedCours?.id, 
    sessionType, 
    user?.full_name,
    currentModel  // ← 5ème paramètre CRUCIAL
  )

  // Filtrer les cours accessibles à l'étudiant
  const availableCours = useMemo(() => {
    return memoizedCours.filter(c => {
      if (c.promotion) {
        return c.promotion === user?.promotion
      }
      return true
    })
  }, [memoizedCours, user?.promotion])

  const handleStartSession = (cours, type) => {
    console.log('🎯 Session démarrée:', { 
      cours: cours.titre, 
      type,
      coursId: cours.id,
      professeur: cours.professeur?.full_name,
      modelPreference: cours.model_preference
    })
    setSelectedCours(cours)
    setSessionType(type)
    setShowDocumentsModal(false)
    setShowMobileMenu(false)
  }

  const handleEndSession = () => {
    console.log('🛑 Fin de session')
    endSession()
    setSelectedCours(null)
    setSessionType(null)
    setCurrentModel(null)
  }

  // Gestionnaire de changement de modèle
  const handleModelChange = useCallback((newModel) => {
    console.log('🔄 Changement de modèle:', {
      ancien: currentModel,
      nouveau: newModel
    })
    
    setCurrentModel(newModel)
    
    // Sauvegarder dans le localStorage comme fallback
    if (selectedCours) {
      localStorage.setItem(`model_pref_${selectedCours.id}`, newModel)
    }
  }, [selectedCours, currentModel])

  const getInitials = (name) => {
    if (!name) return '?'
    return name
      .split(' ')
      .map(part => part.charAt(0).toUpperCase())
      .join('')
      .slice(0, 2)
  }

  const getSessionIcon = () => {
    switch(sessionType) {
      case 'apprentissage': return BookOpen
      case 'evaluation': return FileText
      case 'conseil': return Lightbulb
      default: return MessageSquare
    }
  }

  const getSessionLabel = () => {
    switch(sessionType) {
      case 'apprentissage': return 'Apprentissage'
      case 'evaluation': return 'Évaluation'
      case 'conseil': return 'Conseils'
      default: return 'Assistant'
    }
  }

  const getSessionColor = () => {
    switch(sessionType) {
      case 'apprentissage': return 'green'
      case 'evaluation': return 'blue'
      case 'conseil': return 'purple'
      default: return 'gray'
    }
  }

  const getDocumentCount = () => {
    if (!selectedCours) return 0
    
    if (selectedCours.documents) {
      if (Array.isArray(selectedCours.documents)) {
        return selectedCours.documents.length
      } else if (typeof selectedCours.documents === 'object') {
        return selectedCours.documents.count || 0
      }
    }
    
    if (selectedCours.document_count) {
      return selectedCours.document_count
    }
    
    return documentsCount || 0
  }

  const getAllDocuments = () => {
    if (!selectedCours) return []
    
    if (selectedCours.documents && Array.isArray(selectedCours.documents)) {
      return selectedCours.documents
    }
    
    return []
  }

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Taille inconnue'
    const sizes = ['o', 'Ko', 'Mo', 'Go']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
  }

  const handleDocumentClick = (doc) => {
    if (doc.file_url) {
      window.open(doc.file_url, '_blank')
    } else if (doc.file_path) {
      const publicUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/documents/${doc.file_path}`
      window.open(publicUrl, '_blank')
    }
  }

  // Écran de sélection des cours
  if (!selectedCours || !sessionType) {
    return (
      <div className="h-full bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 mt-2">
          <div className="mb-2 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Assistant d'Apprentissage
            </h1>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <CourseSelector 
              cours={availableCours} 
              onSelect={(c) => handleStartSession(c, sessionType)}
              disabled={!sessionType}
              studentPromo={user?.promotion}
            />
            <SessionTypeSelector 
              onSelect={(type) => setSessionType(type)}
              selectedType={sessionType}
            />
          </div>
        </div>
      </div>
    )
  }

  const SessionIcon = getSessionIcon()
  const sessionColor = getSessionColor()

  return (
    <div className="flex h-full">
      {/* Overlay mobile */}
      {showMobileMenu && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-all duration-300"
          onClick={() => setShowMobileMenu(false)}
        />
      )}

      {/* Modal des documents */}
      {showDocumentsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setShowDocumentsModal(false)}
          />
          
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-[80vh] animate-in fade-in zoom-in duration-200">
            <div className="sticky top-0 bg-white rounded-t-2xl border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-xl">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Documents du cours</h3>
                  <p className="text-sm text-gray-500 truncate max-w-[200px]">{selectedCours?.titre}</p>
                </div>
              </div>
              <button
                onClick={() => setShowDocumentsModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              <div className={`mb-6 p-4 rounded-xl ${
                getDocumentCount() > 0 
                  ? 'bg-green-50 border border-green-100' 
                  : 'bg-amber-50 border border-amber-100'
              }`}>
                {getDocumentCount() > 0 ? (
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">
                      {getDocumentCount()} document{getDocumentCount() > 1 ? 's' : ''} disponible{getDocumentCount() > 1 ? 's' : ''}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-amber-700">
                    <FileWarning className="w-5 h-5" />
                    <span className="text-sm font-medium">Aucun document disponible</span>
                  </div>
                )}
                {getDocumentCount() === 0 && selectedCours?.professeur && (
                  <p className="text-xs text-amber-600 mt-2">
                    Contactez {selectedCours.professeur.full_name} pour obtenir les supports de cours
                  </p>
                )}
              </div>
              
              {noteProfesseur && (
                <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
                  <div className="flex items-start gap-2">
                    <MessageSquare className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-blue-800 mb-1">
                        Note de {selectedCours?.professeur?.full_name || 'votre professeur'}
                      </p>
                      <p className="text-xs text-blue-700 line-clamp-3">
                        {noteProfesseur}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="space-y-3">
                {getAllDocuments().map((doc, idx) => {
                  const { icon: Icon, color, bg } = getFileIcon(doc.file_type)
                  return (
                    <div 
                      key={doc.id || idx} 
                      className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-all duration-200 group cursor-pointer border border-transparent hover:border-gray-200"
                      onClick={() => handleDocumentClick(doc)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 shadow-sm`}>
                          <Icon className={`w-6 h-6 ${color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate group-hover:text-blue-600 transition-colors" title={doc.file_name}>
                            {doc.file_name}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            {doc.size && (
                              <p className="text-xs text-gray-400">
                                {formatFileSize(doc.size)}
                              </p>
                            )}
                            {doc.file_type && (
                              <p className="text-xs text-gray-400 uppercase">
                                {doc.file_type.split('/')[1] || doc.file_type}
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  )
                })}
                
                {getAllDocuments().length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-10 h-10 text-gray-400" />
                    </div>
                    <p className="text-gray-500 font-medium mb-1">Aucun document disponible</p>
                    <p className="text-xs text-gray-400">
                      Les réponses seront basées sur les connaissances générales
                    </p>
                  </div>
                )}
              </div>

              {getDocumentCount() > 0 && (
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-400 text-center">
                    📄 {getDocumentCount()} document{getDocumentCount() > 1 ? 's' : ''} au total
                    {availableTopics?.length > 0 && (
                      <span className="ml-2">
                        • {availableTopics.length} sujets détectés
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Zone principale du chat */}
      <div className="flex-1 flex flex-col items-center">
        {/* Header moderne et minimal */}
        <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          {/* Partie gauche */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>

            <button
              onClick={handleEndSession}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Changer</span>
            </button>

            <div className="h-6 w-px bg-gray-200 hidden sm:block" />

            <div className="flex items-center gap-2">
              <div className={`p-1.5 bg-${sessionColor}-100 rounded-lg`}>
                <SessionIcon className={`w-4 h-4 text-${sessionColor}-600`} />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-900">
                  {getSessionLabel()}
                </p>
                <p className="text-xs text-gray-500 truncate max-w-[150px]">
                  {selectedCours.titre}
                </p>
              </div>
            </div>

            {selectedCours.professeur && (
              <div className="hidden md:flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded-lg">
                {selectedCours.professeur.profile_image ? (
                  <img 
                    src={selectedCours.professeur.profile_image}
                    alt={selectedCours.professeur.full_name}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-3 h-3 text-gray-400" />
                )}
                <span className="text-xs text-gray-500">
                  {selectedCours.professeur.full_name?.split(' ')[0]}
                </span>
              </div>
            )}

            {noteProfesseur && (
              <div className="hidden lg:block">
                <div className="px-2 py-0.5 bg-blue-50 rounded-full flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-blue-500" />
                  <span className="text-xs text-blue-600">Note dispo</span>
                </div>
              </div>
            )}
          </div>

          {/* Partie droite */}
          <div className="flex items-center gap-2">
            {/* Sélecteur de modèle pour l'étudiant */}
            {selectedCours && currentModel && (
              <StudentModelSelector 
                coursId={selectedCours.id}
                currentModel={currentModel}
                teacherModel={selectedCours.model_preference || 'deepseek/deepseek-chat'}
                onModelChange={handleModelChange}
                professeurName={selectedCours.professeur?.full_name?.split(' ')[0] || 'votre professeur'}
              />
            )}

            <div className="h-6 w-px bg-gray-200" />

            <button
              onClick={() => setShowDocumentsModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              <div className="flex items-center -space-x-1">
                {getAllDocuments().slice(0, 3).map((doc, idx) => {
                  const { icon: Icon, color } = getFileIcon(doc.file_type)
                  return (
                    <div key={idx} className="w-5 h-5 bg-white rounded border border-gray-200 flex items-center justify-center shadow-sm">
                      <Icon className={`w-3 h-3 ${color}`} />
                    </div>
                  )
                })}
                {getDocumentCount() > 3 && (
                  <div className="w-5 h-5 bg-gray-100 rounded border border-gray-200 flex items-center justify-center shadow-sm">
                    <span className="text-[10px] font-medium text-gray-600">+{getDocumentCount() - 3}</span>
                  </div>
                )}
                {getDocumentCount() === 0 && (
                  <File className="h-4 w-4 text-gray-400" />
                )}
              </div>
              <span className="hidden sm:inline">Documents</span>
              {getDocumentCount() > 0 && (
                <span className="bg-gray-100 text-gray-600 text-xs px-1.5 py-0.5 rounded-full">
                  {getDocumentCount()}
                </span>
              )}
            </button>

            <div className="h-6 w-px bg-gray-200 hidden sm:block" />

            <div className="flex items-center gap-2">
              {user?.profile_image ? (
                <img 
                  src={user.profile_image} 
                  alt={user.full_name}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-100"
                />
              ) : (
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-sm">
                  <span className="text-xs font-medium text-white">
                    {getInitials(user?.full_name)}
                  </span>
                </div>
              )}
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-900">
                  {user?.full_name?.split(' ')[0]}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.promotion || 'Étudiant'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <ChatInterface
          messages={messages}
          loading={loading}
          error={error}
          onSendMessage={sendMessage}
          sessionType={sessionType}
          user={user}
          coursInfo={selectedCours}
          hasDocuments={getDocumentCount() > 0}
          documentsCount={getDocumentCount()}
          noteProfesseur={noteProfesseur}
            currentModel={currentModel}  
        />
      </div>
    </div>
  )
}