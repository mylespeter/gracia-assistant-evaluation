// // app/teacher/cours/[id]/edit/EditCoursForm.jsx
// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation'
// import { supabase } from '@/lib/supabase'
// import Link from 'next/link'
// import { 
//   FiBook, 
//   FiArrowLeft, 
//   FiSave, 
//   FiX, 
//   FiChevronDown,
//   FiInfo,
//   FiCheck,
//   FiAlertCircle,
//   FiLayers,
//   FiUsers,
//   FiMapPin,
//   FiEdit3,
//   FiTrash2,
//   FiCalendar,
//   FiClock,
//   FiTag
// } from 'react-icons/fi'

// export default function EditCoursForm({ cours, coursId, teacherId, teacherData, faculties }) {
//   const [formData, setFormData] = useState({
//     titre: cours.titre || '',
//     description: cours.description || '',
//     promotion: cours.promotion || 'L1',
//     type_cours: cours.type_cours || 'theorique', 
//     faculty_id: cours.faculty_id || teacherData?.department?.faculty?.id || '',
//     department_id: cours.department_id || teacherData?.department?.id || '',
//     filiere_id: cours.filiere_id || teacherData?.filiere?.id || ''
//   })
  
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState(false)
//   const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  
//   // États pour les sélecteurs en cascade
//   const [selectedFaculty, setSelectedFaculty] = useState(null)
//   const [selectedDepartment, setSelectedDepartment] = useState(null)
//   const [availableDepartments, setAvailableDepartments] = useState([])
//   const [availableFilieres, setAvailableFilieres] = useState([])
  
//   const router = useRouter()

//   // Initialiser les sélecteurs en cascade
//   useEffect(() => {
//     if (formData.faculty_id) {
//       const faculty = faculties.find(f => f.id === formData.faculty_id)
//       setSelectedFaculty(faculty)
//       setAvailableDepartments(faculty?.departments || [])
//     }
//   }, [formData.faculty_id, faculties])

//   useEffect(() => {
//     if (formData.department_id && selectedFaculty) {
//       const department = selectedFaculty.departments?.find(d => d.id === formData.department_id)
//       setSelectedDepartment(department)
//       setAvailableFilieres(department?.filieres || [])
//     }
//   }, [formData.department_id, selectedFaculty])

//   const handleSubmit = async (e) => {
//     e.preventDefault()
    
//     setLoading(true)
//     setError('')
//     setSuccess(false)

//     try {
//       const { error } = await supabase
//         .from('cours')
//         .update({
//           titre: formData.titre,
//           description: formData.description,
//           promotion: formData.promotion,
//           type_cours: formData.type_cours, 
//           faculty_id: formData.faculty_id || null,
//           department_id: formData.department_id || null,
//           filiere_id: formData.filiere_id || null,
//           updated_at: new Date().toISOString()
//         })
//         .eq('id', coursId)
//         .eq('user_id', teacherId)

//       if (error) throw error

//       setSuccess(true)
      
//       setTimeout(() => {
//         router.push(`/teacher/cours/${coursId}/documents`)
//         router.refresh()
//       }, 1500)
      
//     } catch (error) {
//       setError(error.message || 'Erreur lors de la mise à jour du cours')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleDelete = async () => {
//     if (!showDeleteConfirm) {
//       setShowDeleteConfirm(true)
//       return
//     }

//     setLoading(true)
//     setError('')

//     try {
//       // 1. Récupérer tous les documents du cours
//       const { data: documents, error: docsError } = await supabase
//         .from('documents')
//         .select('id, file_path')
//         .eq('cours_id', coursId)

//       if (docsError) throw docsError

//       // 2. Supprimer les chunks de chaque document
//       if (documents && documents.length > 0) {
//         for (const doc of documents) {
//           await supabase
//             .from('document_chunks')
//             .delete()
//             .eq('doc_id', doc.id)
//         }

//         // 3. Supprimer les fichiers du storage
//         const filePaths = documents.map(doc => doc.file_path)
//         await supabase.storage
//           .from('documents')
//           .remove(filePaths)

