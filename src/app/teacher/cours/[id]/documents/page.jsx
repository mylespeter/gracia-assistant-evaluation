
// // // // app/teacher/cours/[id]/documents/page.jsx
// // // import { redirect } from 'next/navigation'
// // // import { getSession } from '@/lib/auth-actions'
// // // import { supabase } from '@/lib/supabase'
// // // import Link from 'next/link'
// // // import DocumentsManager from './DocumentsManager'
// // // import { 
// // //   FiArrowLeft, 
// // //   FiBook, 
// // //   FiCalendar, 
// // //   FiUsers, 
// // //   FiLayers, 
// // //   FiInfo, 
// // //   FiMapPin,
// // //   FiFile,
// // //   FiHardDrive,
// // //   FiClock,
// // //   FiEdit3,
// // //   FiMessageCircle,
// // //   FiTag
// // // } from 'react-icons/fi'

// // // export default async function DocumentsPage({ params }) {
// // //   const session = await getSession()
  
// // //   if (!session) {
// // //     redirect('/auth/login')
// // //   }

// // //   const { id: coursId } = await params

// // //   if (!coursId || typeof coursId !== 'string') {
// // //     console.error('ID de cours invalide ou manquant:', coursId)
// // //     redirect('/teacher/cours')
// // //   }

// // //   try {
// // //     // Récupérer le cours avec toutes les relations
// // //     const { data: cours, error } = await supabase
// // //       .from('cours')
// // //       .select(`
// // //         *,
// // //         users:user_id (
// // //           id,
// // //           full_name,
// // //           email
// // //         ),
// // //         faculty:faculty_id (
// // //           id,
// // //           name
// // //         ),
// // //         department:department_id (
// // //           id,
// // //           name
// // //         ),
// // //         filiere:filiere_id (
// // //           id,
// // //           name
// // //         )
// // //       `)
// // //       .eq('id', coursId)
// // //       .single()

// // //     if (error || !cours) {
// // //       console.error('Erreur récupération cours:', error?.message || 'Cours non trouvé')
// // //       redirect('/teacher/cours')
// // //     }

// // //     // Vérifier les permissions
// // //     if (session.role !== 'teacher' || cours.user_id !== session.id) {
// // //       console.error('Accès non autorisé')
// // //       redirect('/teacher/cours')
// // //     }

// // //     // Récupérer les documents
// // //     const { data: documents, error: documentsError } = await supabase
// // //       .from('documents')
// // //       .select('*')
// // //       .eq('cours_id', coursId)
// // //       .order('created_at', { ascending: false })

// // //     if (documentsError) {
// // //       console.error('Erreur récupération documents:', documentsError.message)
// // //     }

// // //     // Calculer les statistiques
// // //     const totalDocuments = documents?.length || 0
// // //     const totalSize = documents?.reduce((acc, doc) => acc + (doc.size || 0), 0) || 0
// // //     const formatFileSize = (bytes) => {
// // //       if (bytes === 0) return '0 Bytes'
// // //       const k = 1024
// // //       const sizes = ['Bytes', 'KB', 'MB', 'GB']
// // //       const i = Math.floor(Math.log(bytes) / Math.log(k))
// // //       return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
// // //     }

// // //     const formatDate = (dateString) => {
// // //       try {
// // //         return new Date(dateString).toLocaleDateString('fr-FR', {
// // //           day: 'numeric',
// // //           month: 'long',
// // //           year: 'numeric'
// // //         })
// // //       } catch {
// // //         return 'Date inconnue'
// // //       }
// // //     }

// // //     const promotionLabels = {
// // //       'L1': 'Licence 1',
// // //       'L2': 'Licence 2',
// // //       'L3': 'Licence 3',
// // //       'L4': 'Licence 4',
// // //       'M1': 'Master 1',
// // //       'M2': 'Master 2'
// // //     }

// // //     const typeCoursLabels = {
// // //       'theorique': 'Cours Théorique',
// // //       'mathematique': 'Cours à Caractère Mathématique',
// // //       'pratique': 'Cours Pratique / Technique',
// // //       'methodologique': 'Cours Méthodologique',
// // //       'applique': 'Cours Appliqué / Professionnalisant'
// // //     }

