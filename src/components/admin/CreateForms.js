'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { PlusIcon, AcademicCapIcon, BuildingLibraryIcon, UserGroupIcon, BookOpenIcon } from '@heroicons/react/24/outline'

export default function CreateForms() {
    const [faculties, setFaculties] = useState([])
    const [activeTab, setActiveTab] = useState('faculty')
    const [departments, setDepartments] = useState([])
    
    // Form states
    const [facultyForm, setFacultyForm] = useState({ name: '' })
    const [departmentForm, setDepartmentForm] = useState({ name: '', faculty_id: '' })
    const [filiereForm, setFiliereForm] = useState({ name: '', department_id: '' })
    const [userForm, setUserForm] = useState({
        email: '',
        full_name: '',
        password: '',
        role: 'student',
        matricule: '',
        promotion: 'L1',
        department_id: '',
        filiere_id: '',
        credit: 0
    })

    useEffect(() => {
        loadFaculties()
    }, [])

    useEffect(() => {
        if (activeTab === 'filiere' || activeTab === 'user') {
            loadDepartments()
        }
    }, [activeTab])

    const loadFaculties = async () => {
        const { data } = await supabase
            .from('faculties')
            .select('*')
            .order('name')
        
        if (data) setFaculties(data)
    }

    const loadDepartments = async () => {
        const { data } = await supabase
            .from('departments')
            .select(`
                *,
                faculties(name)
            `)
            .order('name')
        
        if (data) setDepartments(data)
    }

    const handleCreateFaculty = async (e) => {
        e.preventDefault()
        if (!facultyForm.name.trim()) return

        const { error } = await supabase
            .from('faculties')
            .insert([{ name: facultyForm.name }])

        if (!error) {
            setFacultyForm({ name: '' })
            await loadFaculties()
            alert('Faculté créée avec succès')
        }
    }

    const handleCreateDepartment = async (e) => {
        e.preventDefault()
        if (!departmentForm.name.trim() || !departmentForm.faculty_id) {
            alert('Veuillez remplir tous les champs')
            return
        }

        const { error } = await supabase
            .from('departments')
            .insert([{ 
                name: departmentForm.name,
                faculty_id: departmentForm.faculty_id
            }])

        if (!error) {
            setDepartmentForm({ name: '', faculty_id: '' })
            alert('Département créé avec succès')
        }
    }

    const handleCreateFiliere = async (e) => {
        e.preventDefault()
        if (!filiereForm.name.trim() || !filiereForm.department_id) {
            alert('Veuillez remplir tous les champs')
            return
        }

        const { error } = await supabase
            .from('filieres')
            .insert([{ 
                name: filiereForm.name,
                department_id: filiereForm.department_id
            }])

        if (!error) {
            setFiliereForm({ name: '', department_id: '' })
            alert('Filière créée avec succès')
        }
    }

    const handleCreateUser = async (e) => {
        e.preventDefault()
        if (!userForm.email || !userForm.full_name || !userForm.password) {
            alert('Veuillez remplir les champs obligatoires')
            return
        }

        // Logique de création d'utilisateur
        alert('Fonctionnalité de création d\'utilisateur à implémenter')
    }

    const tabs = [
        { id: 'faculty', name: 'Faculté', icon: BuildingLibraryIcon },
        { id: 'department', name: 'Département', icon: AcademicCapIcon },
        { id: 'filiere', name: 'Filière', icon: BookOpenIcon },
        { id: 'user', name: 'Utilisateur', icon: UserGroupIcon }
    ]

    return (
        <div className="bg-white border border-gray-200">
            {/* Onglets */}
            <div className="border-b border-gray-200">
                <div className="flex">
                    {tabs.map((tab) => {
                        const Icon = tab.icon
                        const isActive = activeTab === tab.id
                        
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center px-6 py-3 text-sm font-medium border-b-2 transition-colors
                                    ${isActive 
                                        ? 'border-blue-600 text-blue-600' 
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                <Icon className="h-4 w-4 mr-2" />
                                {tab.name}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Contenu des onglets */}
            <div className="p-6">
                {/* Créer une faculté */}
                {activeTab === 'faculty' && (
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Nouvelle faculté</h3>
                        <form onSubmit={handleCreateFaculty} className="space-y-4 max-w-md">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Nom de la faculté
                                </label>
                                <input
                                    type="text"
                                    value={facultyForm.name}
                                    onChange={(e) => setFacultyForm({ name: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Ex: Faculté des Sciences"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                <PlusIcon className="h-4 w-4" />
                                Créer la faculté
                            </button>
                        </form>

                        {/* Liste des facultés existantes */}
                        <div className="mt-8">
                            <h4 className="text-sm font-medium text-gray-700 mb-3">Facultés existantes</h4>
                            <div className="border border-gray-200">
                                {faculties.length === 0 ? (
                                    <div className="p-4 text-center text-gray-500">
                                        Aucune faculté créée
                                    </div>
                                ) : (
                                    <div className="divide-y divide-gray-200">
                                        {faculties.map((faculty) => (
                                            <div key={faculty.id} className="p-3 hover:bg-gray-50">
                                                <div className="flex items-center gap-3">
                                                    <BuildingLibraryIcon className="h-4 w-4 text-gray-400" />
                                                    <span className="font-medium">{faculty.name}</span>
                                                    <span className="text-xs text-gray-500">
                                                        {new Date(faculty.created_at).toLocaleDateString('fr-FR')}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Créer un département */}
                {activeTab === 'department' && (
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Nouveau département</h3>
                        <form onSubmit={handleCreateDepartment} className="space-y-4 max-w-md">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Nom du département
                                </label>
                                <input
                                    type="text"
                                    value={departmentForm.name}
                                    onChange={(e) => setDepartmentForm({...departmentForm, name: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Ex: Département Informatique"
                                    required
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Faculté parente
                                </label>
                                <select
                                    value={departmentForm.faculty_id}
                                    onChange={(e) => setDepartmentForm({...departmentForm, faculty_id: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                >
                                    <option value="">Sélectionnez une faculté</option>
                                    {faculties.map((faculty) => (
                                        <option key={faculty.id} value={faculty.id}>
                                            {faculty.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                <PlusIcon className="h-4 w-4" />
                                Créer le département
                            </button>
                        </form>
                    </div>
                )}

                {/* Créer une filière */}
                {activeTab === 'filiere' && (
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Nouvelle filière</h3>
                        <form onSubmit={handleCreateFiliere} className="space-y-4 max-w-md">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Nom de la filière
                                </label>
                                <input
                                    type="text"
                                    value={filiereForm.name}
                                    onChange={(e) => setFiliereForm({...filiereForm, name: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Ex: Génie Logiciel"
                                    required
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Département parent
                                </label>
                                <select
                                    value={filiereForm.department_id}
                                    onChange={(e) => setFiliereForm({...filiereForm, department_id: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                >
                                    <option value="">Sélectionnez un département</option>
                                    {departments.map((dept) => (
                                        <option key={dept.id} value={dept.id}>
                                            {dept.name} ({dept.faculties?.name})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                <PlusIcon className="h-4 w-4" />
                                Créer la filière
                            </button>
                        </form>
                    </div>
                )}

                {/* Créer un utilisateur */}
                {activeTab === 'user' && (
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Nouvel utilisateur</h3>
                        <form onSubmit={handleCreateUser} className="space-y-4 max-w-lg">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Nom complet *
                                    </label>
                                    <input
                                        type="text"
                                        value={userForm.full_name}
                                        onChange={(e) => setUserForm({...userForm, full_name: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        value={userForm.email}
                                        onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Mot de passe *
                                    </label>
                                    <input
                                        type="password"
                                        value={userForm.password}
                                        onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Rôle *
                                    </label>
                                    <select
                                        value={userForm.role}
                                        onChange={(e) => setUserForm({...userForm, role: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="student">Étudiant</option>
                                        <option value="teacher">Enseignant</option>
                                        <option value="admin">Administrateur</option>
                                    </select>
                                </div>
                                
                                {userForm.role === 'student' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Matricule
                                            </label>
                                            <input
                                                type="text"
                                                value={userForm.matricule}
                                                onChange={(e) => setUserForm({...userForm, matricule: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                            />
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Promotion
                                            </label>
                                            <select
                                                value={userForm.promotion}
                                                onChange={(e) => setUserForm({...userForm, promotion: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                            >
                                                <option value="L1">L1</option>
                                                <option value="L2">L2</option>
                                                <option value="L3">L3</option>
                                                <option value="L4">L4</option>
                                            </select>
                                        </div>
                                    </>
                                )}
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Département
                                    </label>
                                    <select
                                        value={userForm.department_id}
                                        onChange={(e) => setUserForm({...userForm, department_id: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Sélectionnez un département</option>
                                        {departments.map((dept) => (
                                            <option key={dept.id} value={dept.id}>
                                                {dept.name} ({dept.faculties?.name})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Filière
                                    </label>
                                    <select
                                        value={userForm.filiere_id}
                                        onChange={(e) => setUserForm({...userForm, filiere_id: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Sélectionnez une filière</option>
                                        {/* Les filières seront chargées dynamiquement */}
                                    </select>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Crédits initiaux
                                    </label>
                                    <input
                                        type="number"
                                        value={userForm.credit}
                                        onChange={(e) => setUserForm({...userForm, credit: parseFloat(e.target.value) || 0})}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                            </div>
                            
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                <PlusIcon className="h-4 w-4" />
                                Créer l'utilisateur
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    )
}