//         // 4. Supprimer les documents de la base
//         await supabase
//           .from('documents')
//           .delete()
//           .eq('cours_id', coursId)
//       }

//       // 5. Supprimer le cours
//       const { error: coursError } = await supabase
//         .from('cours')
//         .delete()
//         .eq('id', coursId)
//         .eq('user_id', teacherId)

//       if (coursError) throw coursError

//       // 6. Rediriger vers la liste des cours
//       router.push('/teacher/cours')
//       router.refresh()
      
//     } catch (error) {
//       setError(error.message || 'Erreur lors de la suppression du cours')
//       setShowDeleteConfirm(false)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }))

//     // Réinitialiser les sélections en cascade
//     if (name === 'faculty_id') {
//       setFormData(prev => ({
//         ...prev,
//         department_id: '',
//         filiere_id: ''
//       }))
//     } else if (name === 'department_id') {
//       setFormData(prev => ({
//         ...prev,
//         filiere_id: ''
//       }))
//     }
//   }

//   const isFormValid = formData.titre.trim() !== ''
//   const hasChanges = JSON.stringify(formData) !== JSON.stringify({
//     titre: cours.titre || '',
//     description: cours.description || '',
//     promotion: cours.promotion || 'L1',
//     faculty_id: cours.faculty_id || teacherData?.department?.faculty?.id || '',
//     department_id: cours.department_id || teacherData?.department?.id || '',
//     filiere_id: cours.filiere_id || teacherData?.filiere?.id || ''
//   })

//   const getFacultyName = () => {
//     const faculty = faculties.find(f => f.id === formData.faculty_id)
//     return faculty?.name || 'Non spécifiée'
//   }

//   const getDepartmentName = () => {
//     if (!selectedFaculty || !formData.department_id) return 'Non spécifié'
//     const dept = selectedFaculty.departments?.find(d => d.id === formData.department_id)
//     return dept?.name || 'Non spécifié'
//   }

//   const getFiliereName = () => {
//     if (!selectedDepartment || !formData.filiere_id) return 'Non spécifiée'
//     const filiere = selectedDepartment.filieres?.find(f => f.id === formData.filiere_id)
//     return filiere?.name || 'Non spécifiée'
//   }

//   const promotionLabels = {
//     'L1': 'Licence 1 - Première année',
//     'L2': 'Licence 2 - Deuxième année',
//     'L3': 'Licence 3 - Troisième année',
//     'L4': 'Licence 4 - Quatrième année',
//     'M1': 'Master 1 - Première année',
//     'M2': 'Master 2 - Deuxième année'
//   }

//   const typeCoursLabels = {
//     'theorique': 'Cours Théorique',
//     'mathematique': 'Cours à Caractère Mathématique',
//     'pratique': 'Cours Pratique / Technique',
//     'methodologique': 'Cours Méthodologique',
//     'applique': 'Cours Appliqué / Professionnalisant'
//   }