// // //     const getTypeCoursColor = (type) => {
// // //       const colors = {
// // //         'theorique': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
// // //         'mathematique': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
// // //         'pratique': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
// // //         'methodologique': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
// // //         'applique': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' }
// // //       }
// // //       return colors[type] || colors['theorique']
// // //     }

// // //     return (
// // //       <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
// // //         <div className="max-w-7xl mx-auto">
// // //           {/* Navigation */}
// // //           <div className="mb-6">
// // //             <Link
// // //               href="/teacher/cours"
// // //               className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors group"
// // //             >
// // //               <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
// // //               Retour aux cours
// // //             </Link>
// // //           </div>

// // //           {/* Course Header */}
// // //           <div className="bg-white border border-gray-200 shadow-sm overflow-hidden mb-8">
// // //             <div className="p-6">
// // //               <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
// // //                 <div className="flex-1">
// // //                   {/* Title and Badges */}
// // //                   <div className="flex flex-wrap items-center gap-4 mb-4">
// // //                     <div className="w-14 h-14 bg-gray-900 flex items-center justify-center shadow-md">
// // //                       <FiBook className="text-white" size={28} />
// // //                     </div>
// // //                     <div className="flex-1">
// // //                       <h1 className="text-2xl font-bold text-gray-900 mb-2">
// // //                         {cours.titre}
// // //                       </h1>
// // //                       <div className="flex flex-wrap items-center gap-2">
// // //                         <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold bg-gray-900 text-white">
// // //                           {promotionLabels[cours.promotion] || cours.promotion}
// // //                         </span>
// // //                         {cours.type_cours && (
// // //                           <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium ${getTypeCoursColor(cours.type_cours).bg} ${getTypeCoursColor(cours.type_cours).text} border ${getTypeCoursColor(cours.type_cours).border}`}>
// // //                             <FiTag size={12} />
// // //                             {typeCoursLabels[cours.type_cours]}
// // //                           </span>
// // //                         )}
// // //                         {cours.faculty && (
// // //                           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
// // //                             <FiLayers size={12} />
// // //                             {cours.faculty.name}
// // //                           </span>
// // //                         )}
// // //                         {cours.department && (
// // //                           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-green-50 text-green-700 border border-green-200">
// // //                             <FiUsers size={12} />
// // //                             {cours.department.name}
// // //                           </span>
// // //                         )}
// // //                         {cours.filiere && (
// // //                           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
// // //                             <FiMapPin size={12} />
// // //                             {cours.filiere.name}
// // //                           </span>
// // //                         )}
// // //                       </div>
// // //                     </div>
// // //                   </div>

// // //                   {/* Detailed Information Section */}
// // //                   <div className="mt-6 p-5 bg-gray-50 border border-gray-200">
// // //                     <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
// // //                       <FiInfo size={16} />
// // //                       Informations détaillées du cours
// // //                     </h3>
// // //                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// // //                       {/* Type de cours */}
// // //                       <div className="space-y-1">
// // //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// // //                           Type de cours
// // //                         </p>
// // //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// // //                           <FiTag size={14} className="text-gray-400" />
// // //                           {typeCoursLabels[cours.type_cours] || 'Non spécifié'}
// // //                         </p>
// // //                       </div>

// // //                       {/* Faculty Info */}
// // //                       <div className="space-y-1">
// // //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// // //                           Faculté
// // //                         </p>
// // //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// // //                           <FiLayers size={14} className="text-gray-400" />
// // //                           {cours.faculty?.name || 'Non spécifiée'}
// // //                         </p>
// // //                       </div>

// // //                       {/* Department Info */}
// // //                       <div className="space-y-1">
// // //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// // //                           Département
// // //                         </p>
// // //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// // //                           <FiUsers size={14} className="text-gray-400" />
// // //                           {cours.department?.name || 'Non spécifié'}
// // //                         </p>
// // //                       </div>

