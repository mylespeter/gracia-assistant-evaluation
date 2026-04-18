
 

// 'use client'

// import { useState } from 'react'
// import { supabase } from '@/lib/supabase'
// import { DocumentProcessingService } from '@/services/documentProcessingService'
// import { 
//   FiFile, 
//   FiTrash2, 
//   FiUpload,
//   FiCheckCircle,
//   FiAlertCircle,
//   FiX,
//   FiClock
// } from 'react-icons/fi'
// import { 
//   BsFileEarmarkImage,
//   BsFileEarmarkZip,
//   BsFileEarmarkMusic,
//   BsFileEarmarkPlay
// } from 'react-icons/bs'
// import { PiMicrosoftPowerpointLogoLight, PiMicrosoftExcelLogoFill, PiFilePdfLight, PiMicrosoftWordLogoFill, PiFileTxtLight } from "react-icons/pi"

// // Mapping des types MIME vers des catégories
// const FILE_CATEGORIES = {
//   pdf: {
//     patterns: ['application/pdf', '.pdf'],
//     icon: PiFilePdfLight,
//     color: 'text-red-600',
//     bg: 'bg-red-50',
//     border: 'border-red-200'
//   },
//   word: {
//     patterns: [
//       'application/msword',
//       'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
//       '.doc', '.docx'
//     ],
//     icon: PiMicrosoftWordLogoFill,
//     color: 'text-blue-600',
//     bg: 'bg-blue-50',
//     border: 'border-blue-200'
//   },
//   excel: {
//     patterns: [
//       'application/vnd.ms-excel',
//       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//       '.xls', '.xlsx'
//     ],
//     icon: PiMicrosoftExcelLogoFill,
//     color: 'text-green-600',
//     bg: 'bg-green-50',
//     border: 'border-green-200'
//   },
//   powerpoint: {
//     patterns: [
//       'application/vnd.ms-powerpoint',
//       'application/vnd.openxmlformats-officedocument.presentationml.presentation',
//       '.ppt', '.pptx'
//     ],
//     icon: PiMicrosoftPowerpointLogoLight,
//     color: 'text-orange-600',
//     bg: 'bg-orange-50',
//     border: 'border-orange-200'
//   },
//   image: {
//     patterns: ['image/', '.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'],
//     icon: BsFileEarmarkImage,
//     color: 'text-purple-600',
//     bg: 'bg-purple-50',
//     border: 'border-purple-200'
//   },
//   archive: {
//     patterns: ['application/zip', 'application/x-rar-compressed', '.zip', '.rar'],
//     icon: BsFileEarmarkZip,
//     color: 'text-amber-600',
//     bg: 'bg-amber-50',
//     border: 'border-amber-200'
//   },
//   audio: {
//     patterns: ['audio/', '.mp3', '.wav', '.ogg'],
//     icon: BsFileEarmarkMusic,
//     color: 'text-pink-600',
//     bg: 'bg-pink-50',
//     border: 'border-pink-200'
//   },
//   video: {
//     patterns: ['video/', '.mp4', '.avi', '.mov'],
//     icon: BsFileEarmarkPlay,
//     color: 'text-indigo-600',
//     bg: 'bg-indigo-50',
//     border: 'border-indigo-200'
//   },
//   text: {
//     patterns: ['text/plain', '.txt'],
//     icon: PiFileTxtLight,
//     color: 'text-gray-600',
//     bg: 'bg-gray-50',
//     border: 'border-gray-200'
//   }
// }

// export default function DocumentsManager({ 
//   coursId, 
//   documents: initialDocuments = [], 
//   teacherId,
//   onDocumentUploaded,
//   onDocumentDeleted 
// }) {
//   const [documents, setDocuments] = useState(initialDocuments)
//   const [uploading, setUploading] = useState(false)
//   const [progress, setProgress] = useState({ upload: 0, processing: 0 })
//   const [step, setStep] = useState('')
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState('')
//   const [deletingId, setDeletingId] = useState(null)

