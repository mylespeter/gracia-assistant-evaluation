'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { 
    PlusIcon, 
    TrashIcon, 
    PencilIcon,
    BuildingLibraryIcon,
    AcademicCapIcon,
    BookOpenIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline'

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
            let table, data, newItem
            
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
                // Supprimer les départements associés du state local
                setDepartments(prev => prev.filter(d => d.faculty_id !== id))
                // Supprimer les filières associées du state local
                const deptIds = departments.filter(d => d.faculty_id === id).map(d => d.id)
                setFilieres(prev => prev.filter(f => !deptIds.includes(f.department_id)))
            } else if (type === 'department') {
                setDepartments(prev => prev.filter(d => d.id !== id))
                if (selectedDepartment?.id === id) {
                    setSelectedDepartment(null)
                }
                // Supprimer les filières associées du state local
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
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-500">Chargement...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-lg shadow">
            {/* En-tête avec stats */}
            <div className="border-b border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Structure Académique</h2>
                <div className="flex gap-6 text-sm">
                    <div className="flex items-center gap-2">
                        <BuildingLibraryIcon className="h-5 w-5 text-blue-600" />
                        <span className="font-medium">{faculties.length}</span> Facultés
                    </div>
                    <div className="flex items-center gap-2">
                        <AcademicCapIcon className="h-5 w-5 text-green-600" />
                        <span className="font-medium">{departments.length}</span> Départements
                    </div>
                    <div className="flex items-center gap-2">
                        <BookOpenIcon className="h-5 w-5 text-purple-600" />
                        <span className="font-medium">{filieres.length}</span> Filières
                    </div>
                </div>
            </div>

            {/* Interface à 3 colonnes */}
            <div className="grid grid-cols-3 divide-x divide-gray-200 min-h-[500px]">
                {/* Colonne 1 : Facultés */}
                <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                            <BuildingLibraryIcon className="h-5 w-5 text-blue-600" />
                            Facultés
                        </h3>
                        <button
                            onClick={() => openAddModal('faculty')}
                            disabled={actionLoading}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Ajouter une faculté"
                        >
                            <PlusIcon className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="space-y-1">
                        {faculties.map(faculty => (
                            <div
                                key={faculty.id}
                                className={`group flex items-center justify-between p-3  cursor-pointer transition-colors ${
                                    selectedFaculty?.id === faculty.id 
                                        ? 'bg-blue-50 border-l-4 border-blue-600' 
                                        : 'hover:bg-gray-50'
                                }`}
                                onClick={() => {
                                    setSelectedFaculty(faculty)
                                    setSelectedDepartment(null)
                                }}
                            >
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                    <BuildingLibraryIcon className="h-5 w-5 text-blue-600 flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 truncate">
                                            {faculty.name}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {departments.filter(d => d.faculty_id === faculty.id).length} départements
                                        </p>
                                    </div>
                                    <ChevronRightIcon className="h-4 w-4 text-gray-400 flex-shrink-0" />
                                </div>
                                
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ml-2">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            openEditModal('faculty', faculty)
                                        }}
                                        disabled={actionLoading}
                                        className="p-1 text-gray-500 hover:text-blue-600 disabled:opacity-50"
                                    >
                                        <PencilIcon className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleDelete('faculty', faculty.id, faculty.name)
                                        }}
                                        disabled={actionLoading}
                                        className="p-1 text-gray-500 hover:text-red-600 disabled:opacity-50"
                                    >
                                        <TrashIcon className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        
                        {faculties.length === 0 && (
                            <div className="text-center py-8">
                                <BuildingLibraryIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-500 text-sm">Aucune faculté</p>
                                <button
                                    onClick={() => openAddModal('faculty')}
                                    disabled={actionLoading}
                                    className="mt-3 text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50"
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
                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                            <AcademicCapIcon className="h-5 w-5 text-green-600" />
                            Départements
                            {selectedFaculty && (
                                <span className="text-sm font-normal text-gray-500">
                                    de {selectedFaculty.name}
                                </span>
                            )}
                        </h3>
                        {selectedFaculty && (
                            <button
                                onClick={() => openAddModal('department')}
                                disabled={actionLoading}
                                className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Ajouter un département"
                            >
                                <PlusIcon className="h-5 w-5" />
                            </button>
                        )}
                    </div>

                    {!selectedFaculty ? (
                        <div className="text-center py-8">
                            <AcademicCapIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500 text-sm">Sélectionnez une faculté</p>
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {filteredDepartments.map(dept => (
                                <div
                                    key={dept.id}
                                    className={`group flex items-center justify-between p-3  cursor-pointer transition-colors ${
                                        selectedDepartment?.id === dept.id 
                                            ? 'bg-green-50 border-l-4 border-green-600' 
                                            : 'hover:bg-gray-50'
                                    }`}
                                    onClick={() => setSelectedDepartment(dept)}
                                >
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <AcademicCapIcon className="h-5 w-5 text-green-600 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-gray-900 truncate">
                                                {dept.name}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {filieres.filter(f => f.department_id === dept.id).length} filières
                                            </p>
                                        </div>
                                        <ChevronRightIcon className="h-4 w-4 text-gray-400 flex-shrink-0" />
                                    </div>
                                    
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ml-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                openEditModal('department', dept)
                                            }}
                                            disabled={actionLoading}
                                            className="p-1 text-gray-500 hover:text-green-600 disabled:opacity-50"
                                        >
                                            <PencilIcon className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleDelete('department', dept.id, dept.name)
                                            }}
                                            disabled={actionLoading}
                                            className="p-1 text-gray-500 hover:text-red-600 disabled:opacity-50"
                                        >
                                            <TrashIcon className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            
                            {filteredDepartments.length === 0 && (
                                <div className="text-center py-8">
                                    <AcademicCapIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                                    <p className="text-gray-500 text-sm">Aucun département</p>
                                    <button
                                        onClick={() => openAddModal('department')}
                                        disabled={actionLoading}
                                        className="mt-3 text-sm text-green-600 hover:text-green-700 disabled:opacity-50"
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
                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                            <BookOpenIcon className="h-5 w-5 text-purple-600" />
                            Filières
                            {selectedDepartment && (
                                <span className="text-sm font-normal text-gray-500">
                                    de {selectedDepartment.name}
                                </span>
                            )}
                        </h3>
                        {selectedDepartment && (
                            <button
                                onClick={() => openAddModal('filiere')}
                                disabled={actionLoading}
                                className="p-1.5 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Ajouter une filière"
                            >
                                <PlusIcon className="h-5 w-5" />
                            </button>
                        )}
                    </div>

                    {!selectedDepartment ? (
                        <div className="text-center py-8">
                            <BookOpenIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500 text-sm">
                                {selectedFaculty 
                                    ? "Sélectionnez un département" 
                                    : "Sélectionnez une faculté puis un département"}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {filteredFilieres.map(filiere => (
                                <div
                                    key={filiere.id}
                                    className="group flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <BookOpenIcon className="h-5 w-5 text-purple-600 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-gray-900 truncate">
                                                {filiere.name}
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ml-2">
                                        <button
                                            onClick={() => openEditModal('filiere', filiere)}
                                            disabled={actionLoading}
                                            className="p-1 text-gray-500 hover:text-purple-600 disabled:opacity-50"
                                        >
                                            <PencilIcon className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete('filiere', filiere.id, filiere.name)}
                                            disabled={actionLoading}
                                            className="p-1 text-gray-500 hover:text-red-600 disabled:opacity-50"
                                        >
                                            <TrashIcon className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            
                            {filteredFilieres.length === 0 && (
                                <div className="text-center py-8">
                                    <BookOpenIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                                    <p className="text-gray-500 text-sm">Aucune filière</p>
                                    <button
                                        onClick={() => openAddModal('filiere')}
                                        disabled={actionLoading}
                                        className="mt-3 text-sm text-purple-600 hover:text-purple-700 disabled:opacity-50"
                                    >
                                        + Ajouter une filière
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal d'ajout */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96">
                        <h3 className="text-lg font-medium mb-4">
                            {modalType === 'faculty' && 'Nouvelle Faculté'}
                            {modalType === 'department' && 'Nouveau Département'}
                            {modalType === 'filiere' && 'Nouvelle Filière'}
                        </h3>
                        
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ name: e.target.value })}
                            placeholder={
                                modalType === 'faculty' ? 'Ex: Faculté des Sciences' :
                                modalType === 'department' ? 'Ex: Département Informatique' :
                                'Ex: Génie Logiciel'
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                            autoFocus
                            onKeyPress={(e) => e.key === 'Enter' && !actionLoading && handleAdd()}
                            disabled={actionLoading}
                        />
                        
                        {modalType === 'department' && selectedFaculty && (
                            <p className="text-sm text-gray-600 mb-4">
                                Dans la faculté : <span className="font-medium">{selectedFaculty.name}</span>
                            </p>
                        )}
                        
                        {modalType === 'filiere' && selectedDepartment && (
                            <p className="text-sm text-gray-600 mb-4">
                                Dans le département : <span className="font-medium">{selectedDepartment.name}</span>
                            </p>
                        )}
                        
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={closeModal}
                                disabled={actionLoading}
                                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                            >
                                Annuler
                            </button>
                            <button
                                onClick={handleAdd}
                                disabled={actionLoading}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {actionLoading && (
                                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                )}
                                {actionLoading ? 'Création...' : 'Créer'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal d'édition */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96">
                        <h3 className="text-lg font-medium mb-4">
                            Modifier {
                                modalType === 'faculty' ? 'la Faculté' :
                                modalType === 'department' ? 'le Département' :
                                'la Filière'
                            }
                        </h3>
                        
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ name: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                            autoFocus
                            onKeyPress={(e) => e.key === 'Enter' && !actionLoading && handleEdit()}
                            disabled={actionLoading}
                        />
                        
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={closeModal}
                                disabled={actionLoading}
                                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                            >
                                Annuler
                            </button>
                            <button
                                onClick={handleEdit}
                                disabled={actionLoading}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {actionLoading && (
                                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                )}
                                {actionLoading ? 'Enregistrement...' : 'Enregistrer'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}