// // //                       {/* Filiere Info */}
// // //                       <div className="space-y-1">
// // //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// // //                           Filière
// // //                         </p>
// // //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// // //                           <FiMapPin size={14} className="text-gray-400" />
// // //                           {cours.filiere?.name || 'Non spécifiée'}
// // //                         </p>
// // //                       </div>

// // //                       {/* Promotion */}
// // //                       <div className="space-y-1">
// // //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// // //                           Niveau
// // //                         </p>
// // //                         <p className="text-sm text-gray-900 font-medium">
// // //                           {promotionLabels[cours.promotion] || cours.promotion}
// // //                         </p>
// // //                       </div>

// // //                       {/* Created At */}
// // //                       <div className="space-y-1">
// // //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// // //                           Créé le
// // //                         </p>
// // //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// // //                           <FiCalendar size={14} className="text-gray-400" />
// // //                           {formatDate(cours.created_at)}
// // //                         </p>
// // //                       </div>

// // //                       {/* Last Updated */}
// // //                       <div className="space-y-1">
// // //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// // //                           Dernière modification
// // //                         </p>
// // //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// // //                           <FiClock size={14} className="text-gray-400" />
// // //                           {formatDate(cours.updated_at || cours.created_at)}
// // //                         </p>
// // //                       </div>
// // //                     </div>
// // //                   </div>

// // //                   {/* Description */}
// // //                   {cours.description && (
// // //                     <div className="mt-4 p-4 bg-gray-50 border border-gray-200">
// // //                       <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
// // //                         Description du cours
// // //                       </h4>
// // //                       <p className="text-gray-700 text-sm leading-relaxed">
// // //                         {cours.description}
// // //                       </p>
// // //                     </div>
// // //                   )}
// // //                 </div>

// // //                 {/* Quick Stats and Actions */}
// // //                 <div className="flex flex-col gap-4">
// // //                   {/* Actions */}
// // //                   <div className="flex gap-2">
// // //                     <Link
// // //                       href={`/teacher/cours/${coursId}/edit`}
// // //                       className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors duration-150"
// // //                       title="Modifier le cours"
// // //                     >
// // //                       <FiEdit3 size={16} />
// // //                       Modifier
// // //                     </Link>
// // //                     <Link
// // //                       href={`/teacher/cours/${coursId}/chat`}
// // //                       className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-150"
// // //                       title="AI Tutor"
// // //                     >
// // //                       <FiMessageCircle size={16} />
// // //                       AI Tutor
// // //                     </Link>
// // //                   </div>

// // //                   {/* Stats */}
// // //                   <div className="grid grid-cols-2 gap-3">
// // //                     <div className="bg-gray-50 border border-gray-200 p-4">
// // //                       <div className="flex items-center gap-2 text-gray-600 mb-1">
// // //                         <FiFile size={14} />
// // //                         <span className="text-xs font-medium uppercase tracking-wider">Documents</span>
// // //                       </div>
// // //                       <p className="text-2xl font-bold text-gray-900">
// // //                         {totalDocuments}
// // //                       </p>
// // //                       <p className="text-xs text-gray-500 mt-1">
// // //                         fichier{totalDocuments !== 1 ? 's' : ''}
// // //                       </p>
// // //                     </div>
// // //                     <div className="bg-gray-50 border border-gray-200 p-4">
// // //                       <div className="flex items-center gap-2 text-gray-600 mb-1">
// // //                         <FiHardDrive size={14} />
// // //                         <span className="text-xs font-medium uppercase tracking-wider">Taille</span>
// // //                       </div>
// // //                       <p className="text-lg font-bold text-gray-900">
// // //                         {formatFileSize(totalSize)}
// // //                       </p>
// // //                       <p className="text-xs text-gray-500 mt-1">
// // //                         total
// // //                       </p>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Documents Manager */}
// // //           <DocumentsManager 
// // //             coursId={coursId} 
// // //             documents={documents || []} 
// // //             teacherId={session.id}
// // //           />
// // //         </div>
// // //       </div>
// // //     )
// // //   } catch (error) {
// // //     console.error('Erreur inattendue:', error)
// // //     redirect('/teacher/cours')
// // //   }
// // // }

