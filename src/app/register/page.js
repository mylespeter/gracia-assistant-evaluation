
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { registerUser } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import { 
  AcademicCapIcon, 
  UserIcon, 
  EnvelopeIcon, 
  LockClosedIcon,
  IdentificationIcon,
  BuildingLibraryIcon
} from '@heroicons/react/24/outline'

export default function Register() {
    const router = useRouter()
    const [departments, setDepartments] = useState([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [role, setRole] = useState('student')

    useEffect(() => {
        fetchDepartments()
    }, [])

    const fetchDepartments = async () => {
        const { data, error } = await supabase
            .from('departments')
            .select('*')
            
        if (!error && data) {
            setDepartments(data)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        
        const formData = new FormData(e.target)
        
        if (formData.get('password') !== formData.get('confirmPassword')) {
            setError('Les mots de passe ne correspondent pas')
            setLoading(false)
            return
        }

        const result = await registerUser(formData)
        
        if (result.error) {
            setError(result.error)
            setLoading(false)
        } else {
            router.push(`/${result.user.role}/dashboard`)
            router.refresh()
        }
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                    <div className="mx-auto h-12 w-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-4">
                        <AcademicCapIcon className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">
                        Créer un compte
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Rejoignez notre plateforme académique
                    </p>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        )}
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Type de compte */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Type de compte
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setRole('student')}
                                        className={`p-4 rounded-lg border-2 transition-all ${role === 'student' 
                                            ? 'border-blue-500 bg-blue-50' 
                                            : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        <div className="flex flex-col items-center">
                                            <div className={`p-2 rounded-full ${role === 'student' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                                                <AcademicCapIcon className={`h-6 w-6 ${role === 'student' ? 'text-blue-600' : 'text-gray-500'}`} />
                                            </div>
                                            <span className={`mt-2 text-sm font-medium ${role === 'student' ? 'text-blue-700' : 'text-gray-700'}`}>
                                                Étudiant
                                            </span>
                                        </div>
                                    </button>
                                    
                                    <button
                                        type="button"
                                        onClick={() => setRole('teacher')}
                                        className={`p-4 rounded-lg border-2 transition-all ${role === 'teacher' 
                                            ? 'border-blue-500 bg-blue-50' 
                                            : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        <div className="flex flex-col items-center">
                                            <div className={`p-2 rounded-full ${role === 'teacher' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                                                <UserIcon className={`h-6 w-6 ${role === 'teacher' ? 'text-blue-600' : 'text-gray-500'}`} />
                                            </div>
                                            <span className={`mt-2 text-sm font-medium ${role === 'teacher' ? 'text-blue-700' : 'text-gray-700'}`}>
                                                Enseignant
                                            </span>
                                        </div>
                                    </button>
                                </div>
                                <input type="hidden" name="role" value={role} />
                            </div>

                            {/* Informations personnelles */}
                            <div className="md:col-span-2">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Informations personnelles</h3>
                            </div>
                            
                            <div className="md:col-span-2">
                                <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                                    Nom complet
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <UserIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="full_name"
                                        name="full_name"
                                        type="text"
                                        required
                                        className="pl-10 block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Jean Dupont"
                                    />
                                </div>
                            </div>
                            
                            <div className="md:col-span-2">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Adresse email
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        className="pl-10 block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="jean.dupont@example.com"
                                    />
                                </div>
                            </div>

                            {/* Champs spécifiques aux étudiants */}
                            {role === 'student' && (
                                <>
                                    <div>
                                        <label htmlFor="matricule" className="block text-sm font-medium text-gray-700 mb-1">
                                            Matricule
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <IdentificationIcon className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                id="matricule"
                                                name="matricule"
                                                type="text"
                                                required
                                                className="pl-10 block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                placeholder="ET123456"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label htmlFor="promotion" className="block text-sm font-medium text-gray-700 mb-1">
                                            Promotion
                                        </label>
                                        <select
                                            id="promotion"
                                            name="promotion"
                                            required
                                            className="block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        >
                                            <option value="L1">L1 - Première année</option>
                                            <option value="L2">L2 - Deuxième année</option>
                                            <option value="L3">L3 - Troisième année</option>
                                            <option value="L4">L4 - Quatrième année</option>
                                        </select>
                                    </div>
                                </>
                            )}

                            {/* Département (pour tous sauf admin) */}
                            <div className="md:col-span-2">
                                <label htmlFor="department_id" className="block text-sm font-medium text-gray-700 mb-1">
                                    Département (optionnel)
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <BuildingLibraryIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <select
                                        id="department_id"
                                        name="department_id"
                                        className="pl-10 block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Sélectionnez un département</option>
                                        {departments.map(dept => (
                                            <option key={dept.id} value={dept.id}>
                                                {dept.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Mot de passe */}
                            <div className="md:col-span-2">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Sécurité du compte</h3>
                            </div>
                            
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                    Mot de passe
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <LockClosedIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        className="pl-10 block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                    Confirmer le mot de passe
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <LockClosedIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        required
                                        className="pl-10 block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02]"
                            >
                                {loading ? 'Création du compte...' : 'Créer mon compte'}
                            </button>
                        </div>
                        
                        <div className="text-center pt-6 border-t border-gray-200">
                            <p className="text-sm text-gray-600">
                                Déjà un compte ?{' '}
                                <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                                    Connectez-vous
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}