//   const getFileIcon = (fileType, fileName) => {
//     // Essayer de trouver par type MIME d'abord
//     for (const [_, category] of Object.entries(FILE_CATEGORIES)) {
//       if (category.patterns.some(pattern => 
//         fileType.toLowerCase().includes(pattern.toLowerCase())
//       )) {
//         return {
//           icon: category.icon,
//           color: category.color,
//           bg: category.bg,
//           border: category.border
//         }
//       }
//     }

//     // Si pas trouvé par type MIME, essayer par extension
//     const extension = fileName.split('.').pop()?.toLowerCase()
//     if (extension) {
//       for (const [_, category] of Object.entries(FILE_CATEGORIES)) {
//         if (category.patterns.some(pattern => 
//           pattern.startsWith('.') && pattern.slice(1) === extension
//         )) {
//           return {
//             icon: category.icon,
//             color: category.color,
//             bg: category.bg,
//             border: category.border
//           }
//         }
//       }
//     }

//     // Fallback
//     return {
//       icon: FiFile,
//       color: 'text-gray-400',
//       bg: 'bg-gray-50',
//       border: 'border-gray-200'
//     }
//   }

//   const formatFileSize = (bytes) => {
//     if (bytes === 0) return '0 B'
//     const k = 1024
//     const sizes = ['B', 'KB', 'MB', 'GB']
//     const i = Math.floor(Math.log(bytes) / Math.log(k))
//     return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
//   }

//   const handleFileUpload = async (e) => {
//     const file = e.target.files?.[0]
//     if (!file) return

//     const allowedTypes = [
//       'application/pdf',
//       'application/msword',
//       'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
//       'application/vnd.ms-excel',
//       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//       'application/vnd.ms-powerpoint',
//       'application/vnd.openxmlformats-officedocument.presentationml.presentation',
//       'text/plain',
//       'image/',
//       'application/zip',
//       'application/x-rar-compressed'
//     ]

//     const isAllowed = allowedTypes.some(type => 
//       type.endsWith('/') ? file.type.startsWith(type) : file.type === type
//     )

//     if (!isAllowed) {
//       setError('Format non supporté')
//       return
//     }

//     if (file.size > 50 * 1024 * 1024) {
//       setError('Fichier trop volumineux (max 50MB)')
//       return
//     }

//     setUploading(true)
//     setError('')
//     setSuccess('')
//     setProgress({ upload: 0, processing: 0 })

//     try {
//       setStep('Upload en cours...')
//       const fileExt = file.name.split('.').pop()
//       const fileName = `${Date.now()}_${crypto.randomUUID()}.${fileExt}`
//       const filePath = `${teacherId}/${coursId}/${fileName}`

//       const { error: uploadError } = await supabase.storage
//         .from('documents')
//         .upload(filePath, file)

//       if (uploadError) throw uploadError
//       setProgress(p => ({ ...p, upload: 50 }))

//       setStep('Enregistrement...')
//       const { data: document, error: dbError } = await supabase
//         .from('documents')
//         .insert([{
//           cours_id: coursId,
//           file_name: file.name,
//           file_path: filePath,
//           file_type: file.type,
//           size: file.size
//         }])
//         .select()
//         .single()

//       if (dbError) throw dbError
//       setProgress(p => ({ ...p, upload: 100 }))

//       setStep('Traitement...')
//       setProgress(p => ({ ...p, processing: 30 }))

//       const result = await DocumentProcessingService.processDocument(
//         file, 
//         document.id, 
//         coursId
//       )

//       setProgress(p => ({ ...p, processing: 100 }))

//       if (!result.success) {
//         await supabase.from('documents').delete().eq('id', document.id)
//         await supabase.storage.from('documents').remove([filePath])
//         throw new Error(result.error || 'Échec du traitement')
//       }

//       // Mise à jour locale
//       setDocuments(prev => [document, ...prev])
      
//       // Notifier le parent
//       if (onDocumentUploaded) {
//         onDocumentUploaded(document)
//       }
      
//       setSuccess(`Document traité (${result.chunksCount} segments)`)
      
//       setTimeout(() => setSuccess(''), 3000)

