// 'use client'

// import { useState, useEffect } from 'react'
// import { supabase } from '@/lib/supabase'
// import { 
//     PlusIcon, 
//     TrashIcon, 
//     PencilIcon,
//     BuildingLibraryIcon,
//     AcademicCapIcon,
//     BookOpenIcon,
//     ChevronRightIcon
// } from '@heroicons/react/24/outline'

// export default function StructureManager() {
//     const [faculties, setFaculties] = useState([])
//     const [departments, setDepartments] = useState([])
//     const [filieres, setFilieres] = useState([])
//     const [loading, setLoading] = useState(true)
//     const [actionLoading, setActionLoading] = useState(false)
    
//     // États pour la navigation
//     const [selectedFaculty, setSelectedFaculty] = useState(null)
//     const [selectedDepartment, setSelectedDepartment] = useState(null)
    
//     // États pour les modals d'édition
//     const [showAddModal, setShowAddModal] = useState(false)
//     const [showEditModal, setShowEditModal] = useState(false)
//     const [modalType, setModalType] = useState('') // 'faculty', 'department', 'filiere'
//     const [editItem, setEditItem] = useState(null)
//     const [formData, setFormData] = useState({ name: '' })

//     useEffect(() => {
//         loadAllData()
//     }, [])

//     const loadAllData = async () => {
//         setLoading(true)
//         try {
//             // Charger les facultés
//             const { data: facultiesData } = await supabase
//                 .from('faculties')
//                 .select('*')
//                 .order('name')
            
//             if (facultiesData) {
//                 setFaculties(facultiesData)
//                 if (facultiesData.length > 0 && !selectedFaculty) {
//                     setSelectedFaculty(facultiesData[0])
//                 }
//             }

//             // Charger tous les départements
//             const { data: deptsData } = await supabase
//                 .from('departments')
//                 .select(`
//                     *,
//                     faculties(name)
//                 `)
//                 .order('name')
            
//             if (deptsData) setDepartments(deptsData)

//             // Charger toutes les filières
//             const { data: filieresData } = await supabase
//                 .from('filieres')
//                 .select(`
//                     *,
//                     departments(
//                         name,
//                         faculties(name)
//                     )
//                 `)
//                 .order('name')
            
//             if (filieresData) setFilieres(filieresData)
//         } catch (error) {
//             console.error('Erreur de chargement:', error)
//         } finally {
//             setLoading(false)
//         }
//     }

//     // Filtrer les départements par faculté sélectionnée
//     const filteredDepartments = selectedFaculty 
//         ? departments.filter(d => d.faculty_id === selectedFaculty.id)
//         : []

//     // Filtrer les filières par département sélectionné
//     const filteredFilieres = selectedDepartment
//         ? filieres.filter(f => f.department_id === selectedDepartment.id)
//         : []

//     const handleAdd = async () => {
//         if (!formData.name.trim() || actionLoading) return

//         setActionLoading(true)
//         try {
//             let table, data, newItem
            
//             if (modalType === 'faculty') {
//                 table = 'faculties'
//                 data = { name: formData.name }
//             } else if (modalType === 'department') {
//                 table = 'departments'
//                 data = { 
//                     name: formData.name, 
//                     faculty_id: selectedFaculty?.id 
//                 }
//             } else if (modalType === 'filiere') {
//                 table = 'filieres'
//                 data = { 
//                     name: formData.name, 
//                     department_id: selectedDepartment?.id 
//                 }
//             }

//             const { data: insertedData, error } = await supabase
//                 .from(table)
//                 .insert([data])
//                 .select()
//                 .single()

//             if (error) throw error

//             // Mise à jour locale du state
//             if (modalType === 'faculty') {
//                 setFaculties(prev => [...prev, insertedData].sort((a, b) => a.name.localeCompare(b.name)))
//                 if (!selectedFaculty) {
//                     setSelectedFaculty(insertedData)
//                 }
//             } else if (modalType === 'department') {
//                 setDepartments(prev => [...prev, { ...insertedData, faculties: { name: selectedFaculty?.name } }].sort((a, b) => a.name.localeCompare(b.name)))
//             } else if (modalType === 'filiere') {
//                 setFilieres(prev => [...prev, {
//                     ...insertedData,
//                     departments: { 
//                         name: selectedDepartment?.name,
//                         faculties: { name: selectedFaculty?.name }
//                     }
//                 }].sort((a, b) => a.name.localeCompare(b.name)))
//             }

//             closeModal()
//         } catch (error) {
//             console.error('Erreur création:', error)
//             alert('Erreur lors de la création')
//         } finally {
//             setActionLoading(false)
//         }
//     }

//     const handleEdit = async () => {
//         if (!formData.name.trim() || !editItem || actionLoading) return

//         setActionLoading(true)
//         try {
//             let table
            
//             if (modalType === 'faculty') table = 'faculties'
//             else if (modalType === 'department') table = 'departments'
//             else if (modalType === 'filiere') table = 'filieres'

//             const { error } = await supabase
//                 .from(table)
//                 .update({ name: formData.name })
//                 .eq('id', editItem.id)

//             if (error) throw error

//             // Mise à jour locale du state
//             if (modalType === 'faculty') {
//                 setFaculties(prev => prev.map(f => 
//                     f.id === editItem.id ? { ...f, name: formData.name } : f
//                 ).sort((a, b) => a.name.localeCompare(b.name)))
                