//    const typeCoursDescriptions = {
//     'theorique': 'Cours axé sur les concepts fondamentaux et les théories',
//     'mathematique': 'Cours avec une forte composante mathématique et calculatoire',
//     'pratique': 'Cours orienté vers la pratique et les travaux techniques',
//     'methodologique': 'Cours centré sur les méthodes et approches de travail',
//     'applique': 'Cours professionnalisant avec applications concrètes'
//   }

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('fr-FR', {
//       day: 'numeric',
//       month: 'long',
//       year: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     })
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-5xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <Link
//             href={`/teacher/cours/${coursId}/documents`}
//             className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors mb-4 group"
//           >
//             <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
//             Retour aux documents
//           </Link>
          
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <div className="w-14 h-14 bg-gray-900 flex items-center justify-center shadow-md">
//                 <FiEdit3 className="text-white" size={28} />
//               </div>
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">
//                   Modifier le cours
//                 </h1>
//                 <p className="text-sm text-gray-600 mt-1">
//                   Modifiez les informations de votre cours
//                 </p>
//               </div>
//             </div>

//             {/* Bouton supprimer */}
//             <button
//               onClick={handleDelete}
//               disabled={loading}
//               className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all border ${
//                 showDeleteConfirm
//                   ? 'bg-red-600 text-white border-red-600 hover:bg-red-700'
//                   : 'text-red-600 border-red-300 hover:bg-red-50'
//               } disabled:opacity-50 disabled:cursor-not-allowed`}
//             >
//               <FiTrash2 size={16} />
//               {showDeleteConfirm ? 'Confirmer la suppression' : 'Supprimer le cours'}
//             </button>
//           </div>
//         </div>

//         {/* Info Box - Dates */}
//         <div className="mb-6 p-4 bg-blue-50 border border-blue-200">
//           <div className="flex items-start gap-3">
//             <FiInfo className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
//             <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex items-center gap-2">
//                 <FiCalendar size={14} className="text-blue-600" />
//                 <span className="text-xs text-blue-800">
//                   Créé le : <strong>{formatDate(cours.created_at)}</strong>
//                 </span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <FiClock size={14} className="text-blue-600" />
//                 <span className="text-xs text-blue-800">
//                   Dernière modification : <strong>{formatDate(cours.updated_at || cours.created_at)}</strong>
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Success Message */}
//         {success && (
//           <div className="mb-6 p-4 bg-green-50 border border-green-300">
//             <div className="flex items-center gap-3">
//               <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
//                 <FiCheck className="text-white" size={18} />
//               </div>
//               <div>
//                 <p className="text-sm font-medium text-green-900">
//                   Cours mis à jour avec succès !
//                 </p>
//                 <p className="text-xs text-green-700 mt-0.5">
//                   Redirection vers la page des documents...
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Error Message */}
//         {error && (
//           <div className="mb-6 p-4 bg-red-50 border border-red-300">
//             <div className="flex items-start gap-3">
//               <FiAlertCircle className="text-red-600 mt-0.5 flex-shrink-0" size={18} />
//               <p className="text-sm text-red-800">{error}</p>
//             </div>
//           </div>
//         )}

//         {/* Form */}
//         <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
//           <form onSubmit={handleSubmit}>
//             {/* Form Header */}
//             <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 bg-gray-900 text-white flex items-center justify-center text-sm font-semibold">
//                   <FiEdit3 size={16} />
//                 </div>
//                 <span className="text-sm font-semibold text-gray-900">
//                   Informations du cours
//                 </span>
//               </div>
//             </div>

//             {/* Form Body */}
//             <div className="p-6 space-y-6">
//               {/* Titre */}
//               <div className="space-y-2">
//                 <label className="block text-sm font-semibold text-gray-700">
//                   Titre du cours <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="titre"
//                   value={formData.titre}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
//                   placeholder="ex: Mathématiques Avancées - Analyse Complexe"
//                 />
//               </div>

//               <div className="space-y-2">
//   <label className="block text-sm font-semibold text-gray-700">
//     <span className="flex items-center gap-1">
//       <FiTag size={14} />
//       Type de cours <span className="text-red-500">*</span>
//     </span>
//   </label>
//   <div className="relative">
//     <select
//       name="type_cours"
//       value={formData.type_cours}
//       onChange={handleChange}
//       required
//       className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
//     >
//       {Object.entries(typeCoursLabels).map(([value, label]) => (
//         <option key={value} value={value}> 
//           {label}
//         </option>
//       ))}
//     </select>
//     <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
//   </div>
//   <p className="text-xs text-gray-500 flex items-start gap-1">
//     <FiInfo size={12} className="mt-0.5 flex-shrink-0" />
//     <span>{typeCoursDescriptions[formData.type_cours]}</span>
//   </p>
// </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 {/* Faculté */}
//                 <div className="space-y-2">
//                   <label className="block text-sm font-semibold text-gray-700">
//                     <span className="flex items-center gap-1">
//                       <FiLayers size={14} />
//                       Faculté
//                     </span>
//                   </label>
//                   <div className="relative">
//                     <select
//                       name="faculty_id"
//                       value={formData.faculty_id}
//                       onChange={handleChange}
//                       className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
//                     >
//                       <option value="">Sélectionner une faculté</option>
//                       {faculties.map(faculty => (
//                         <option key={faculty.id} value={faculty.id}>
//                           {faculty.name}
//                         </option>
//                       ))}
//                     </select>
//                     <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
//                   </div>
//                 </div>