// // // app/teacher/cours/[id]/documents/page.jsx
// // import { redirect } from 'next/navigation'
// // import { getSession } from '@/lib/auth-actions'
// // import { supabase } from '@/lib/supabase'
// // import Link from 'next/link'
// // import DocumentsManager from './DocumentsManager'
// // import { 
// //   FiArrowLeft, 
// //   FiBook, 
// //   FiCalendar, 
// //   FiUsers, 
// //   FiLayers, 
// //   FiInfo, 
// //   FiMapPin,
// //   FiFile,
// //   FiHardDrive,
// //   FiClock,
// //   FiEdit3,
// //   FiMessageCircle,
// //   FiTag
// // } from 'react-icons/fi'

// // export default async function DocumentsPage({ params }) {
// //   const session = await getSession()
  
// //   if (!session) {
// //     redirect('/auth/login')
// //   }

// //   // Attendre params correctement
// //   const resolvedParams = await params
// //   const coursId = resolvedParams.id

// //   if (!coursId || typeof coursId !== 'string') {
// //     console.error('ID de cours invalide ou manquant:', coursId)
// //     redirect('/teacher/cours')
// //   }

// //   try {
// //     // Récupérer le cours avec toutes les relations
// //     const { data: cours, error } = await supabase
// //       .from('cours')
// //       .select(`
// //         *,
// //         users:user_id (
// //           id,
// //           full_name,
// //           email
// //         ),
// //         faculty:faculty_id (
// //           id,
// //           name
// //         ),
// //         department:department_id (
// //           id,
// //           name
// //         ),
// //         filiere:filiere_id (
// //           id,
// //           name
// //         )
// //       `)
// //       .eq('id', coursId)
// //       .single()

// //     // Vérification explicite
// //     if (error) {
// //       console.error('Erreur récupération cours:', error.message)
// //       redirect('/teacher/cours')
// //     }

// //     if (!cours) {
// //       console.error('Cours non trouvé pour ID:', coursId)
// //       redirect('/teacher/cours')
// //     }

// //     // Vérifier les permissions
// //     if (session.role !== 'teacher' || cours.user_id !== session.id) {
// //       console.error('Accès non autorisé')
// //       redirect('/teacher/cours')
// //     }

// //     // Récupérer les documents
// //     const { data: documents, error: documentsError } = await supabase
// //       .from('documents')
// //       .select('*')
// //       .eq('cours_id', coursId)
// //       .order('created_at', { ascending: false })

// //     if (documentsError) {
// //       console.error('Erreur récupération documents:', documentsError.message)
// //     }

// //     // Calculer les statistiques
// //     const safeDocuments = documents || []
// //     const totalDocuments = safeDocuments.length
// //     const totalSize = safeDocuments.reduce((acc, doc) => acc + (doc.size || 0), 0)
    
// //     const formatFileSize = (bytes) => {
// //       if (bytes === 0) return '0 Bytes'
// //       const k = 1024
// //       const sizes = ['Bytes', 'KB', 'MB', 'GB']
// //       const i = Math.floor(Math.log(bytes) / Math.log(k))
// //       return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
// //     }

// //     const formatDate = (dateString) => {
// //       try {
// //         return new Date(dateString).toLocaleDateString('fr-FR', {
// //           day: 'numeric',
// //           month: 'long',
// //           year: 'numeric'
// //         })
// //       } catch {
// //         return 'Date inconnue'
// //       }
// //     }

// //     const promotionLabels = {
// //       'L1': 'Licence 1',
// //       'L2': 'Licence 2',
// //       'L3': 'Licence 3',
// //       'L4': 'Licence 4',
// //       'M1': 'Master 1',
// //       'M2': 'Master 2'
// //     }

// //     const typeCoursLabels = {
// //       'theorique': 'Cours Théorique',
// //       'mathematique': 'Cours à Caractère Mathématique',
// //       'pratique': 'Cours Pratique / Technique',
// //       'methodologique': 'Cours Méthodologique',
// //       'applique': 'Cours Appliqué / Professionnalisant'
// //     }