//                 if (selectedFaculty?.id === editItem.id) {
//                     setSelectedFaculty(prev => ({ ...prev, name: formData.name }))
//                 }
//             } else if (modalType === 'department') {
//                 setDepartments(prev => prev.map(d => 
//                     d.id === editItem.id ? { ...d, name: formData.name } : d
//                 ).sort((a, b) => a.name.localeCompare(b.name)))
                
//                 if (selectedDepartment?.id === editItem.id) {
//                     setSelectedDepartment(prev => ({ ...prev, name: formData.name }))
//                 }
//             } else if (modalType === 'filiere') {
//                 setFilieres(prev => prev.map(f => 
//                     f.id === editItem.id ? { ...f, name: formData.name } : f
//                 ).sort((a, b) => a.name.localeCompare(b.name)))
//             }

//             closeModal()
//         } catch (error) {
//             console.error('Erreur modification:', error)
//             alert('Erreur lors de la modification')
//         } finally {
//             setActionLoading(false)
//         }
//     }

//     const handleDelete = async (type, id, name) => {
//         if (!confirm(`Supprimer "${name}" ? Cette action est irréversible.`)) return

//         setActionLoading(true)
//         try {
//             let table
            
//             if (type === 'faculty') table = 'faculties'
//             else if (type === 'department') table = 'departments'
//             else if (type === 'filiere') table = 'filieres'

//             const { error } = await supabase.from(table).delete().eq('id', id)
//             if (error) throw error

//             // Mise à jour locale du state
//             if (type === 'faculty') {
//                 setFaculties(prev => prev.filter(f => f.id !== id))
//                 if (selectedFaculty?.id === id) {
//                     const remainingFaculties = faculties.filter(f => f.id !== id)
//                     setSelectedFaculty(remainingFaculties[0] || null)
//                     setSelectedDepartment(null)
//                 }
//                 // Supprimer les départements associés du state local
//                 setDepartments(prev => prev.filter(d => d.faculty_id !== id))
//                 // Supprimer les filières associées du state local
//                 const deptIds = departments.filter(d => d.faculty_id === id).map(d => d.id)
//                 setFilieres(prev => prev.filter(f => !deptIds.includes(f.department_id)))
//             } else if (type === 'department') {
//                 setDepartments(prev => prev.filter(d => d.id !== id))
//                 if (selectedDepartment?.id === id) {
//                     setSelectedDepartment(null)
//                 }
//                 // Supprimer les filières associées du state local
//                 setFilieres(prev => prev.filter(f => f.department_id !== id))
//             } else if (type === 'filiere') {
//                 setFilieres(prev => prev.filter(f => f.id !== id))
//             }
//         } catch (error) {
//             console.error('Erreur suppression:', error)
//             alert('Erreur lors de la suppression')
//         } finally {
//             setActionLoading(false)
//         }
//     }

//     const openAddModal = (type) => {
//         setModalType(type)
//         setEditItem(null)
//         setFormData({ name: '' })
//         setShowAddModal(true)
//     }

//     const openEditModal = (type, item) => {
//         setModalType(type)
//         setEditItem(item)
//         setFormData({ name: item.name })
//         setShowEditModal(true)
//     }

//     const closeModal = () => {
//         setShowAddModal(false)
//         setShowEditModal(false)
//         setModalType('')
//         setEditItem(null)
//         setFormData({ name: '' })
//     }

//     if (loading) {
//         return (
//             <div className="flex items-center justify-center h-64">
//                 <div className="text-center">
//                     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
//                     <p className="text-gray-500">Chargement...</p>
//                 </div>
//             </div>
//         )
//     }

//     return (
//         <div className="bg-white rounded-lg shadow">
//             {/* En-tête avec stats */}
//             <div className="border-b border-gray-200 p-6">
//                 <h2 className="text-xl font-semibold text-gray-900 mb-2">Structure Académique</h2>
//                 <div className="flex gap-6 text-sm">
//                     <div className="flex items-center gap-2">
//                         <BuildingLibraryIcon className="h-5 w-5 text-blue-600" />
//                         <span className="font-medium">{faculties.length}</span> Facultés
//                     </div>
//                     <div className="flex items-center gap-2">
//                         <AcademicCapIcon className="h-5 w-5 text-green-600" />
//                         <span className="font-medium">{departments.length}</span> Départements
//                     </div>
//                     <div className="flex items-center gap-2">
//                         <BookOpenIcon className="h-5 w-5 text-purple-600" />
//                         <span className="font-medium">{filieres.length}</span> Filières
//                     </div>
//                 </div>
//             </div>

//             {/* Interface à 3 colonnes */}
//             <div className="grid grid-cols-3 divide-x divide-gray-200 min-h-[500px]">
//                 {/* Colonne 1 : Facultés */}
//                 <div className="p-4">
//                     <div className="flex items-center justify-between mb-4">
//                         <h3 className="font-medium text-gray-900 flex items-center gap-2">
//                             <BuildingLibraryIcon className="h-5 w-5 text-blue-600" />
//                             Facultés
//                         </h3>
//                         <button
//                             onClick={() => openAddModal('faculty')}
//                             disabled={actionLoading}
//                             className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                             title="Ajouter une faculté"
//                         >
//                             <PlusIcon className="h-5 w-5" />
//                         </button>
//                     </div>