//     } catch (error) {
//       setError(error.message || "Erreur lors de l'upload")
//     } finally {
//       setUploading(false)
//       setStep('')
//       setProgress({ upload: 0, processing: 0 })
//       e.target.value = ''
//     }
//   }

//   const handleDelete = async (documentId, filePath) => {
//     setDeletingId(documentId)
//     try {
//       await DocumentProcessingService.deleteDocumentChunks(documentId)
      
//       const { error: storageError } = await supabase.storage
//         .from('documents')
//         .remove([filePath])

//       if (storageError) throw storageError

//       const { error } = await supabase
//         .from('documents')
//         .delete()
//         .eq('id', documentId)

//       if (error) throw error

//       setDocuments(documents.filter(doc => doc.id !== documentId))
      
//       if (onDocumentDeleted) {
//         onDocumentDeleted(documentId)
//       }
//     } catch (error) {
//       setError(error.message || 'Erreur lors de la suppression')
//     } finally {
//       setDeletingId(null)
//     }
//   }

//   const activeProgress = progress.upload < 100 ? progress.upload : progress.processing

//   return (
//     <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
//       {/* Header */}
//       <div className="px-6 py-5 border-b border-gray-200 bg-white">
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-lg font-bold text-gray-900">
//               Documents
//               {documents.length > 0 && (
//                 <span className="ml-2 text-sm font-medium text-gray-500">
//                   ({documents.length})
//                 </span>
//               )}
//             </h2>
//             <p className="text-sm text-gray-600 mt-1">
//               Gérez les supports de cours et ressources
//             </p>
//           </div>
          
//           <div className="relative">
//             <input
//               type="file"
//               id="file-upload"
//               className="hidden"
//               onChange={handleFileUpload}
//               disabled={uploading}
//               accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar,.jpg,.jpeg,.png,.gif"
//             />
            
//             <label
//               htmlFor="file-upload"
//               className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cursor-pointer transition-all ${
//                 uploading 
//                   ? 'bg-gray-100 text-gray-500 border border-gray-300'
//                   : 'bg-gray-900 text-white hover:bg-gray-800 shadow-sm hover:shadow-md border border-gray-900'
//               }`}
//             >
//               <FiUpload size={16} />
//               {uploading ? 'Traitement...' : 'Ajouter un document'}
//             </label>
//           </div>
//         </div>

//         {/* Notifications */}
//         {error && (
//           <div className="mt-4 p-4 bg-red-50 border border-red-300">
//             <div className="flex items-start gap-3">
//               <FiAlertCircle className="text-red-600 mt-0.5 flex-shrink-0" size={18} />
//               <p className="text-sm text-red-800 flex-1">{error}</p>
//               <button 
//                 onClick={() => setError('')} 
//                 className="text-red-600 hover:text-red-800 transition-colors"
//               >
//                 <FiX size={18} />
//               </button>
//             </div>
//           </div>
//         )}

//         {success && (
//           <div className="mt-4 p-4 bg-emerald-50 border border-emerald-300">
//             <div className="flex items-center gap-3">
//               <FiCheckCircle className="text-emerald-600" size={18} />
//               <p className="text-sm text-emerald-800">{success}</p>
//             </div>
//           </div>
//         )}

//         {/* Progression */}
//         {uploading && (
//           <div className="mt-4 space-y-3">
//             <div className="flex items-center justify-between text-sm">
//               <span className="text-gray-700 font-medium">{step}</span>
//               <span className="font-bold text-gray-900">{activeProgress}%</span>
//             </div>
//             <div className="h-2 bg-gray-100 overflow-hidden border border-gray-200">
//               <div 
//                 className="h-full bg-gray-900 transition-all duration-300"
//                 style={{ width: `${activeProgress}%` }}
//               />
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Liste des documents */}
//       <div className="p-6">
//         {documents.length === 0 ? (
//           <div className="text-center py-16">
//             <div className="w-20 h-20 bg-gray-50 border border-gray-200 flex items-center justify-center mx-auto mb-4">
//               <FiFile className="text-gray-300" size={32} />
//             </div>
//             <h3 className="text-sm font-semibold text-gray-900 mb-2">Aucun document</h3>
//             <p className="text-sm text-gray-600">
//               Commencez par ajouter des supports de cours
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-1">
//             {documents.map((doc) => {
//               const { icon: Icon, color, bg, border } = getFileIcon(doc.file_type, doc.file_name)
//               const isDeleting = deletingId === doc.id
              