// //     const getTypeCoursColor = (type) => {
// //       const colors = {
// //         'theorique': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
// //         'mathematique': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
// //         'pratique': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
// //         'methodologique': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
// //         'applique': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' }
// //       }
// //       return colors[type] || colors['theorique']
// //     }

// //     // Si on arrive ici, cours est défini
// //     return (
// //       <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
// //         <div className="max-w-7xl mx-auto">
// //           {/* Navigation */}
// //           <div className="mb-6">
// //             <Link
// //               href="/teacher/cours"
// //               className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors group"
// //             >
// //               <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
// //               Retour aux cours
// //             </Link>
// //           </div>

// //           {/* Course Header */}
// //           <div className="bg-white border border-gray-200 shadow-sm overflow-hidden mb-8">
// //             <div className="p-6">
// //               <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
// //                 <div className="flex-1">
// //                   {/* Title and Badges */}
// //                   <div className="flex flex-wrap items-center gap-4 mb-4">
// //                     <div className="w-14 h-14 bg-gray-900 flex items-center justify-center shadow-md">
// //                       <FiBook className="text-white" size={28} />
// //                     </div>
// //                     <div className="flex-1">
// //                       <h1 className="text-2xl font-bold text-gray-900 mb-2">
// //                         {cours?.titre || 'Sans titre'}
// //                       </h1>
// //                       <div className="flex flex-wrap items-center gap-2">
// //                         <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold bg-gray-900 text-white">
// //                           {promotionLabels[cours?.promotion] || cours?.promotion || 'Niveau inconnu'}
// //                         </span>
// //                         {cours?.type_cours && (
// //                           <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium ${getTypeCoursColor(cours.type_cours).bg} ${getTypeCoursColor(cours.type_cours).text} border ${getTypeCoursColor(cours.type_cours).border}`}>
// //                             <FiTag size={12} />
// //                             {typeCoursLabels[cours.type_cours]}
// //                           </span>
// //                         )}
// //                         {cours?.faculty && (
// //                           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
// //                             <FiLayers size={12} />
// //                             {cours.faculty.name}
// //                           </span>
// //                         )}
// //                         {cours?.department && (
// //                           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-green-50 text-green-700 border border-green-200">
// //                             <FiUsers size={12} />
// //                             {cours.department.name}
// //                           </span>
// //                         )}
// //                         {cours?.filiere && (
// //                           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
// //                             <FiMapPin size={12} />
// //                             {cours.filiere.name}
// //                           </span>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>

// //                   {/* Detailed Information Section */}
// //                   <div className="mt-6 p-5 bg-gray-50 border border-gray-200">
// //                     <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
// //                       <FiInfo size={16} />
// //                       Informations détaillées du cours
// //                     </h3>
// //                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// //                       {/* Type de cours */}
// //                       <div className="space-y-1">
// //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                           Type de cours
// //                         </p>
// //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// //                           <FiTag size={14} className="text-gray-400" />
// //                           {cours?.type_cours ? typeCoursLabels[cours.type_cours] : 'Non spécifié'}
// //                         </p>
// //                       </div>

// //                       {/* Faculty Info */}
// //                       <div className="space-y-1">
// //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                           Faculté
// //                         </p>
// //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// //                           <FiLayers size={14} className="text-gray-400" />
// //                           {cours?.faculty?.name || 'Non spécifiée'}
// //                         </p>
// //                       </div>

// //                       {/* Department Info */}
// //                       <div className="space-y-1">
// //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                           Département
// //                         </p>
// //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// //                           <FiUsers size={14} className="text-gray-400" />
// //                           {cours?.department?.name || 'Non spécifié'}
// //                         </p>
// //                       </div>

// //                       {/* Filiere Info */}
// //                       <div className="space-y-1">
// //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                           Filière
// //                         </p>
// //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// //                           <FiMapPin size={14} className="text-gray-400" />
// //                           {cours?.filiere?.name || 'Non spécifiée'}
// //                         </p>
// //                       </div>