//                     <div className="space-y-1">
//                         {faculties.map(faculty => (
//                             <div
//                                 key={faculty.id}
//                                 className={`group flex items-center justify-between p-3  cursor-pointer transition-colors ${
//                                     selectedFaculty?.id === faculty.id 
//                                         ? 'bg-blue-50 border-l-4 border-blue-600' 
//                                         : 'hover:bg-gray-50'
//                                 }`}
//                                 onClick={() => {
//                                     setSelectedFaculty(faculty)
//                                     setSelectedDepartment(null)
//                                 }}
//                             >
//                                 <div className="flex items-center gap-3 flex-1 min-w-0">
//                                     <BuildingLibraryIcon className="h-5 w-5 text-blue-600 flex-shrink-0" />
//                                     <div className="flex-1 min-w-0">
//                                         <p className="font-medium text-gray-900 truncate">
//                                             {faculty.name}
//                                         </p>
//                                         <p className="text-xs text-gray-500">
//                                             {departments.filter(d => d.faculty_id === faculty.id).length} départements
//                                         </p>
//                                     </div>
//                                     <ChevronRightIcon className="h-4 w-4 text-gray-400 flex-shrink-0" />
//                                 </div>
                                
//                                 <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ml-2">
//                                     <button
//                                         onClick={(e) => {
//                                             e.stopPropagation()
//                                             openEditModal('faculty', faculty)
//                                         }}
//                                         disabled={actionLoading}
//                                         className="p-1 text-gray-500 hover:text-blue-600 disabled:opacity-50"
//                                     >
//                                         <PencilIcon className="h-4 w-4" />
//                                     </button>
//                                     <button
//                                         onClick={(e) => {
//                                             e.stopPropagation()
//                                             handleDelete('faculty', faculty.id, faculty.name)
//                                         }}
//                                         disabled={actionLoading}
//                                         className="p-1 text-gray-500 hover:text-red-600 disabled:opacity-50"
//                                     >
//                                         <TrashIcon className="h-4 w-4" />
//                                     </button>
//                                 </div>
//                             </div>
//                         ))}
                        
//                         {faculties.length === 0 && (
//                             <div className="text-center py-8">
//                                 <BuildingLibraryIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
//                                 <p className="text-gray-500 text-sm">Aucune faculté</p>
//                                 <button
//                                     onClick={() => openAddModal('faculty')}
//                                     disabled={actionLoading}
//                                     className="mt-3 text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50"
//                                 >
//                                     + Ajouter une faculté
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 </div>

//                 {/* Colonne 2 : Départements */}
//                 <div className="p-4">
//                     <div className="flex items-center justify-between mb-4">
//                         <h3 className="font-medium text-gray-900 flex items-center gap-2">
//                             <AcademicCapIcon className="h-5 w-5 text-green-600" />
//                             Départements
//                             {selectedFaculty && (
//                                 <span className="text-sm font-normal text-gray-500">
//                                     de {selectedFaculty.name}
//                                 </span>
//                             )}
//                         </h3>
//                         {selectedFaculty && (
//                             <button
//                                 onClick={() => openAddModal('department')}
//                                 disabled={actionLoading}
//                                 className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                                 title="Ajouter un département"
//                             >
//                                 <PlusIcon className="h-5 w-5" />
//                             </button>
//                         )}
//                     </div>

//                     {!selectedFaculty ? (
//                         <div className="text-center py-8">
//                             <AcademicCapIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
//                             <p className="text-gray-500 text-sm">Sélectionnez une faculté</p>
//                         </div>
//                     ) : (
//                         <div className="space-y-1">
//                             {filteredDepartments.map(dept => (
//                                 <div
//                                     key={dept.id}
//                                     className={`group flex items-center justify-between p-3  cursor-pointer transition-colors ${
//                                         selectedDepartment?.id === dept.id 
//                                             ? 'bg-green-50 border-l-4 border-green-600' 
//                                             : 'hover:bg-gray-50'
//                                     }`}
//                                     onClick={() => setSelectedDepartment(dept)}
//                                 >
//                                     <div className="flex items-center gap-3 flex-1 min-w-0">
//                                         <AcademicCapIcon className="h-5 w-5 text-green-600 flex-shrink-0" />
//                                         <div className="flex-1 min-w-0">
//                                             <p className="font-medium text-gray-900 truncate">
//                                                 {dept.name}
//                                             </p>
//                                             <p className="text-xs text-gray-500">
//                                                 {filieres.filter(f => f.department_id === dept.id).length} filières
//                                             </p>
//                                         </div>
//                                         <ChevronRightIcon className="h-4 w-4 text-gray-400 flex-shrink-0" />
//                                     </div>
                                    
//                                     <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ml-2">
//                                         <button
//                                             onClick={(e) => {
//                                                 e.stopPropagation()
//                                                 openEditModal('department', dept)
//                                             }}
//                                             disabled={actionLoading}
//                                             className="p-1 text-gray-500 hover:text-green-600 disabled:opacity-50"
//                                         >
//                                             <PencilIcon className="h-4 w-4" />
//                                         </button>
//                                         <button
//                                             onClick={(e) => {
//                                                 e.stopPropagation()
//                                                 handleDelete('department', dept.id, dept.name)
//                                             }}
//                                             disabled={actionLoading}
//                                             className="p-1 text-gray-500 hover:text-red-600 disabled:opacity-50"
//                                         >
//                                             <TrashIcon className="h-4 w-4" />
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
                            