//                 {/* Département */}
//                 <div className="space-y-2">
//                   <label className="block text-sm font-semibold text-gray-700">
//                     <span className="flex items-center gap-1">
//                       <FiUsers size={14} />
//                       Département
//                     </span>
//                   </label>
//                   <div className="relative">
//                     <select
//                       name="department_id"
//                       value={formData.department_id}
//                       onChange={handleChange}
//                       disabled={!formData.faculty_id}
//                       className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
//                     >
//                       <option value="">Sélectionner un département</option>
//                       {availableDepartments.map(dept => (
//                         <option key={dept.id} value={dept.id}>
//                           {dept.name}
//                         </option>
//                       ))}
//                     </select>
//                     <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
//                   </div>
//                 </div>

//                 {/* Filière */}
//                 <div className="space-y-2">
//                   <label className="block text-sm font-semibold text-gray-700">
//                     <span className="flex items-center gap-1">
//                       <FiMapPin size={14} />
//                       Filière
//                     </span>
//                   </label>
//                   <div className="relative">
//                     <select
//                       name="filiere_id"
//                       value={formData.filiere_id}
//                       onChange={handleChange}
//                       disabled={!formData.department_id}
//                       className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
//                     >
//                       <option value="">Sélectionner une filière</option>
//                       {availableFilieres.map(filiere => (
//                         <option key={filiere.id} value={filiere.id}>
//                           {filiere.name}
//                         </option>
//                       ))}
//                     </select>
//                     <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
//                   </div>
//                 </div>
//               </div>

//               {/* Promotion */}
//               <div className="space-y-2">
//                 <label className="block text-sm font-semibold text-gray-700">
//                   Niveau <span className="text-red-500">*</span>
//                 </label>
//                 <div className="relative">
//                   <select
//                     name="promotion"
//                     value={formData.promotion}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
//                   >
//                     {Object.entries(promotionLabels).map(([value, label]) => (
//                       <option key={value} value={value}>
//                         {label}
//                       </option>
//                     ))}
//                   </select>
//                   <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
//                 </div>
//               </div>

//               {/* Description */}
//               <div className="space-y-2">
//                 <label className="block text-sm font-semibold text-gray-700">
//                   Description du cours
//                 </label>
//                 <textarea
//                   name="description"
//                   value={formData.description}
//                   onChange={handleChange}
//                   rows={5}
//                   className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all resize-none bg-white"
//                   placeholder="Décrivez le contenu, les objectifs et les prérequis de votre cours..."
//                 />
//               </div>

//               {/* Preview */}
//               <div className="mt-6 p-5 bg-gray-50 border border-gray-200">
//                 <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-4 flex items-center gap-2">
//                   <FiInfo size={14} />
//                   Aperçu du cours
//                 </h4>
//                 <div className="flex items-start gap-4">
//                   <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0 shadow-md">
//                     <FiBook className="text-white" size={22} />
//                   </div>
//                   <div className="flex-1 min-w-0 space-y-3">
//                     <div>
//                       <h5 className="text-lg font-semibold text-gray-900">
//                         {formData.titre || 'Titre du cours'}
//                       </h5>
//                       <div className="flex flex-wrap items-center gap-2 mt-2">
//                         <span className="inline-flex items-center px-3 py-1 text-xs font-semibold bg-gray-900 text-white">
//                           {promotionLabels[formData.promotion] || formData.promotion}
//                         </span>
//                         {formData.faculty_id && (
//                           <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
//                             {getFacultyName()}
//                           </span>
//                         )}
//                         {formData.department_id && (
//                           <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
//                             {getDepartmentName()}
//                           </span>
//                         )}
//                         {formData.filiere_id && (
//                           <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
//                             {getFiliereName()}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                     {formData.description && (
//                       <div className="mt-3">
//                         <p className="text-sm text-gray-700 line-clamp-3 leading-relaxed">
//                           {formData.description}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
//               <Link
//                 href={`/teacher/cours/${coursId}/documents`}
//                 className="px-5 py-2.5 text-sm text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
//               >
//                 <FiX size={16} />
//                 Annuler
//               </Link>
              