//               return (
//                 <div
//                   key={doc.id}
//                   className={`group flex items-center justify-between p-4 transition-all border-l-2 ${
//                     isDeleting 
//                       ? 'opacity-50 border-gray-300 bg-gray-50' 
//                       : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
//                   }`}
//                 >
//                   <div className="flex items-center gap-4 min-w-0 flex-1">
//                     <div className={`w-12 h-12 ${bg} border ${border} flex items-center justify-center flex-shrink-0`}>
//                       <Icon className={color} size={22} />
//                     </div>
//                     <div className="min-w-0 flex-1">
//                       <h4 className="text-sm font-semibold text-gray-900 truncate mb-1">
//                         {doc.file_name}
//                       </h4>
//                       <div className="flex items-center gap-3 text-xs">
//                         <span className="text-gray-600 font-medium">
//                           {formatFileSize(doc.size)}
//                         </span>
//                         <span className="text-gray-300">•</span>
//                         <span className="text-gray-600 flex items-center gap-1">
//                           <FiClock size={12} />
//                           {new Date(doc.created_at).toLocaleDateString('fr-FR', {
//                             day: 'numeric',
//                             month: 'short',
//                             hour: '2-digit',
//                             minute: '2-digit'
//                           })}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-center gap-2 ml-4">
//                     <button
//                       onClick={() => handleDelete(doc.id, doc.file_path)}
//                       disabled={isDeleting}
//                       className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all opacity-0 group-hover:opacity-100 disabled:opacity-50"
//                       title="Supprimer le document"
//                     >
//                       {isDeleting ? (
//                         <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
//                       ) : (
//                         <FiTrash2 size={18} />
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               )
//             })}
//           </div>
//         )}
//       </div>
      
//       {/* Footer avec stats */}
//       {documents.length > 0 && (
//         <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
//           <div className="flex items-center justify-between text-xs text-gray-600">
//             <span>
//               {documents.length} document{documents.length > 1 ? 's' : ''}
//             </span>
//             <span>
//               Taille totale : {formatFileSize(documents.reduce((acc, doc) => acc + doc.size, 0))}
//             </span>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }


'use client'