//                             {filteredDepartments.length === 0 && (
//                                 <div className="text-center py-8">
//                                     <AcademicCapIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
//                                     <p className="text-gray-500 text-sm">Aucun département</p>
//                                     <button
//                                         onClick={() => openAddModal('department')}
//                                         disabled={actionLoading}
//                                         className="mt-3 text-sm text-green-600 hover:text-green-700 disabled:opacity-50"
//                                     >
//                                         + Ajouter un département
//                                     </button>
//                                 </div>
//                             )}
//                         </div>
//                     )}
//                 </div>

//                 {/* Colonne 3 : Filières */}
//                 <div className="p-4">
//                     <div className="flex items-center justify-between mb-4">
//                         <h3 className="font-medium text-gray-900 flex items-center gap-2">
//                             <BookOpenIcon className="h-5 w-5 text-purple-600" />
//                             Filières
//                             {selectedDepartment && (
//                                 <span className="text-sm font-normal text-gray-500">
//                                     de {selectedDepartment.name}
//                                 </span>
//                             )}
//                         </h3>
//                         {selectedDepartment && (
//                             <button
//                                 onClick={() => openAddModal('filiere')}
//                                 disabled={actionLoading}
//                                 className="p-1.5 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                                 title="Ajouter une filière"
//                             >
//                                 <PlusIcon className="h-5 w-5" />
//                             </button>
//                         )}
//                     </div>

//                     {!selectedDepartment ? (
//                         <div className="text-center py-8">
//                             <BookOpenIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
//                             <p className="text-gray-500 text-sm">
//                                 {selectedFaculty 
//                                     ? "Sélectionnez un département" 
//                                     : "Sélectionnez une faculté puis un département"}
//                             </p>
//                         </div>
//                     ) : (
//                         <div className="space-y-1">
//                             {filteredFilieres.map(filiere => (
//                                 <div
//                                     key={filiere.id}
//                                     className="group flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
//                                 >
//                                     <div className="flex items-center gap-3 flex-1 min-w-0">
//                                         <BookOpenIcon className="h-5 w-5 text-purple-600 flex-shrink-0" />
//                                         <div className="flex-1 min-w-0">
//                                             <p className="font-medium text-gray-900 truncate">
//                                                 {filiere.name}
//                                             </p>
//                                         </div>
//                                     </div>
                                    
//                                     <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ml-2">
//                                         <button
//                                             onClick={() => openEditModal('filiere', filiere)}
//                                             disabled={actionLoading}
//                                             className="p-1 text-gray-500 hover:text-purple-600 disabled:opacity-50"
//                                         >
//                                             <PencilIcon className="h-4 w-4" />
//                                         </button>
//                                         <button
//                                             onClick={() => handleDelete('filiere', filiere.id, filiere.name)}
//                                             disabled={actionLoading}
//                                             className="p-1 text-gray-500 hover:text-red-600 disabled:opacity-50"
//                                         >
//                                             <TrashIcon className="h-4 w-4" />
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
                            
//                             {filteredFilieres.length === 0 && (
//                                 <div className="text-center py-8">
//                                     <BookOpenIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
//                                     <p className="text-gray-500 text-sm">Aucune filière</p>
//                                     <button
//                                         onClick={() => openAddModal('filiere')}
//                                         disabled={actionLoading}
//                                         className="mt-3 text-sm text-purple-600 hover:text-purple-700 disabled:opacity-50"
//                                     >
//                                         + Ajouter une filière
//                                     </button>
//                                 </div>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </div>

//             {/* Modal d'ajout */}
//             {showAddModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white rounded-lg p-6 w-96">
//                         <h3 className="text-lg font-medium mb-4">
//                             {modalType === 'faculty' && 'Nouvelle Faculté'}
//                             {modalType === 'department' && 'Nouveau Département'}
//                             {modalType === 'filiere' && 'Nouvelle Filière'}
//                         </h3>
                        
//                         <input
//                             type="text"
//                             value={formData.name}
//                             onChange={(e) => setFormData({ name: e.target.value })}
//                             placeholder={
//                                 modalType === 'faculty' ? 'Ex: Faculté des Sciences' :
//                                 modalType === 'department' ? 'Ex: Département Informatique' :
//                                 'Ex: Génie Logiciel'
//                             }
//                             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
//                             autoFocus
//                             onKeyPress={(e) => e.key === 'Enter' && !actionLoading && handleAdd()}
//                             disabled={actionLoading}
//                         />
                        
//                         {modalType === 'department' && selectedFaculty && (
//                             <p className="text-sm text-gray-600 mb-4">
//                                 Dans la faculté : <span className="font-medium">{selectedFaculty.name}</span>
//                             </p>
//                         )}
                        
//                         {modalType === 'filiere' && selectedDepartment && (
//                             <p className="text-sm text-gray-600 mb-4">
//                                 Dans le département : <span className="font-medium">{selectedDepartment.name}</span>
//                             </p>
//                         )}
                        
//                         <div className="flex justify-end gap-2">
//                             <button
//                                 onClick={closeModal}
//                                 disabled={actionLoading}
//                                 className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
//                             >
//                                 Annuler
//                             </button>
//                             <button
//                                 onClick={handleAdd}
//                                 disabled={actionLoading}
//                                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//                             >
//                                 {actionLoading && (
//                                     <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
//                                 )}
//                                 {actionLoading ? 'Création...' : 'Créer'}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* Modal d'édition */}
//             {showEditModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white rounded-lg p-6 w-96">
//                         <h3 className="text-lg font-medium mb-4">
//                             Modifier {
//                                 modalType === 'faculty' ? 'la Faculté' :
//                                 modalType === 'department' ? 'le Département' :
//                                 'la Filière'
//                             }
//                         </h3>
                        