// //                       {/* Promotion */}
// //                       <div className="space-y-1">
// //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                           Niveau
// //                         </p>
// //                         <p className="text-sm text-gray-900 font-medium">
// //                           {cours?.promotion ? (promotionLabels[cours.promotion] || cours.promotion) : 'Non spécifié'}
// //                         </p>
// //                       </div>

// //                       {/* Created At */}
// //                       <div className="space-y-1">
// //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                           Créé le
// //                         </p>
// //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// //                           <FiCalendar size={14} className="text-gray-400" />
// //                           {cours?.created_at ? formatDate(cours.created_at) : 'Date inconnue'}
// //                         </p>
// //                       </div>

// //                       {/* Last Updated */}
// //                       <div className="space-y-1">
// //                         <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                           Dernière modification
// //                         </p>
// //                         <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
// //                           <FiClock size={14} className="text-gray-400" />
// //                           {cours?.updated_at ? formatDate(cours.updated_at) : (cours?.created_at ? formatDate(cours.created_at) : 'Date inconnue')}
// //                         </p>
// //                       </div>
// //                     </div>
// //                   </div>

// //                   {/* Description */}
// //                   {cours?.description && (
// //                     <div className="mt-4 p-4 bg-gray-50 border border-gray-200">
// //                       <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
// //                         Description du cours
// //                       </h4>
// //                       <p className="text-gray-700 text-sm leading-relaxed">
// //                         {cours.description}
// //                       </p>
// //                     </div>
// //                   )}
// //                 </div>

// //                 {/* Quick Stats and Actions */}
// //                 <div className="flex flex-col gap-4">
// //                   {/* Actions */}
// //                   <div className="flex gap-2">
// //                     <Link
// //                       href={`/teacher/cours/${coursId}/edit`}
// //                       className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors duration-150"
// //                       title="Modifier le cours"
// //                     >
// //                       <FiEdit3 size={16} />
// //                       Modifier
// //                     </Link>
// //                     <Link
// //                       href={`/teacher/cours/${coursId}/chat`}
// //                       className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-150"
// //                       title="AI Tutor"
// //                     >
// //                       <FiMessageCircle size={16} />
// //                       AI Tutor
// //                     </Link>
// //                   </div>

// //                   {/* Stats */}
// //                   <div className="grid grid-cols-2 gap-3">
// //                     <div className="bg-gray-50 border border-gray-200 p-4">
// //                       <div className="flex items-center gap-2 text-gray-600 mb-1">
// //                         <FiFile size={14} />
// //                         <span className="text-xs font-medium uppercase tracking-wider">Documents</span>
// //                       </div>
// //                       <p className="text-2xl font-bold text-gray-900">
// //                         {totalDocuments}
// //                       </p>
// //                       <p className="text-xs text-gray-500 mt-1">
// //                         fichier{totalDocuments !== 1 ? 's' : ''}
// //                       </p>
// //                     </div>
// //                     <div className="bg-gray-50 border border-gray-200 p-4">
// //                       <div className="flex items-center gap-2 text-gray-600 mb-1">
// //                         <FiHardDrive size={14} />
// //                         <span className="text-xs font-medium uppercase tracking-wider">Taille</span>
// //                       </div>
// //                       <p className="text-lg font-bold text-gray-900">
// //                         {formatFileSize(totalSize)}
// //                       </p>
// //                       <p className="text-xs text-gray-500 mt-1">
// //                         total
// //                       </p>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Documents Manager */}
// //           <DocumentsManager 
// //             coursId={coursId} 
// //             documents={safeDocuments} 
// //             teacherId={session.id}
// //           />
// //         </div>
// //       </div>
// //     )
// //   } catch (error) {
// //     console.error('Erreur inattendue:', error)
// //     redirect('/teacher/cours')
// //   }
// // }


// // app/teacher/cours/[id]/documents/page.jsx
// import { redirect } from 'next/navigation'
// import { getSession } from '@/lib/auth-actions'
// import { supabase } from '@/lib/supabase'
// import DocumentsPageClient from './DocumentsPageClient'

// export default async function DocumentsPage({ params }) {
//   const session = await getSession()
  