//               <button
//                 type="submit"
//                 disabled={loading || !isFormValid || !hasChanges || success}
//                 className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
//               >
//                 <FiSave size={18} />
//                 {loading ? (
//                   <>
//                     <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
//                     Mise à jour...
//                   </>
//                 ) : success ? (
//                   <>
//                     <FiCheck size={18} />
//                     Cours mis à jour !
//                   </>
//                 ) : (
//                   'Enregistrer les modifications'
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>

//         {/* Delete Confirmation Modal */}
//         {showDeleteConfirm && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white border border-gray-300 shadow-xl max-w-md w-full">
//               <div className="p-6">
//                 <div className="flex items-start gap-4 mb-4">
//                   <div className="w-12 h-12 bg-red-100 flex items-center justify-center flex-shrink-0 border border-red-200">
//                     <FiAlertCircle className="text-red-600" size={24} />
//                   </div>
//                   <div>
//                     <h3 className="text-lg font-bold text-gray-900 mb-2">
//                       Confirmer la suppression
//                     </h3>
//                     <p className="text-sm text-gray-600 leading-relaxed">
//                       Êtes-vous sûr de vouloir supprimer ce cours ? Cette action est irréversible et supprimera :
//                     </p>
//                     <ul className="mt-3 space-y-1 text-sm text-gray-600">
//                       <li className="flex items-center gap-2">
//                         <span className="w-1 h-1 bg-red-400"></span>
//                         Tous les documents associés
//                       </li>
//                       <li className="flex items-center gap-2">
//                         <span className="w-1 h-1 bg-red-400"></span>
//                         Tous les chunks et embeddings
//                       </li>
//                       <li className="flex items-center gap-2">
//                         <span className="w-1 h-1 bg-red-400"></span>
//                         L'historique de l'AI Tutor
//                       </li>
//                     </ul>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center justify-end gap-3 mt-6">
//                   <button
//                     onClick={() => setShowDeleteConfirm(false)}
//                     className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
//                     disabled={loading}
//                   >
//                     Annuler
//                   </button>
//                   <button
//                     onClick={handleDelete}
//                     disabled={loading}
//                     className="px-5 py-2 bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//                   >
//                     {loading ? (
//                       <>
//                         <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
//                         Suppression...
//                       </>
//                     ) : (
//                       <>
//                         <FiTrash2 size={16} />
//                         Confirmer la suppression
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }
// app/teacher/cours/[id]/edit/EditCoursForm.jsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { 
  FiBook, 
  FiArrowLeft, 
  FiSave, 
  FiX, 
  FiChevronDown,
  FiInfo,
  FiCheck,
  FiAlertCircle,
  FiLayers,
  FiUsers,
  FiMapPin,
  FiEdit3,
  FiTrash2,
  FiCalendar,
  FiClock,
  FiTag
} from 'react-icons/fi'