//                         <input
//                             type="text"
//                             value={formData.name}
//                             onChange={(e) => setFormData({ name: e.target.value })}
//                             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
//                             autoFocus
//                             onKeyPress={(e) => e.key === 'Enter' && !actionLoading && handleEdit()}
//                             disabled={actionLoading}
//                         />
                        
//                         <div className="flex justify-end gap-2">
//                             <button
//                                 onClick={closeModal}
//                                 disabled={actionLoading}
//                                 className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
//                             >
//                                 Annuler
//                             </button>
//                             <button
//                                 onClick={handleEdit}
//                                 disabled={actionLoading}
//                                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//                             >
//                                 {actionLoading && (
//                                     <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
//                                 )}
//                                 {actionLoading ? 'Enregistrement...' : 'Enregistrer'}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     )
// }

'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { 
    Plus, 
    Trash2, 
    Pencil,
    Building2,
    GraduationCap,
    BookOpen,
    ChevronRight,
    X,
    Loader2,
    AlertCircle
} from 'lucide-react'

// Skeleton pour le chargement
function StructureSkeleton() {
    return (
        <div className="bg-white border border-gray-200">
            {/* En-tête skeleton */}
            <div className="border-b border-gray-200 p-6 animate-pulse">
                <div className="h-6 w-48 bg-gray-200 rounded mb-3" />
                <div className="flex gap-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-2">
                            <div className="h-5 w-5 bg-gray-200 rounded" />
                            <div className="h-4 w-20 bg-gray-200 rounded" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Colonnes skeleton */}
            <div className="grid grid-cols-3 divide-x divide-gray-200 min-h-[500px]">
                {[1, 2, 3].map((col) => (
                    <div key={col} className="p-4 animate-pulse">
                        <div className="flex items-center justify-between mb-4">
                            <div className="h-5 w-28 bg-gray-200 rounded" />
                            <div className="h-8 w-8 bg-gray-200 rounded-lg" />
                        </div>
                        <div className="space-y-3">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="flex items-center gap-3 p-3">
                                    <div className="h-5 w-5 bg-gray-200 rounded flex-shrink-0" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 w-32 bg-gray-200 rounded" />
                                        <div className="h-3 w-20 bg-gray-200 rounded" />
                                    </div>
                                    <div className="h-4 w-4 bg-gray-200 rounded" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function StructureManager() {
    const [faculties, setFaculties] = useState([])
    const [departments, setDepartments] = useState([])
    const [filieres, setFilieres] = useState([])
    const [loading, setLoading] = useState(true)
    const [actionLoading, setActionLoading] = useState(false)
    
    // États pour la navigation
    const [selectedFaculty, setSelectedFaculty] = useState(null)
    const [selectedDepartment, setSelectedDepartment] = useState(null)
    
    // États pour les modals d'édition
    const [showAddModal, setShowAddModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [modalType, setModalType] = useState('') // 'faculty', 'department', 'filiere'
    const [editItem, setEditItem] = useState(null)
    const [formData, setFormData] = useState({ name: '' })

    useEffect(() => {
        loadAllData()
    }, [])

    const loadAllData = async () => {
        setLoading(true)
        try {
            // Charger les facultés
            const { data: facultiesData } = await supabase
                .from('faculties')
                .select('*')
                .order('name')
            
            if (facultiesData) {
                setFaculties(facultiesData)
                if (facultiesData.length > 0 && !selectedFaculty) {
                    setSelectedFaculty(facultiesData[0])
                }
            }

            // Charger tous les départements
            const { data: deptsData } = await supabase
                .from('departments')
                .select(`
                    *,
                    faculties(name)
                `)
                .order('name')
            
            if (deptsData) setDepartments(deptsData)

            // Charger toutes les filières
            const { data: filieresData } = await supabase
                .from('filieres')
                .select(`
                    *,
                    departments(
                        name,
                        faculties(name)
                    )
                `)
                .order('name')
            
            if (filieresData) setFilieres(filieresData)
        } catch (error) {
            console.error('Erreur de chargement:', error)
        } finally {
            setLoading(false)
        }
    }

    // Filtrer les départements par faculté sélectionnée
    const filteredDepartments = selectedFaculty 
        ? departments.filter(d => d.faculty_id === selectedFaculty.id)
        : []

    // Filtrer les filières par département sélectionné
    const filteredFilieres = selectedDepartment
        ? filieres.filter(f => f.department_id === selectedDepartment.id)
        : []

    const handleAdd = async () => {
        if (!formData.name.trim() || actionLoading) return

        setActionLoading(true)
        try {
            let table, data
            
            if (modalType === 'faculty') {
                table = 'faculties'
                data = { name: formData.name }
            } else if (modalType === 'department') {
                table = 'departments'
                data = { 
                    name: formData.name, 
                    faculty_id: selectedFaculty?.id 
                }
            } else if (modalType === 'filiere') {
                table = 'filieres'
                data = { 
                    name: formData.name, 
                    department_id: selectedDepartment?.id 
                }
            }

            const { data: insertedData, error } = await supabase
                .from(table)
                .insert([data])
                .select()
                .single()

            if (error) throw error

            // Mise à jour locale du state
            if (modalType === 'faculty') {
                setFaculties(prev => [...prev, insertedData].sort((a, b) => a.name.localeCompare(b.name)))
                if (!selectedFaculty) {
                    setSelectedFaculty(insertedData)
                }
            } else if (modalType === 'department') {
                setDepartments(prev => [...prev, { ...insertedData, faculties: { name: selectedFaculty?.name } }].sort((a, b) => a.name.localeCompare(b.name)))
            } else if (modalType === 'filiere') {
                setFilieres(prev => [...prev, {
                    ...insertedData,
                    departments: { 
                        name: selectedDepartment?.name,
                        faculties: { name: selectedFaculty?.name }
                    }
                }].sort((a, b) => a.name.localeCompare(b.name)))
            }

            closeModal()
        } catch (error) {
            console.error('Erreur création:', error)
            alert('Erreur lors de la création')
        } finally {
            setActionLoading(false)
        }
    }

    const handleEdit = async () => {
        if (!formData.name.trim() || !editItem || actionLoading) return

        setActionLoading(true)
        try {
            let table
            
            if (modalType === 'faculty') table = 'faculties'
            else if (modalType === 'department') table = 'departments'
            else if (modalType === 'filiere') table = 'filieres'

            const { error } = await supabase
                .from(table)
                .update({ name: formData.name })
                .eq('id', editItem.id)

            if (error) throw error

            // Mise à jour locale du state
            if (modalType === 'faculty') {
                setFaculties(prev => prev.map(f => 
                    f.id === editItem.id ? { ...f, name: formData.name } : f
                ).sort((a, b) => a.name.localeCompare(b.name)))
                
                if (selectedFaculty?.id === editItem.id) {
                    setSelectedFaculty(prev => ({ ...prev, name: formData.name }))
                }
            } else if (modalType === 'department') {
                setDepartments(prev => prev.map(d => 
                    d.id === editItem.id ? { ...d, name: formData.name } : d
                ).sort((a, b) => a.name.localeCompare(b.name)))
                
                if (selectedDepartment?.id === editItem.id) {
                    setSelectedDepartment(prev => ({ ...prev, name: formData.name }))
                }
            } else if (modalType === 'filiere') {
                setFilieres(prev => prev.map(f => 
                    f.id === editItem.id ? { ...f, name: formData.name } : f
                ).sort((a, b) => a.name.localeCompare(b.name)))
            }

            closeModal()
        } catch (error) {
            console.error('Erreur modification:', error)
            alert('Erreur lors de la modification')
        } finally {
            setActionLoading(false)
        }
    }

    const handleDelete = async (type, id, name) => {
        if (!confirm(`Supprimer "${name}" ? Cette action est irréversible.`)) return

        setActionLoading(true)
        try {
            let table
            
            if (type === 'faculty') table = 'faculties'
            else if (type === 'department') table = 'departments'
            else if (type === 'filiere') table = 'filieres'

            const { error } = await supabase.from(table).delete().eq('id', id)
            if (error) throw error

            // Mise à jour locale du state
            if (type === 'faculty') {
                setFaculties(prev => prev.filter(f => f.id !== id))
                if (selectedFaculty?.id === id) {
                    const remainingFaculties = faculties.filter(f => f.id !== id)
                    setSelectedFaculty(remainingFaculties[0] || null)
                    setSelectedDepartment(null)
                }
                setDepartments(prev => prev.filter(d => d.faculty_id !== id))
                const deptIds = departments.filter(d => d.faculty_id === id).map(d => d.id)
                setFilieres(prev => prev.filter(f => !deptIds.includes(f.department_id)))
            } else if (type === 'department') {
                setDepartments(prev => prev.filter(d => d.id !== id))
                if (selectedDepartment?.id === id) {
                    setSelectedDepartment(null)
                }
                setFilieres(prev => prev.filter(f => f.department_id !== id))
            } else if (type === 'filiere') {
                setFilieres(prev => prev.filter(f => f.id !== id))
            }
        } catch (error) {
            console.error('Erreur suppression:', error)
            alert('Erreur lors de la suppression')
        } finally {
            setActionLoading(false)
        }
    }

    const openAddModal = (type) => {
        setModalType(type)
        setEditItem(null)
        setFormData({ name: '' })
        setShowAddModal(true)
    }

    const openEditModal = (type, item) => {
        setModalType(type)
        setEditItem(item)
        setFormData({ name: item.name })
        setShowEditModal(true)
    }

    const closeModal = () => {
        setShowAddModal(false)
        setShowEditModal(false)
        setModalType('')
        setEditItem(null)
        setFormData({ name: '' })
    }

    if (loading) {
        return <StructureSkeleton />
    }

    return (
        <div className="bg-white border border-gray-200">
            {/* En-tête avec stats - Design assorti au dashboard */}
            <div className="p-4 border-b border-gray-200 bg-gray-50/50">
                <h3 className="text-sm font-medium text-gray-700">Structure Académique</h3>
                <p className="text-xs text-gray-400 mt-0.5">
                    Gestion des facultés, départements et filières
                </p>
                <div className="flex gap-4 mt-3">
                    <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 bg-blue-50 border border-blue-200 rounded-sm" />
                        <span className="text-gray-500">{faculties.length} Facultés</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 bg-emerald-50 border border-emerald-200 rounded-sm" />
                        <span className="text-gray-500">{departments.length} Départements</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 bg-purple-50 border border-purple-200 rounded-sm" />
                        <span className="text-gray-500">{filieres.length} Filières</span>
                    </div>
                </div>
            </div>

            {/* Interface à 3 colonnes */}
            <div className="grid grid-cols-3 divide-x divide-gray-200 min-h-[500px]">
                {/* Colonne 1 : Facultés */}
                <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
                            <Building2 size={14} className="text-blue-400" />
                            Facultés
                        </h3>
                        <button
                            onClick={() => openAddModal('faculty')}
                            disabled={actionLoading}
                            className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Ajouter une faculté"
                        >
                            <Plus size={16} />
                        </button>
                    </div>

                    <div className="space-y-0.5">
                        {faculties.map(faculty => (
                            <div
                                key={faculty.id}
                                className={`group flex items-center justify-between p-2.5 cursor-pointer transition-colors border ${
                                    selectedFaculty?.id === faculty.id 
                                        ? 'bg-blue-50 border-blue-200' 
                                        : 'border-transparent hover:bg-gray-50 hover:border-gray-200'
                                }`}
                                onClick={() => {
                                    setSelectedFaculty(faculty)
                                    setSelectedDepartment(null)
                                }}
                            >
                                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                    <Building2 size={14} className="text-blue-400 flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-gray-900 truncate">
                                            {faculty.name}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            {departments.filter(d => d.faculty_id === faculty.id).length} départements
                                        </p>
                                    </div>
                                    <ChevronRight size={14} className="text-gray-300 flex-shrink-0" />
                                </div>
                                
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-0.5 ml-2">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            openEditModal('faculty', faculty)
                                        }}
                                        disabled={actionLoading}
                                        className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50"
                                        title="Modifier"
                                    >
                                        <Pencil size={13} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleDelete('faculty', faculty.id, faculty.name)
                                        }}
                                        disabled={actionLoading}
                                        className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                                        title="Supprimer"
                                    >
                                        <Trash2 size={13} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        
                        {faculties.length === 0 && (
                            <div className="text-center py-12">
                                <Building2 size={36} className="mx-auto text-gray-200 mb-3" />
                                <p className="text-sm text-gray-400">Aucune faculté</p>
                                <button
                                    onClick={() => openAddModal('faculty')}
                                    disabled={actionLoading}
                                    className="mt-3 text-xs text-gray-500 hover:text-black transition-colors disabled:opacity-50"
                                >
                                    + Ajouter une faculté
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Colonne 2 : Départements */}
                <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
                            <GraduationCap size={14} className="text-emerald-400" />
                            Départements
                            {selectedFaculty && (
                                <span className="font-normal text-gray-400 lowercase normal-case">
                                    • {selectedFaculty.name}
                                </span>
                            )}
                        </h3>
                        {selectedFaculty && (
                            <button
                                onClick={() => openAddModal('department')}
                                disabled={actionLoading}
                                className="p-1 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Ajouter un département"
                            >
                                <Plus size={16} />
                            </button>
                        )}
                    </div>

                    {!selectedFaculty ? (
                        <div className="text-center py-12">
                            <GraduationCap size={36} className="mx-auto text-gray-200 mb-3" />
                            <p className="text-sm text-gray-400">Sélectionnez une faculté</p>
                        </div>
                    ) : (
                        <div className="space-y-0.5">
                            {filteredDepartments.map(dept => (
                                <div
                                    key={dept.id}
                                    className={`group flex items-center justify-between p-2.5 cursor-pointer transition-colors border ${
                                        selectedDepartment?.id === dept.id 
                                            ? 'bg-emerald-50 border-emerald-200' 
                                            : 'border-transparent hover:bg-gray-50 hover:border-gray-200'
                                    }`}
                                    onClick={() => setSelectedDepartment(dept)}
                                >
                                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                        <GraduationCap size={14} className="text-emerald-400 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-gray-900 truncate">
                                                {dept.name}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                {filieres.filter(f => f.department_id === dept.id).length} filières
                                            </p>
                                        </div>
                                        <ChevronRight size={14} className="text-gray-300 flex-shrink-0" />
                                    </div>
                                    
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-0.5 ml-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                openEditModal('department', dept)
                                            }}
                                            disabled={actionLoading}
                                            className="p-1 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors disabled:opacity-50"
                                            title="Modifier"
                                        >
                                            <Pencil size={13} />
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleDelete('department', dept.id, dept.name)
                                            }}
                                            disabled={actionLoading}
                                            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                                            title="Supprimer"
                                        >
                                            <Trash2 size={13} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            
                            {filteredDepartments.length === 0 && (
                                <div className="text-center py-12">
                                    <GraduationCap size={36} className="mx-auto text-gray-200 mb-3" />
                                    <p className="text-sm text-gray-400">Aucun département</p>
                                    <button
                                        onClick={() => openAddModal('department')}
                                        disabled={actionLoading}
                                        className="mt-3 text-xs text-gray-500 hover:text-black transition-colors disabled:opacity-50"
                                    >
                                        + Ajouter un département
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Colonne 3 : Filières */}
                <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
                            <BookOpen size={14} className="text-purple-400" />
                            Filières
                            {selectedDepartment && (
                                <span className="font-normal text-gray-400 lowercase normal-case">
                                    • {selectedDepartment.name}
                                </span>
                            )}
                        </h3>
                        {selectedDepartment && (
                            <button
                                onClick={() => openAddModal('filiere')}
                                disabled={actionLoading}
                                className="p-1 text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Ajouter une filière"
                            >
                                <Plus size={16} />
                            </button>
                        )}
                    </div>

                    {!selectedDepartment ? (
                        <div className="text-center py-12">
                            <BookOpen size={36} className="mx-auto text-gray-200 mb-3" />
                            <p className="text-sm text-gray-400">
                                {selectedFaculty 
                                    ? "Sélectionnez un département" 
                                    : "Sélectionnez une faculté puis un département"}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-0.5">
                            {filteredFilieres.map(filiere => (
                                <div
                                    key={filiere.id}
                                    className="group flex items-center justify-between p-2.5 transition-colors border border-transparent hover:bg-gray-50 hover:border-gray-200"
                                >
                                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                        <BookOpen size={14} className="text-purple-400 flex-shrink-0" />
                                        <p className="text-sm text-gray-900 truncate">
                                            {filiere.name}
                                        </p>
                                    </div>
                                    
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-0.5 ml-2">
                                        <button
                                            onClick={() => openEditModal('filiere', filiere)}
                                            disabled={actionLoading}
                                            className="p-1 text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors disabled:opacity-50"
                                            title="Modifier"
                                        >
                                            <Pencil size={13} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete('filiere', filiere.id, filiere.name)}
                                            disabled={actionLoading}
                                            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                                            title="Supprimer"
                                        >
                                            <Trash2 size={13} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            
                            {filteredFilieres.length === 0 && (
                                <div className="text-center py-12">
                                    <BookOpen size={36} className="mx-auto text-gray-200 mb-3" />
                                    <p className="text-sm text-gray-400">Aucune filière</p>
                                    <button
                                        onClick={() => openAddModal('filiere')}
                                        disabled={actionLoading}
                                        className="mt-3 text-xs text-gray-500 hover:text-black transition-colors disabled:opacity-50"
                                    >
                                        + Ajouter une filière
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal d'ajout - Design assorti */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white w-full max-w-sm shadow-xl">
                        <div className="flex justify-between items-center p-4 border-b border-gray-200">
                            <h3 className="text-sm font-medium text-gray-700">
                                {modalType === 'faculty' && 'Nouvelle Faculté'}
                                {modalType === 'department' && 'Nouveau Département'}
                                {modalType === 'filiere' && 'Nouvelle Filière'}
                            </h3>
                            <button
                                onClick={closeModal}
                                disabled={actionLoading}
                                className="text-gray-400 hover:text-black transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        
                        <div className="p-4 space-y-4">
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Nom</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ name: e.target.value })}
                                    placeholder={
                                        modalType === 'faculty' ? 'Ex: Faculté des Sciences' :
                                        modalType === 'department' ? 'Ex: Département Informatique' :
                                        'Ex: Génie Logiciel'
                                    }
                                    className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
                                    autoFocus
                                    onKeyPress={(e) => e.key === 'Enter' && !actionLoading && handleAdd()}
                                    disabled={actionLoading}
                                />
                            </div>
                            
                            {modalType === 'department' && selectedFaculty && (
                                <div className="bg-blue-50/50 border border-blue-100 p-3">
                                    <p className="text-xs text-blue-600">
                                        Dans la faculté : <span className="font-medium">{selectedFaculty.name}</span>
                                    </p>
                                </div>
                            )}
                            
                            {modalType === 'filiere' && selectedDepartment && (
                                <div className="bg-emerald-50/50 border border-emerald-100 p-3">
                                    <p className="text-xs text-emerald-600">
                                        Dans le département : <span className="font-medium">{selectedDepartment.name}</span>
                                    </p>
                                </div>
                            )}
                        </div>
                        
                        <div className="p-4 border-t border-gray-200 bg-gray-50/50 flex justify-end gap-2">
                            <button
                                onClick={closeModal}
                                disabled={actionLoading}
                                className="px-4 py-2 text-sm border border-gray-300 hover:border-black bg-white transition-colors disabled:opacity-50"
                            >
                                Annuler
                            </button>
                            <button
                                onClick={handleAdd}
                                disabled={actionLoading}
                                className="px-4 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {actionLoading && <Loader2 size={14} className="animate-spin" />}
                                {actionLoading ? 'Création...' : 'Créer'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal d'édition - Design assorti */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white w-full max-w-sm shadow-xl">
                        <div className="flex justify-between items-center p-4 border-b border-gray-200">
                            <h3 className="text-sm font-medium text-gray-700">
                                Modifier {
                                    modalType === 'faculty' ? 'la Faculté' :
                                    modalType === 'department' ? 'le Département' :
                                    'la Filière'
                                }
                            </h3>
                            <button
                                onClick={closeModal}
                                disabled={actionLoading}
                                className="text-gray-400 hover:text-black transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        
                        <div className="p-4 space-y-4">
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Nom</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ name: e.target.value })}
                                    className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
                                    autoFocus
                                    onKeyPress={(e) => e.key === 'Enter' && !actionLoading && handleEdit()}
                                    disabled={actionLoading}
                                />
                            </div>
                        </div>
                        
                        <div className="p-4 border-t border-gray-200 bg-gray-50/50 flex justify-end gap-2">
                            <button
                                onClick={closeModal}
                                disabled={actionLoading}
                                className="px-4 py-2 text-sm border border-gray-300 hover:border-black bg-white transition-colors disabled:opacity-50"
                            >
                                Annuler
                            </button>
                            <button
                                onClick={handleEdit}
                                disabled={actionLoading}
                                className="px-4 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {actionLoading && <Loader2 size={14} className="animate-spin" />}
                                {actionLoading ? 'Enregistrement...' : 'Enregistrer'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}