import { useState, useEffect, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import { DocumentUploadService } from '@/services/documentProcessingService'
import { 
  FiFile, 
  FiTrash2, 
  FiUpload,
  FiCheckCircle,
  FiAlertCircle,
  FiX,
  FiClock,
  FiLoader
} from 'react-icons/fi'
import { 
  BsFileEarmarkImage,
  BsFileEarmarkZip,
  BsFileEarmarkMusic,
  BsFileEarmarkPlay
} from 'react-icons/bs'
import { PiMicrosoftPowerpointLogoLight, PiMicrosoftExcelLogoFill, PiFilePdfLight, PiMicrosoftWordLogoFill, PiFileTxtLight } from "react-icons/pi"

// Mapping des types MIME vers des catégories
const FILE_CATEGORIES = {
  pdf: {
    patterns: ['application/pdf', '.pdf'],
    icon: PiFilePdfLight,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200'
  },
  word: {
    patterns: [
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      '.doc', '.docx'
    ],
    icon: PiMicrosoftWordLogoFill,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200'
  },
  excel: {
    patterns: [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      '.xls', '.xlsx'
    ],
    icon: PiMicrosoftExcelLogoFill,
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200'
  },
  powerpoint: {
    patterns: [
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      '.ppt', '.pptx'
    ],
    icon: PiMicrosoftPowerpointLogoLight,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200'
  },
  image: {
    patterns: ['image/', '.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'],
    icon: BsFileEarmarkImage,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200'
  },
  archive: {
    patterns: ['application/zip', 'application/x-rar-compressed', '.zip', '.rar'],
    icon: BsFileEarmarkZip,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200'
  },
  audio: {
    patterns: ['audio/', '.mp3', '.wav', '.ogg'],
    icon: BsFileEarmarkMusic,
    color: 'text-pink-600',
    bg: 'bg-pink-50',
    border: 'border-pink-200'
  },
  video: {
    patterns: ['video/', '.mp4', '.avi', '.mov'],
    icon: BsFileEarmarkPlay,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200'
  },
  text: {
    patterns: ['text/plain', '.txt'],
    icon: PiFileTxtLight,
    color: 'text-gray-600',
    bg: 'bg-gray-50',
    border: 'border-gray-200'
  }
}

export default function DocumentsManager({ 
  coursId, 
  documents: initialDocuments = [], 
  teacherId,
  onDocumentUploaded,
  onDocumentDeleted 
}) {
  const [documents, setDocuments] = useState(initialDocuments)
  const [uploading, setUploading] = useState(false)
  const [processingDocId, setProcessingDocId] = useState(null)
  const [documentStatuses, setDocumentStatuses] = useState({})
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  
  // Référence pour les intervalles de polling
  const pollingIntervals = useRef({})

  // Nettoyer les intervalles au démontage
  useEffect(() => {
    return () => {
      Object.values(pollingIntervals.current).forEach(clearInterval)
    }
  }, [])

  // Démarrer le polling pour un document en cours de traitement
  const startPollingStatus = (docId) => {
    if (pollingIntervals.current[docId]) {
      clearInterval(pollingIntervals.current[docId])
    }

    pollingIntervals.current[docId] = setInterval(async () => {
      try {
        const { data, error } = await supabase
          .from('documents')
          .select('status, progress, chunks_count, error_message')
          .eq('id', docId)
          .single()

        if (error) {
          console.error('Erreur polling:', error)
          return
        }

        setDocumentStatuses(prev => ({
          ...prev,
          [docId]: data
        }))

        // Si le traitement est terminé ou en erreur, arrêter le polling
        if (data.status === 'completed' || data.status === 'error') {
          clearInterval(pollingIntervals.current[docId])
          delete pollingIntervals.current[docId]
          setProcessingDocId(null)

          // Mettre à jour la liste des documents
          if (data.status === 'completed') {
            const { data: updatedDoc } = await supabase
              .from('documents')
              .select('*')
              .eq('id', docId)
              .single()
            
            if (updatedDoc) {
              setDocuments(prev => 
                prev.map(doc => doc.id === docId ? updatedDoc : doc)
              )
            }
            
            setSuccess(`Document traité (${data.chunks_count} segments)`)
            setTimeout(() => setSuccess(''), 3000)
          } else if (data.status === 'error') {
            setError(`Erreur de traitement: ${data.error_message || 'Erreur inconnue'}`)
          }
        }
      } catch (error) {
        console.error('Erreur polling status:', error)
      }
    }, 2000) // Vérifier toutes les 2 secondes
  }

  const getFileIcon = (fileType, fileName) => {
    // Essayer de trouver par type MIME d'abord
    for (const [_, category] of Object.entries(FILE_CATEGORIES)) {
      if (category.patterns.some(pattern => 
        fileType.toLowerCase().includes(pattern.toLowerCase())
      )) {
        return {
          icon: category.icon,
          color: category.color,
          bg: category.bg,
          border: category.border
        }
      }
    }

    // Si pas trouvé par type MIME, essayer par extension
    const extension = fileName.split('.').pop()?.toLowerCase()
    if (extension) {
      for (const [_, category] of Object.entries(FILE_CATEGORIES)) {
        if (category.patterns.some(pattern => 
          pattern.startsWith('.') && pattern.slice(1) === extension
        )) {
          return {
            icon: category.icon,
            color: category.color,
            bg: category.bg,
            border: category.border
          }
        }
      }
    }

    // Fallback
    return {
      icon: FiFile,
      color: 'text-gray-400',
      bg: 'bg-gray-50',
      border: 'border-gray-200'
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'text/plain',
      'image/',
      'application/zip',
      'application/x-rar-compressed'
    ]

    const isAllowed = allowedTypes.some(type => 
      type.endsWith('/') ? file.type.startsWith(type) : file.type === type
    )

    if (!isAllowed) {
      setError('Format non supporté')
      return
    }

    if (file.size > 50 * 1024 * 1024) {
      setError('Fichier trop volumineux (max 50MB)')
      return
    }

    setUploading(true)
    setError('')
    setSuccess('')

    try {
      // Utiliser le service d'upload rapide
      const result = await DocumentUploadService.uploadAndProcess(file, coursId)

      if (!result.success) {
        throw new Error(result.error || 'Erreur lors de l\'upload')
      }

      // Ajouter le document à la liste avec statut "pending"
      const newDoc = result.document
      setDocuments(prev => [newDoc, ...prev])
      
      // Initialiser le statut
      setDocumentStatuses(prev => ({
        ...prev,
        [newDoc.id]: {
          status: 'pending',
          progress: 0,
          chunks_count: 0
        }
      }))

      // Marquer comme en cours de traitement
      setProcessingDocId(newDoc.id)
      
      // Démarrer le polling pour suivre la progression
      startPollingStatus(newDoc.id)
      
      // Notifier le parent
      if (onDocumentUploaded) {
        onDocumentUploaded(newDoc)
      }
      
      setSuccess('Document uploadé. Traitement en cours...')
      setTimeout(() => setSuccess(''), 3000)

    } catch (error) {
      setError(error.message || "Erreur lors de l'upload")
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleDelete = async (documentId, filePath) => {
    setDeletingId(documentId)
    try {
      // Arrêter le polling si en cours
      if (pollingIntervals.current[documentId]) {
        clearInterval(pollingIntervals.current[documentId])
        delete pollingIntervals.current[documentId]
      }

      const { error: storageError } = await supabase.storage
        .from('documents')
        .remove([filePath])

      if (storageError) throw storageError

      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', documentId)

      if (error) throw error

      setDocuments(documents.filter(doc => doc.id !== documentId))
      setDocumentStatuses(prev => {
        const newStatuses = { ...prev }
        delete newStatuses[documentId]
        return newStatuses
      })
      
      if (onDocumentDeleted) {
        onDocumentDeleted(documentId)
      }
    } catch (error) {
      setError(error.message || 'Erreur lors de la suppression')
    } finally {
      setDeletingId(null)
    }
  }

  // Obtenir le statut d'affichage pour un document
  const getDocumentDisplayStatus = (doc) => {
    const status = documentStatuses[doc.id]
    
    if (!status) {
      // Si le document a un statut dans la base, l'utiliser
      if (doc.status) {
        return {
          status: doc.status,
          progress: doc.progress || 0,
          chunks: doc.chunks_count || 0
        }
      }
      return null
    }
    
    return {
      status: status.status,
      progress: status.progress || 0,
      chunks: status.chunks_count || 0
    }
  }

  return (
    <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Documents
              {documents.length > 0 && (
                <span className="ml-2 text-sm font-medium text-gray-500">
                  ({documents.length})
                </span>
              )}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Gérez les supports de cours et ressources
            </p>
          </div>
          
          <div className="relative">
            <input
              type="file"
              id="file-upload"
              className="hidden"
              onChange={handleFileUpload}
              disabled={uploading}
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar,.jpg,.jpeg,.png,.gif"
            />
            
            <label
              htmlFor="file-upload"
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cursor-pointer transition-all ${
                uploading 
                  ? 'bg-gray-100 text-gray-500 border border-gray-300'
                  : 'bg-gray-900 text-white hover:bg-gray-800 shadow-sm hover:shadow-md border border-gray-900'
              }`}
            >
              <FiUpload size={16} />
              {uploading ? 'Upload...' : 'Ajouter un document'}
            </label>
          </div>
        </div>

        {/* Notifications */}
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-300">
            <div className="flex items-start gap-3">
              <FiAlertCircle className="text-red-600 mt-0.5 flex-shrink-0" size={18} />
              <p className="text-sm text-red-800 flex-1">{error}</p>
              <button 
                onClick={() => setError('')} 
                className="text-red-600 hover:text-red-800 transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>
        )}

        {success && (
          <div className="mt-4 p-4 bg-emerald-50 border border-emerald-300">
            <div className="flex items-center gap-3">
              <FiCheckCircle className="text-emerald-600" size={18} />
              <p className="text-sm text-emerald-800">{success}</p>
            </div>
          </div>
        )}
      </div>

      {/* Liste des documents */}
      <div className="p-6">
        {documents.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-50 border border-gray-200 flex items-center justify-center mx-auto mb-4">
              <FiFile className="text-gray-300" size={32} />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Aucun document</h3>
            <p className="text-sm text-gray-600">
              Commencez par ajouter des supports de cours
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {documents.map((doc) => {
              const { icon: Icon, color, bg, border } = getFileIcon(doc.file_type, doc.file_name)
              const isDeleting = deletingId === doc.id
              const displayStatus = getDocumentDisplayStatus(doc)
              const isProcessing = displayStatus && 
                (displayStatus.status === 'pending' || displayStatus.status === 'processing')
              
              return (
                <div
                  key={doc.id}
                  className={`group flex flex-col transition-all border-l-2 ${
                    isDeleting 
                      ? 'opacity-50 border-gray-300 bg-gray-50' 
                      : isProcessing
                      ? 'border-blue-300 bg-blue-50/30'
                      : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <div className={`w-12 h-12 ${bg} border ${border} flex items-center justify-center flex-shrink-0`}>
                        {isProcessing ? (
                          <FiLoader className={`${color} animate-spin`} size={22} />
                        ) : (
                          <Icon className={color} size={22} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-gray-900 truncate mb-1">
                          {doc.file_name}
                        </h4>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="text-gray-600 font-medium">
                            {formatFileSize(doc.size)}
                          </span>
                          {displayStatus?.chunks > 0 && (
                            <>
                              <span className="text-gray-300">•</span>
                              <span className="text-gray-600">
                                {displayStatus.chunks} segments
                              </span>
                            </>
                          )}
                          <span className="text-gray-300">•</span>
                          <span className="text-gray-600 flex items-center gap-1">
                            <FiClock size={12} />
                            {new Date(doc.created_at).toLocaleDateString('fr-FR', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 ml-4">
                      {/* Badge de statut */}
                      {displayStatus && displayStatus.status !== 'completed' && (
                        <div className="flex items-center gap-2">
                          {displayStatus.status === 'pending' && (
                            <span className="text-xs px-2 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200">
                              En attente
                            </span>
                          )}
                          {displayStatus.status === 'processing' && (
                            <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200">
                              Traitement {displayStatus.progress}%
                            </span>
                          )}
                          {displayStatus.status === 'error' && (
                            <span className="text-xs px-2 py-1 bg-red-50 text-red-700 border border-red-200">
                              Erreur
                            </span>
                          )}
                        </div>
                      )}
                      
                      <button
                        onClick={() => handleDelete(doc.id, doc.file_path)}
                        disabled={isDeleting}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all opacity-0 group-hover:opacity-100 disabled:opacity-50"
                        title="Supprimer le document"
                      >
                        {isDeleting ? (
                          <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <FiTrash2 size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  {/* Barre de progression pour les documents en traitement */}
                  {isProcessing && (
                    <div className="px-4 pb-4 -mt-2">
                      <div className="h-1.5 bg-gray-100 overflow-hidden border border-gray-200">
                        <div 
                          className="h-full bg-blue-600 transition-all duration-300"
                          style={{ width: `${displayStatus.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
      
      {/* Footer avec stats */}
      {documents.length > 0 && (
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>
              {documents.length} document{documents.length > 1 ? 's' : ''}
              {processingDocId && (
                <span className="ml-2 text-blue-600">
                  • Traitement en cours
                </span>
              )}
            </span>
            <span>
              Taille totale : {formatFileSize(documents.reduce((acc, doc) => acc + doc.size, 0))}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}