export default function EditCoursForm({ cours, coursId, teacherId, teacherData, faculties }) {
  const [formData, setFormData] = useState({
    titre: cours.titre || '',
    description: cours.description || '',
    promotion: cours.promotion || 'L1',
    type_cours: cours.type_cours || 'theorique',
    faculty_id: cours.faculty_id || teacherData?.department?.faculty?.id || '',
    department_id: cours.department_id || teacherData?.department?.id || '',
    filiere_id: cours.filiere_id || teacherData?.filiere?.id || ''
  })
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  
  // États pour les sélecteurs en cascade
  const [selectedFaculty, setSelectedFaculty] = useState(null)
  const [selectedDepartment, setSelectedDepartment] = useState(null)
  const [availableDepartments, setAvailableDepartments] = useState([])
  const [availableFilieres, setAvailableFilieres] = useState([])
  
  const router = useRouter()

  // Définitions des labels
  const promotionLabels = {
    'L1': 'Licence 1 - Première année',
    'L2': 'Licence 2 - Deuxième année',
    'L3': 'Licence 3 - Troisième année',
    'L4': 'Licence 4 - Quatrième année',
    'M1': 'Master 1 - Première année',
    'M2': 'Master 2 - Deuxième année'
  }

  const typeCoursLabels = {
    'theorique': 'Cours Théorique',
    'mathematique': 'Cours à Caractère Mathématique',
    'pratique': 'Cours Pratique / Technique',
    'methodologique': 'Cours Méthodologique',
    'applique': 'Cours Appliqué / Professionnalisant'
  }

  const typeCoursDescriptions = {
    'theorique': 'Cours axé sur les concepts fondamentaux et les théories',
    'mathematique': 'Cours avec une forte composante mathématique et calculatoire',
    'pratique': 'Cours orienté vers la pratique et les travaux techniques',
    'methodologique': 'Cours centré sur les méthodes et approches de travail',
    'applique': 'Cours professionnalisant avec applications concrètes'
  }

  // Initialiser les sélecteurs en cascade
  useEffect(() => {
    if (formData.faculty_id) {
      const faculty = faculties.find(f => f.id === formData.faculty_id)
      setSelectedFaculty(faculty)
      setAvailableDepartments(faculty?.departments || [])
    }
  }, [formData.faculty_id, faculties])

  useEffect(() => {
    if (formData.department_id && selectedFaculty) {
      const department = selectedFaculty.departments?.find(d => d.id === formData.department_id)
      setSelectedDepartment(department)
      setAvailableFilieres(department?.filieres || [])
    }
  }, [formData.department_id, selectedFaculty])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const { error } = await supabase
        .from('cours')
        .update({
          titre: formData.titre,
          description: formData.description,
          promotion: formData.promotion,
          type_cours: formData.type_cours,
          faculty_id: formData.faculty_id || null,
          department_id: formData.department_id || null,
          filiere_id: formData.filiere_id || null,
          updated_at: new Date().toISOString()
        })
        .eq('id', coursId)
        .eq('user_id', teacherId)

      if (error) throw error

      setSuccess(true)
      
      setTimeout(() => {
        router.push(`/teacher/cours/${coursId}/documents`)
        router.refresh()
      }, 1500)
      
    } catch (error) {
      setError(error.message || 'Erreur lors de la mise à jour du cours')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true)
      return
    }

    setLoading(true)
    setError('')

    try {
      // 1. Récupérer tous les documents du cours
      const { data: documents, error: docsError } = await supabase
        .from('documents')
        .select('id, file_path')
        .eq('cours_id', coursId)

      if (docsError) throw docsError

      // 2. Supprimer les chunks de chaque document
      if (documents && documents.length > 0) {
        for (const doc of documents) {
          await supabase
            .from('document_chunks')
            .delete()
            .eq('doc_id', doc.id)
        }

        // 3. Supprimer les fichiers du storage
        const filePaths = documents.map(doc => doc.file_path)
        await supabase.storage
          .from('documents')
          .remove(filePaths)

        // 4. Supprimer les documents de la base
        await supabase
          .from('documents')
          .delete()
          .eq('cours_id', coursId)
      }

      // 5. Supprimer le cours
      const { error: coursError } = await supabase
        .from('cours')
        .delete()
        .eq('id', coursId)
        .eq('user_id', teacherId)

      if (coursError) throw coursError

      // 6. Rediriger vers la liste des cours
      router.push('/teacher/cours')
      router.refresh()
      
    } catch (error) {
      setError(error.message || 'Erreur lors de la suppression du cours')
      setShowDeleteConfirm(false)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Réinitialiser les sélections en cascade
    if (name === 'faculty_id') {
      setFormData(prev => ({
        ...prev,
        department_id: '',
        filiere_id: ''
      }))
    } else if (name === 'department_id') {
      setFormData(prev => ({
        ...prev,
        filiere_id: ''
      }))
    }
  }

  const isFormValid = formData.titre.trim() !== ''
  const hasChanges = JSON.stringify(formData) !== JSON.stringify({
    titre: cours.titre || '',
    description: cours.description || '',
    promotion: cours.promotion || 'L1',
    type_cours: cours.type_cours || 'theorique',
    faculty_id: cours.faculty_id || teacherData?.department?.faculty?.id || '',
    department_id: cours.department_id || teacherData?.department?.id || '',
    filiere_id: cours.filiere_id || teacherData?.filiere?.id || ''
  })

  const getFacultyName = () => {
    const faculty = faculties.find(f => f.id === formData.faculty_id)
    return faculty?.name || 'Non spécifiée'
  }

  const getDepartmentName = () => {
    if (!selectedFaculty || !formData.department_id) return 'Non spécifié'
    const dept = selectedFaculty.departments?.find(d => d.id === formData.department_id)
    return dept?.name || 'Non spécifié'
  }

  const getFiliereName = () => {
    if (!selectedDepartment || !formData.filiere_id) return 'Non spécifiée'
    const filiere = selectedDepartment.filieres?.find(f => f.id === formData.filiere_id)
    return filiere?.name || 'Non spécifiée'
  }

  const getTypeCoursColor = (type) => {
    const colors = {
      'theorique': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
      'mathematique': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
      'pratique': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
      'methodologique': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
      'applique': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' }
    }
    return colors[type] || colors['theorique']
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href={`/teacher/cours/${coursId}/documents`}
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors mb-4 group"
          >
            <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Retour aux documents
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gray-900 flex items-center justify-center shadow-md">
                <FiEdit3 className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Modifier le cours
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Modifiez les informations de votre cours
                </p>
              </div>
            </div>

            {/* Bouton supprimer */}
            <button
              onClick={handleDelete}
              disabled={loading}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all border ${
                showDeleteConfirm
                  ? 'bg-red-600 text-white border-red-600 hover:bg-red-700'
                  : 'text-red-600 border-red-300 hover:bg-red-50'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <FiTrash2 size={16} />
              {showDeleteConfirm ? 'Confirmer la suppression' : 'Supprimer le cours'}
            </button>
          </div>
        </div>

        {/* Info Box - Dates */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200">
          <div className="flex items-start gap-3">
            <FiInfo className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <FiCalendar size={14} className="text-blue-600" />
                <span className="text-xs text-blue-800">
                  Créé le : <strong>{formatDate(cours.created_at)}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FiClock size={14} className="text-blue-600" />
                <span className="text-xs text-blue-800">
                  Dernière modification : <strong>{formatDate(cours.updated_at || cours.created_at)}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-300">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
                <FiCheck className="text-white" size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-green-900">
                  Cours mis à jour avec succès !
                </p>
                <p className="text-xs text-green-700 mt-0.5">
                  Redirection vers la page des documents...
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-300">
            <div className="flex items-start gap-3">
              <FiAlertCircle className="text-red-600 mt-0.5 flex-shrink-0" size={18} />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Form */}
        <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
          <form onSubmit={handleSubmit}>
            {/* Form Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-900 text-white flex items-center justify-center text-sm font-semibold">
                  <FiEdit3 size={16} />
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  Informations du cours
                </span>
              </div>
            </div>

            {/* Form Body */}
            <div className="p-6 space-y-6">
              {/* Titre */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Titre du cours <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="titre"
                  value={formData.titre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all bg-white"
                  placeholder="ex: Mathématiques Avancées - Analyse Complexe"
                />
              </div>

              {/* Type de cours */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  <span className="flex items-center gap-1">
                    <FiTag size={14} />
                    Type de cours <span className="text-red-500">*</span>
                  </span>
                </label>
                <div className="relative">
                  <select
                    name="type_cours"
                    value={formData.type_cours}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
                  >
                    {Object.entries(typeCoursLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                </div>
                <p className="text-xs text-gray-500 flex items-start gap-1">
                  <FiInfo size={12} className="mt-0.5 flex-shrink-0" />
                  <span>{typeCoursDescriptions[formData.type_cours]}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Faculté */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <span className="flex items-center gap-1">
                      <FiLayers size={14} />
                      Faculté
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      name="faculty_id"
                      value={formData.faculty_id}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
                    >
                      <option value="">Sélectionner une faculté</option>
                      {faculties.map(faculty => (
                        <option key={faculty.id} value={faculty.id}>
                          {faculty.name}
                        </option>
                      ))}
                    </select>
                    <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </div>

                {/* Département */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <span className="flex items-center gap-1">
                      <FiUsers size={14} />
                      Département
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      name="department_id"
                      value={formData.department_id}
                      onChange={handleChange}
                      disabled={!formData.faculty_id}
                      className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
                    >
                      <option value="">Sélectionner un département</option>
                      {availableDepartments.map(dept => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name}
                        </option>
                      ))}
                    </select>
                    <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </div>

                {/* Filière */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <span className="flex items-center gap-1">
                      <FiMapPin size={14} />
                      Filière
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      name="filiere_id"
                      value={formData.filiere_id}
                      onChange={handleChange}
                      disabled={!formData.department_id}
                      className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
                    >
                      <option value="">Sélectionner une filière</option>
                      {availableFilieres.map(filiere => (
                        <option key={filiere.id} value={filiere.id}>
                          {filiere.name}
                        </option>
                      ))}
                    </select>
                    <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>

              {/* Promotion */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Niveau <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="promotion"
                    value={formData.promotion}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
                  >
                    {Object.entries(promotionLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Description du cours
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all resize-none bg-white"
                  placeholder="Décrivez le contenu, les objectifs et les prérequis de votre cours..."
                />
              </div>

              {/* Preview */}
              <div className="mt-6 p-5 bg-gray-50 border border-gray-200">
                <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <FiInfo size={14} />
                  Aperçu du cours
                </h4>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0 shadow-md">
                    <FiBook className="text-white" size={22} />
                  </div>
                  <div className="flex-1 min-w-0 space-y-3">
                    <div>
                      <h5 className="text-lg font-semibold text-gray-900">
                        {formData.titre || 'Titre du cours'}
                      </h5>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="inline-flex items-center px-3 py-1 text-xs font-semibold bg-gray-900 text-white">
                          {promotionLabels[formData.promotion] || formData.promotion}
                        </span>
                        <span className={`inline-flex items-center px-3 py-1 text-xs font-medium ${getTypeCoursColor(formData.type_cours).bg} ${getTypeCoursColor(formData.type_cours).text} border ${getTypeCoursColor(formData.type_cours).border}`}>
                          {typeCoursLabels[formData.type_cours]}
                        </span>
                        {formData.faculty_id && (
                          <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                            {getFacultyName()}
                          </span>
                        )}
                        {formData.department_id && (
                          <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                            {getDepartmentName()}
                          </span>
                        )}
                        {formData.filiere_id && (
                          <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                            {getFiliereName()}
                          </span>
                        )}
                      </div>
                    </div>
                    {formData.description && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-700 line-clamp-3 leading-relaxed">
                          {formData.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
              <Link
                href={`/teacher/cours/${coursId}/documents`}
                className="px-5 py-2.5 text-sm text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
              >
                <FiX size={16} />
                Annuler
              </Link>
              
              <button
                type="submit"
                disabled={loading || !isFormValid || !hasChanges || success}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                <FiSave size={18} />
                {loading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Mise à jour...
                  </>
                ) : success ? (
                  <>
                    <FiCheck size={18} />
                    Cours mis à jour !
                  </>
                ) : (
                  'Enregistrer les modifications'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white border border-gray-300 shadow-xl max-w-md w-full">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-100 flex items-center justify-center flex-shrink-0 border border-red-200">
                    <FiAlertCircle className="text-red-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      Confirmer la suppression
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Êtes-vous sûr de vouloir supprimer ce cours ? Cette action est irréversible et supprimera :
                    </p>
                    <ul className="mt-3 space-y-1 text-sm text-gray-600">
                      <li className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-red-400"></span>
                        Tous les documents associés
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-red-400"></span>
                        Tous les chunks et embeddings
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-red-400"></span>
                        L'historique de l'AI Tutor
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="flex items-center justify-end gap-3 mt-6">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    disabled={loading}
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={loading}
                    className="px-5 py-2 bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {loading ? (
                      <>
                        <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Suppression...
                      </>
                    ) : (
                      <>
                        <FiTrash2 size={16} />
                        Confirmer la suppression
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}