//   if (!session) {
//     redirect('/auth/login')
//   }

//   const resolvedParams = await params
//   const coursId = resolvedParams.id

//   if (!coursId || typeof coursId !== 'string') {
//     console.error('ID de cours invalide ou manquant:', coursId)
//     redirect('/teacher/cours')
//   }

//   try {
//     // Récupérer le cours avec toutes les relations
//     const { data: cours, error } = await supabase
//       .from('cours')
//       .select(`
//         *,
//         users:user_id (
//           id,
//           full_name,
//           email
//         ),
//         faculty:faculty_id (
//           id,
//           name
//         ),
//         department:department_id (
//           id,
//           name
//         ),
//         filiere:filiere_id (
//           id,
//           name
//         )
//       `)
//       .eq('id', coursId)
//       .single()

//     if (error) {
//       console.error('Erreur récupération cours:', error.message)
//       redirect('/teacher/cours')
//     }

//     if (!cours) {
//       console.error('Cours non trouvé pour ID:', coursId)
//       redirect('/teacher/cours')
//     }

//     if (session.role !== 'teacher' || cours.user_id !== session.id) {
//       console.error('Accès non autorisé')
//       redirect('/teacher/cours')
//     }

//     // Récupérer les documents
//     const { data: documents, error: documentsError } = await supabase
//       .from('documents')
//       .select('*')
//       .eq('cours_id', coursId)
//       .order('created_at', { ascending: false })

//     if (documentsError) {
//       console.error('Erreur récupération documents:', documentsError.message)
//     }

//     const safeDocuments = documents || []

//     return (
//       <DocumentsPageClient 
//         cours={cours} 
//         initialDocuments={safeDocuments} 
//         session={session}
//         coursId={coursId}
//       />
//     )
//   } catch (error) {
//     console.error('Erreur inattendue:', error)
//     redirect('/teacher/cours')
//   }
// }


// app/teacher/cours/[id]/documents/page.jsx
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import DocumentsPageClient from './DocumentsPageClient'

export default async function DocumentsPage({ params }) {
  const session = await getSession()
  
  if (!session) {
    redirect('/auth/login')
  }

  const resolvedParams = await params
  const coursId = resolvedParams.id

  if (!coursId || typeof coursId !== 'string') {
    console.error('ID de cours invalide ou manquant:', coursId)
    redirect('/teacher/cours')
  }

  try {
    // Récupérer le cours avec toutes les relations
    const { data: cours, error } = await supabase
      .from('cours')
      .select(`
        *,
        users:user_id (
          id,
          full_name,
          email
        ),
        faculty:faculty_id (
          id,
          name
        ),
        department:department_id (
          id,
          name
        ),
        filiere:filiere_id (
          id,
          name
        )
      `)
      .eq('id', coursId)
      .single()

    if (error) {
      console.error('Erreur récupération cours:', error.message)
      redirect('/teacher/cours')
    }

    if (!cours) {
      console.error('Cours non trouvé pour ID:', coursId)
      redirect('/teacher/cours')
    }

    if (session.role !== 'teacher' || cours.user_id !== session.id) {
      console.error('Accès non autorisé')
      redirect('/teacher/cours')
    }

    // Récupérer les documents
    const { data: documents, error: documentsError } = await supabase
      .from('documents')
      .select('*')
      .eq('cours_id', coursId)
      .order('created_at', { ascending: false })

    if (documentsError) {
      console.error('Erreur récupération documents:', documentsError.message)
    }

    const safeDocuments = documents || []

    // AJOUTER CECI : Récupérer la préférence de modèle si elle existe
    // Si la colonne n'existe pas encore, on met une valeur par défaut
    const modelPreference = cours.model_preference || 'deepseek/deepseek-chat'

    return (
      <DocumentsPageClient 
        cours={{
          ...cours,
          model_preference: modelPreference  // AJOUTER CECI
        }} 
        initialDocuments={safeDocuments} 
        session={session}
        coursId={coursId}
      />
    )
  } catch (error) {
    console.error('Erreur inattendue:', error)
    redirect('/teacher/cours')
  }
}