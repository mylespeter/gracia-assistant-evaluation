


// // 'use client'

// // import { useState, useEffect } from 'react'
// // import { useRouter } from 'next/navigation'
// // import { supabase } from '@/lib/supabase'
// // import { loginUser, registerUser } from '@/lib/auth-actions'
// // import { EnvelopeIcon, LockClosedIcon, UserIcon, IdentificationIcon, BuildingLibraryIcon, AcademicCapIcon } from '@heroicons/react/24/outline'
// // import Image from 'next/image'

// // export default function AuthPage() {
// //     const router = useRouter()
// //     const [isLogin, setIsLogin] = useState(true)
// //     const [role, setRole] = useState('student')
// //     const [departments, setDepartments] = useState([])
// //     const [error, setError] = useState('')
// //     const [loading, setLoading] = useState(false)
// //     const [showPassword, setShowPassword] = useState(false)

// //     useEffect(() => {
// //         if (!isLogin) {
// //             fetchDepartments()
// //         }
// //     }, [isLogin])

// //     const fetchDepartments = async () => {
// //         const { data, error } = await supabase
// //             .from('departments')
// //             .select('*')
            
// //         if (!error && data) {
// //             setDepartments(data)
// //         }
// //     }

// //     const handleSubmit = async (e) => {
// //         e.preventDefault()
// //         setError('')
// //         setLoading(true)
        
// //         const formData = new FormData(e.target)
        
// //         if (!isLogin) {
// //             if (formData.get('password') !== formData.get('confirmPassword')) {
// //                 setError('Les mots de passe ne correspondent pas')
// //                 setLoading(false)
// //                 return
// //             }
            
// //             const result = await registerUser(formData)
            
// //             if (result.error) {
// //                 setError(result.error)
// //                 setLoading(false)
// //             } else {
// //                 router.push(`/${result.user.role}/dashboard`)
// //                 router.refresh()
// //             }
// //         } else {
// //             const result = await loginUser(formData)
            
// //             if (result.error) {
// //                 setError(result.error)
// //                 setLoading(false)
// //             } else {
// //                 router.push(`/${result.user.role}/dashboard`)
// //                 router.refresh()
// //             }
// //         }
// //     }

// //     return (
// //         <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
// //             {/* Logo - centré pour les deux formulaires */}

// //             {/* Conteneur avec largeur conditionnelle */}
// //             <div className={`
// //                 mx-auto w-full
// //                 ${isLogin ? 'sm:max-w-md' : 'sm:max-w-4xl'}
// //                 `}>
// //                 <div className="bg-white py-8 px-4 shadow-sm border border-gray-100 sm:rounded-lg sm:px-10">
// //                 <div className="flex justify-center mb-8">
// //                     <div className="relative h-16 w-48">
// //                         <Image
// //                             src="/logo.png"
// //                             alt="Logo"
// //                             fill
// //                             className="object-contain"
// //                             priority
// //                         />
// //                     </div>
// //                 </div>
// //                     {/* Titre */}
// //                     <div className="mb-8 text-center">
// //                         <h2 className="text-2xl font-extralight text-gray-900">
// //                             {isLogin ? 'Connexion' : 'Inscription'}
// //                         </h2>
// //                         <p className="mt-1 text-sm text-gray-500">
// //                             {isLogin 
// //                                 ? 'Connectez-vous pour accéder à votre espace' 
// //                                 : 'Créez votre compte en quelques instants'
// //                             }
// //                         </p>
// //                     </div>

// //                     <form className="space-y-6" onSubmit={handleSubmit}>
// //                         {error && (
// //                             <div className="bg-red-50 border border-red-200 rounded-lg p-4">
// //                                 <p className="text-sm text-red-600">{error}</p>
// //                             </div>
// //                         )}

// //                         {/* FORMULAIRE D'INSCRIPTION - 3 COLONNES */}
// //                         {!isLogin && (
// //                             <>
// //                                 {/* Type de compte - Pleine largeur au-dessus des colonnes */}
// //                                 <div className="space-y-2 mb-6">
// //                                     <label className="block text-sm font-medium text-gray-700">
// //                                         Vous êtes
// //                                     </label>
// //                                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
// //                                         <button
// //                                             type="button"
// //                                             onClick={() => setRole('student')}
// //                                             className={`flex items-center justify-center px-4 py-3 border rounded-lg text-sm font-medium transition-colors ${
// //                                                 role === 'student'
// //                                                     ? 'border-blue-500 bg-blue-50 text-blue-700'
// //                                                     : 'border-gray-200 text-gray-700 hover:bg-gray-50'
// //                                             }`}
// //                                         >
// //                                             <AcademicCapIcon className={`h-5 w-5 mr-2 ${
// //                                                 role === 'student' ? 'text-blue-500' : 'text-gray-400'
// //                                             }`} />
// //                                             Étudiant
// //                                         </button>
// //                                         <button
// //                                             type="button"
// //                                             onClick={() => setRole('teacher')}
// //                                             className={`flex items-center justify-center px-4 py-3 border rounded-lg text-sm font-medium transition-colors ${
// //                                                 role === 'teacher'
// //                                                     ? 'border-blue-500 bg-blue-50 text-blue-700'
// //                                                     : 'border-gray-200 text-gray-700 hover:bg-gray-50'
// //                                             }`}
// //                                         >
// //                                             <UserIcon className={`h-5 w-5 mr-2 ${
// //                                                 role === 'teacher' ? 'text-blue-500' : 'text-gray-400'
// //                                             }`} />
// //                                             Enseignant
// //                                         </button>
// //                                         <button
// //                                             type="button"
// //                                             onClick={() => setRole('admin')}
// //                                             className={`flex items-center justify-center px-4 py-3 border rounded-lg text-sm font-medium transition-colors ${
// //                                                 role === 'admin'
// //                                                     ? 'border-blue-500 bg-blue-50 text-blue-700'
// //                                                     : 'border-gray-200 text-gray-700 hover:bg-gray-50'
// //                                             }`}
// //                                         >
// //                                             <BuildingLibraryIcon className={`h-5 w-5 mr-2 ${
// //                                                 role === 'admin' ? 'text-blue-500' : 'text-gray-400'
// //                                             }`} />
// //                                             Administrateur
// //                                         </button>
// //                                     </div>
// //                                     <input type="hidden" name="role" value={role} />
// //                                 </div>

// //                                 {/* Grille à 3 colonnes */}
// //                                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //                                     {/* Colonne 1 - Identité */}
// //                                     <div className="space-y-4">
// //                                         <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
// //                                             Identité
// //                                         </h3>
                                        
// //                                         <div>
// //                                             <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                 Nom complet
// //                                             </label>
// //                                             <div className="relative">
// //                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                                     <UserIcon className="h-5 w-5 text-gray-300" />
// //                                                 </div>
// //                                                 <input
// //                                                     id="full_name"
// //                                                     name="full_name"
// //                                                     type="text"
// //                                                     required
// //                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                     placeholder="Jean Dupont"
// //                                                 />
// //                                             </div>
// //                                         </div>

// //                                         <div>
// //                                             <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                 Email
// //                                             </label>
// //                                             <div className="relative">
// //                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                                     <EnvelopeIcon className="h-5 w-5 text-gray-300" />
// //                                                 </div>
// //                                                 <input
// //                                                     id="email"
// //                                                     name="email"
// //                                                     type="email"
// //                                                     required
// //                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                     placeholder="jean@exemple.com"
// //                                                 />
// //                                             </div>
// //                                         </div>
// //                                     </div>

// //                                     {/* Colonne 2 - Académique */}
// //                                     <div className="space-y-4">
// //                                         <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
// //                                             Académique
// //                                         </h3>
                                        
// //                                         {role === 'student' && (
// //                                             <>
// //                                                 <div>
// //                                                     <label htmlFor="matricule" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                         Matricule
// //                                                     </label>
// //                                                     <div className="relative">
// //                                                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                                             <IdentificationIcon className="h-5 w-5 text-gray-300" />
// //                                                         </div>
// //                                                         <input
// //                                                             id="matricule"
// //                                                             name="matricule"
// //                                                             type="text"
// //                                                             required
// //                                                             className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                             placeholder="ET123456"
// //                                                         />
// //                                                     </div>
// //                                                 </div>
                                                
// //                                                 <div>
// //                                                     <label htmlFor="promotion" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                         Promotion
// //                                                     </label>
// //                                                     <select
// //                                                         id="promotion"
// //                                                         name="promotion"
// //                                                         required
// //                                                         className="block w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                     >
// //                                                         <option value="L1">L1 - Première année</option>
// //                                                         <option value="L2">L2 - Deuxième année</option>
// //                                                         <option value="L3">L3 - Troisième année</option>
// //                                                         <option value="L4">L4 - Quatrième année</option>
// //                                                         <option value="M1">M1 - Master 1</option>
// //                                                         <option value="M2">M2 - Master 2</option>
// //                                                     </select>
// //                                                 </div>
// //                                             </>
// //                                         )}

// //                                         {role === 'teacher' && (
// //                                             <div>
// //                                                 <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                     Spécialité
// //                                                 </label>
// //                                                 <input
// //                                                     id="specialty"
// //                                                     name="specialty"
// //                                                     type="text"
// //                                                     className="block w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                     placeholder="Mathématiques, Physique..."
// //                                                 />
// //                                             </div>
// //                                         )}

// //                                         {role === 'admin' && (
// //                                             <div>
// //                                                 <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                     Poste
// //                                                 </label>
// //                                                 <input
// //                                                     id="position"
// //                                                     name="position"
// //                                                     type="text"
// //                                                     className="block w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                     placeholder="Directeur, Coordonnateur..."
// //                                                 />
// //                                             </div>
// //                                         )}

// //                                         <div>
// //                                             <label htmlFor="department_id" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                 Département
// //                                             </label>
// //                                             <div className="relative">
// //                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                                     <BuildingLibraryIcon className="h-5 w-5 text-gray-300" />
// //                                                 </div>
// //                                                 <select
// //                                                     id="department_id"
// //                                                     name="department_id"
// //                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                 >
// //                                                     <option value="">Sélectionner</option>
// //                                                     {departments.map(dept => (
// //                                                         <option key={dept.id} value={dept.id}>
// //                                                             {dept.name}
// //                                                         </option>
// //                                                     ))}
// //                                                 </select>
// //                                             </div>
// //                                         </div>
// //                                     </div>

// //                                     {/* Colonne 3 - Sécurité */}
// //                                     <div className="space-y-4">
// //                                         <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
// //                                             Sécurité
// //                                         </h3>
                                        
// //                                         <div>
// //                                             <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                 Mot de passe
// //                                             </label>
// //                                             <div className="relative">
// //                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                                     <LockClosedIcon className="h-5 w-5 text-gray-300" />
// //                                                 </div>
// //                                                 <input
// //                                                     id="password"
// //                                                     name="password"
// //                                                     type={showPassword ? "text" : "password"}
// //                                                     required
// //                                                     className="block w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                     placeholder="••••••••"
// //                                                 />
// //                                             </div>
// //                                         </div>

// //                                         <div>
// //                                             <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
// //                                                 Confirmer
// //                                             </label>
// //                                             <div className="relative">
// //                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                                     <LockClosedIcon className="h-5 w-5 text-gray-300" />
// //                                                 </div>
// //                                                 <input
// //                                                     id="confirmPassword"
// //                                                     name="confirmPassword"
// //                                                     type={showPassword ? "text" : "password"}
// //                                                     required
// //                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                                     placeholder="••••••••"
// //                                                 />
// //                                             </div>
// //                                         </div>

// //                                         <div className="pt-2">
// //                                             <button
// //                                                 type="button"
// //                                                 onClick={() => setShowPassword(!showPassword)}
// //                                                 className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
// //                                             >
// //                                                 {showPassword ? 'Masquer' : 'Afficher'} les mots de passe
// //                                             </button>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                             </>
// //                         )}

// //                         {/* FORMULAIRE DE CONNEXION - SIMPLE */}
// //                         {isLogin && (
// //                             <div className="space-y-4">
// //                                 <div>
// //                                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
// //                                         Email
// //                                     </label>
// //                                     <div className="relative">
// //                                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                             <EnvelopeIcon className="h-5 w-5 text-gray-300" />
// //                                         </div>
// //                                         <input
// //                                             id="email"
// //                                             name="email"
// //                                             type="email"
// //                                             required
// //                                             className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                             placeholder="vous@exemple.com"
// //                                         />
// //                                     </div>
// //                                 </div>

// //                                 <div>
// //                                     <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
// //                                         Mot de passe
// //                                     </label>
// //                                     <div className="relative">
// //                                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                                             <LockClosedIcon className="h-5 w-5 text-gray-300" />
// //                                         </div>
// //                                         <input
// //                                             id="password"
// //                                             name="password"
// //                                             type={showPassword ? "text" : "password"}
// //                                             required
// //                                             className="block w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
// //                                             placeholder="••••••••"
// //                                         />
// //                                         <button
// //                                             type="button"
// //                                             onClick={() => setShowPassword(!showPassword)}
// //                                             className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-gray-400 hover:text-gray-600"
// //                                         >
// //                                             {showPassword ? 'Masquer' : 'Afficher'}
// //                                         </button>
// //                                     </div>
// //                                 </div>

// //                                 <div className="flex items-center justify-end">
// //                                     <button
// //                                         type="button"
// //                                         className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
// //                                     >
// //                                         Mot de passe oublié ?
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         )}

// //                         {/* Bouton de soumission */}
// //                         <div className="pt-4">
// //                             <button
// //                                 type="submit"
// //                                 disabled={loading}
// //                                 className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
// //                             >
// //                                 {loading ? 'Chargement...' : (isLogin ? 'Se connecter' : 'Créer mon compte')}
// //                             </button>
// //                         </div>
// //                     </form>

// //                     {/* Lien de basculement entre les formulaires */}
// //                     <div className="mt-6">
// //                         <div className="relative">
// //                             <div className="absolute inset-0 flex items-center">
// //                                 <div className="w-full border-t border-gray-100" />
// //                             </div>
// //                             <div className="relative flex justify-center text-sm">
// //                                 <span className="px-2 bg-white text-gray-400">
// //                                     {isLogin ? 'Nouveau ici ?' : 'Déjà inscrit ?'}
// //                                 </span>
// //                             </div>
// //                         </div>

// //                         <div className="mt-6">
// //                             <button
// //                                 onClick={() => {
// //                                     setIsLogin(!isLogin)
// //                                     setError('')
// //                                     setShowPassword(false)
// //                                 }}
// //                                 className="w-full flex justify-center py-2 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
// //                             >
// //                                 {isLogin ? 'Créer un compte' : 'Se connecter'}
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     )
// // }

// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation'
// import { supabase } from '@/lib/supabase'
// import { loginUser, registerUser } from '@/lib/auth-actions'
// import { EnvelopeIcon, LockClosedIcon, UserIcon, IdentificationIcon, BuildingLibraryIcon, AcademicCapIcon, BookOpenIcon } from '@heroicons/react/24/outline'
// import Image from 'next/image'

// export default function AuthPage() {
//     const router = useRouter()
//     const [isLogin, setIsLogin] = useState(true)
//     const [role, setRole] = useState('student')
//     const [faculties, setFaculties] = useState([])
//     const [departments, setDepartments] = useState([])
//     const [filieres, setFilieres] = useState([])
//     const [selectedFaculty, setSelectedFaculty] = useState('')
//     const [selectedDepartment, setSelectedDepartment] = useState('')
//     const [error, setError] = useState('')
//     const [loading, setLoading] = useState(false)
//     const [showPassword, setShowPassword] = useState(false)

//     useEffect(() => {
//         if (!isLogin) {
//             fetchFaculties()
//         }
//     }, [isLogin])

//     useEffect(() => {
//         if (selectedFaculty) {
//             fetchDepartments(selectedFaculty)
//         } else {
//             setDepartments([])
//             setFilieres([])
//         }
//         setSelectedDepartment('')
//     }, [selectedFaculty])

//     useEffect(() => {
//         if (selectedDepartment) {
//             fetchFilieres(selectedDepartment)
//         } else {
//             setFilieres([])
//         }
//     }, [selectedDepartment])

//     const fetchFaculties = async () => {
//         const { data, error } = await supabase
//             .from('faculties')
//             .select('*')
//             .order('name')
            
//         if (!error && data) {
//             setFaculties(data)
//         }
//     }

//     const fetchDepartments = async (facultyId) => {
//         const { data, error } = await supabase
//             .from('departments')
//             .select('*')
//             .eq('faculty_id', facultyId)
//             .order('name')
            
//         if (!error && data) {
//             setDepartments(data)
//         }
//     }

//     const fetchFilieres = async (departmentId) => {
//         const { data, error } = await supabase
//             .from('filieres')
//             .select('*')
//             .eq('department_id', departmentId)
//             .order('name')
            
//         if (!error && data) {
//             setFilieres(data)
//         }
//     }

//     const handleSubmit = async (e) => {
//         e.preventDefault()
//         setError('')
//         setLoading(true)
        
//         const formData = new FormData(e.target)
        
//         if (!isLogin) {
//             if (formData.get('password') !== formData.get('confirmPassword')) {
//                 setError('Les mots de passe ne correspondent pas')
//                 setLoading(false)
//                 return
//             }
            
//             const result = await registerUser(formData)
            
//             if (result.error) {
//                 setError(result.error)
//                 setLoading(false)
//             } else {
//                 router.push(`/${result.user.role}/dashboard`)
//                 router.refresh()
//             }
//         } else {
//             const result = await loginUser(formData)
            
//             if (result.error) {
//                 setError(result.error)
//                 setLoading(false)
//             } else {
//                 router.push(`/${result.user.role}/dashboard`)
//                 router.refresh()
//             }
//         }
//     }

//     return (
//         <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
//             <div className={`
//                 mx-auto w-full
//                 ${isLogin ? 'sm:max-w-md' : 'sm:max-w-4xl'}
//                 `}>
//                 <div className="bg-white py-8 px-4 shadow-sm border border-gray-100 sm:rounded-lg sm:px-10">
//                     <div className="flex justify-center mb-8">
//                         <div className="relative h-16 w-48">
//                             <Image
//                                 src="/logo.png"
//                                 alt="Logo"
//                                 fill
//                                 className="object-contain"
//                                 priority
//                             />
//                         </div>
//                     </div>
                    
//                     <div className="mb-8 text-center">
//                         <h2 className="text-2xl font-extralight text-gray-900">
//                             {isLogin ? 'Connexion' : 'Inscription'}
//                         </h2>
//                         <p className="mt-1 text-sm text-gray-500">
//                             {isLogin 
//                                 ? 'Connectez-vous pour accéder à votre espace' 
//                                 : 'Créez votre compte en quelques instants'
//                             }
//                         </p>
//                     </div>

//                     <form className="space-y-6" onSubmit={handleSubmit}>
//                         {error && (
//                             <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//                                 <p className="text-sm text-red-600">{error}</p>
//                             </div>
//                         )}

//                         {/* FORMULAIRE D'INSCRIPTION - 3 COLONNES */}
//                         {!isLogin && (
//                             <>
//                                 {/* Type de compte */}
//                                 <div className="space-y-2 mb-6">
//                                     <label className="block text-sm font-medium text-gray-700">
//                                         Vous êtes
//                                     </label>
//                                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                                         <button
//                                             type="button"
//                                             onClick={() => setRole('student')}
//                                             className={`flex items-center justify-center px-4 py-3 border rounded-lg text-sm font-medium transition-colors ${
//                                                 role === 'student'
//                                                     ? 'border-blue-500 bg-blue-50 text-blue-700'
//                                                     : 'border-gray-200 text-gray-700 hover:bg-gray-50'
//                                             }`}
//                                         >
//                                             <AcademicCapIcon className={`h-5 w-5 mr-2 ${
//                                                 role === 'student' ? 'text-blue-500' : 'text-gray-400'
//                                             }`} />
//                                             Étudiant
//                                         </button>
//                                         <button
//                                             type="button"
//                                             onClick={() => setRole('teacher')}
//                                             className={`flex items-center justify-center px-4 py-3 border rounded-lg text-sm font-medium transition-colors ${
//                                                 role === 'teacher'
//                                                     ? 'border-blue-500 bg-blue-50 text-blue-700'
//                                                     : 'border-gray-200 text-gray-700 hover:bg-gray-50'
//                                             }`}
//                                         >
//                                             <UserIcon className={`h-5 w-5 mr-2 ${
//                                                 role === 'teacher' ? 'text-blue-500' : 'text-gray-400'
//                                             }`} />
//                                             Enseignant
//                                         </button>
//                                         <button
//                                             type="button"
//                                             onClick={() => setRole('admin')}
//                                             className={`flex items-center justify-center px-4 py-3 border rounded-lg text-sm font-medium transition-colors ${
//                                                 role === 'admin'
//                                                     ? 'border-blue-500 bg-blue-50 text-blue-700'
//                                                     : 'border-gray-200 text-gray-700 hover:bg-gray-50'
//                                             }`}
//                                         >
//                                             <BuildingLibraryIcon className={`h-5 w-5 mr-2 ${
//                                                 role === 'admin' ? 'text-blue-500' : 'text-gray-400'
//                                             }`} />
//                                             Administrateur
//                                         </button>
//                                     </div>
//                                     <input type="hidden" name="role" value={role} />
//                                 </div>

//                                 {/* Grille à 3 colonnes */}
//                                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                                     {/* Colonne 1 - Identité */}
//                                     <div className="space-y-4">
//                                         <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
//                                             Identité
//                                         </h3>
                                        
//                                         <div>
//                                             <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
//                                                 Nom complet
//                                             </label>
//                                             <div className="relative">
//                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                     <UserIcon className="h-5 w-5 text-gray-300" />
//                                                 </div>
//                                                 <input
//                                                     id="full_name"
//                                                     name="full_name"
//                                                     type="text"
//                                                     required
//                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                     placeholder="Jean Dupont"
//                                                 />
//                                             </div>
//                                         </div>

//                                         <div>
//                                             <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//                                                 Email
//                                             </label>
//                                             <div className="relative">
//                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                     <EnvelopeIcon className="h-5 w-5 text-gray-300" />
//                                                 </div>
//                                                 <input
//                                                     id="email"
//                                                     name="email"
//                                                     type="email"
//                                                     required
//                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                     placeholder="jean@exemple.com"
//                                                 />
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Colonne 2 - Académique */}
//                                     <div className="space-y-4">
//                                         <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
//                                             Académique
//                                         </h3>
                                        
//                                         {role === 'student' && (
//                                             <>
//                                                 <div>
//                                                     <label htmlFor="matricule" className="block text-sm font-medium text-gray-700 mb-1">
//                                                         Matricule
//                                                     </label>
//                                                     <div className="relative">
//                                                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                             <IdentificationIcon className="h-5 w-5 text-gray-300" />
//                                                         </div>
//                                                         <input
//                                                             id="matricule"
//                                                             name="matricule"
//                                                             type="text"
//                                                             required
//                                                             className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                             placeholder="ET123456"
//                                                         />
//                                                     </div>
//                                                 </div>
                                                
//                                                 <div>
//                                                     <label htmlFor="promotion" className="block text-sm font-medium text-gray-700 mb-1">
//                                                         Promotion
//                                                     </label>
//                                                     <select
//                                                         id="promotion"
//                                                         name="promotion"
//                                                         required
//                                                         className="block w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                     >
//                                                         <option value="">Sélectionner</option>
//                                                         <option value="L1">L1 - Première année</option>
//                                                         <option value="L2">L2 - Deuxième année</option>
//                                                         <option value="L3">L3 - Troisième année</option>
//                                                         <option value="L4">L4 - Quatrième année</option>
//                                                         <option value="M1">M1 - Master 1</option>
//                                                         <option value="M2">M2 - Master 2</option>
//                                                     </select>
//                                                 </div>
//                                             </>
//                                         )}

//                                         {role === 'teacher' && (
//                                             <div>
//                                                 <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-1">
//                                                     Spécialité
//                                                 </label>
//                                                 <input
//                                                     id="specialty"
//                                                     name="specialty"
//                                                     type="text"
//                                                     className="block w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                     placeholder="Mathématiques, Physique..."
//                                                 />
//                                             </div>
//                                         )}

//                                         {role === 'admin' && (
//                                             <div>
//                                                 <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">
//                                                     Poste
//                                                 </label>
//                                                 <input
//                                                     id="position"
//                                                     name="position"
//                                                     type="text"
//                                                     className="block w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                     placeholder="Directeur, Coordonnateur..."
//                                                 />
//                                             </div>
//                                         )}

//                                         {/* Faculté */}
//                                         <div>
//                                             <label htmlFor="faculty_id" className="block text-sm font-medium text-gray-700 mb-1">
//                                                 Faculté
//                                             </label>
//                                             <div className="relative">
//                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                     <BuildingLibraryIcon className="h-5 w-5 text-gray-300" />
//                                                 </div>
//                                                 <select
//                                                     id="faculty_id"
//                                                     name="faculty_id"
//                                                     value={selectedFaculty}
//                                                     onChange={(e) => setSelectedFaculty(e.target.value)}
//                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                 >
//                                                     <option value="">Sélectionner une faculté</option>
//                                                     {faculties.map(faculty => (
//                                                         <option key={faculty.id} value={faculty.id}>
//                                                             {faculty.name}
//                                                         </option>
//                                                     ))}
//                                                 </select>
//                                             </div>
//                                         </div>

//                                         {/* Département */}
//                                         <div>
//                                             <label htmlFor="department_id" className="block text-sm font-medium text-gray-700 mb-1">
//                                                 Département
//                                             </label>
//                                             <div className="relative">
//                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                     <AcademicCapIcon className="h-5 w-5 text-gray-300" />
//                                                 </div>
//                                                 <select
//                                                     id="department_id"
//                                                     name="department_id"
//                                                     value={selectedDepartment}
//                                                     onChange={(e) => setSelectedDepartment(e.target.value)}
//                                                     disabled={!selectedFaculty}
//                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm disabled:bg-gray-50 disabled:text-gray-400"
//                                                 >
//                                                     <option value="">Sélectionner un département</option>
//                                                     {departments.map(dept => (
//                                                         <option key={dept.id} value={dept.id}>
//                                                             {dept.name}
//                                                         </option>
//                                                     ))}
//                                                 </select>
//                                             </div>
//                                         </div>

//                                         {/* Filière */}
//                                         <div>
//                                             <label htmlFor="filiere_id" className="block text-sm font-medium text-gray-700 mb-1">
//                                                 Filière
//                                             </label>
//                                             <div className="relative">
//                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                     <BookOpenIcon className="h-5 w-5 text-gray-300" />
//                                                 </div>
//                                                 <select
//                                                     id="filiere_id"
//                                                     name="filiere_id"
//                                                     disabled={!selectedDepartment}
//                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm disabled:bg-gray-50 disabled:text-gray-400"
//                                                 >
//                                                     <option value="">Sélectionner une filière</option>
//                                                     {filieres.map(filiere => (
//                                                         <option key={filiere.id} value={filiere.id}>
//                                                             {filiere.name}
//                                                         </option>
//                                                     ))}
//                                                 </select>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Colonne 3 - Sécurité */}
//                                     <div className="space-y-4">
//                                         <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
//                                             Sécurité
//                                         </h3>
                                        
//                                         <div>
//                                             <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//                                                 Mot de passe
//                                             </label>
//                                             <div className="relative">
//                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                     <LockClosedIcon className="h-5 w-5 text-gray-300" />
//                                                 </div>
//                                                 <input
//                                                     id="password"
//                                                     name="password"
//                                                     type={showPassword ? "text" : "password"}
//                                                     required
//                                                     minLength={6}
//                                                     className="block w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                     placeholder="••••••••"
//                                                 />
//                                             </div>
//                                             <p className="text-xs text-gray-500 mt-1">
//                                                 Minimum 6 caractères
//                                             </p>
//                                         </div>

//                                         <div>
//                                             <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
//                                                 Confirmer
//                                             </label>
//                                             <div className="relative">
//                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                                     <LockClosedIcon className="h-5 w-5 text-gray-300" />
//                                                 </div>
//                                                 <input
//                                                     id="confirmPassword"
//                                                     name="confirmPassword"
//                                                     type={showPassword ? "text" : "password"}
//                                                     required
//                                                     minLength={6}
//                                                     className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                                     placeholder="••••••••"
//                                                 />
//                                             </div>
//                                         </div>

//                                         <div className="pt-2">
//                                             <button
//                                                 type="button"
//                                                 onClick={() => setShowPassword(!showPassword)}
//                                                 className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
//                                             >
//                                                 {showPassword ? 'Masquer' : 'Afficher'} les mots de passe
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </>
//                         )}

//                         {/* FORMULAIRE DE CONNEXION - SIMPLE */}
//                         {isLogin && (
//                             <div className="space-y-4">
//                                 <div>
//                                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//                                         Email
//                                     </label>
//                                     <div className="relative">
//                                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                             <EnvelopeIcon className="h-5 w-5 text-gray-300" />
//                                         </div>
//                                         <input
//                                             id="email"
//                                             name="email"
//                                             type="email"
//                                             required
//                                             className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                             placeholder="vous@exemple.com"
//                                         />
//                                     </div>
//                                 </div>

//                                 <div>
//                                     <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//                                         Mot de passe
//                                     </label>
//                                     <div className="relative">
//                                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                             <LockClosedIcon className="h-5 w-5 text-gray-300" />
//                                         </div>
//                                         <input
//                                             id="password"
//                                             name="password"
//                                             type={showPassword ? "text" : "password"}
//                                             required
//                                             className="block w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                                             placeholder="••••••••"
//                                         />
//                                         <button
//                                             type="button"
//                                             onClick={() => setShowPassword(!showPassword)}
//                                             className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-gray-400 hover:text-gray-600"
//                                         >
//                                             {showPassword ? 'Masquer' : 'Afficher'}
//                                         </button>
//                                     </div>
//                                 </div>

//                                 <div className="flex items-center justify-end">
//                                     <button
//                                         type="button"
//                                         className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
//                                     >
//                                         Mot de passe oublié ?
//                                     </button>
//                                 </div>
//                             </div>
//                         )}

//                         {/* Bouton de soumission */}
//                         <div className="pt-4">
//                             <button
//                                 type="submit"
//                                 disabled={loading}
//                                 className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                             >
//                                 {loading ? 'Chargement...' : (isLogin ? 'Se connecter' : 'Créer mon compte')}
//                             </button>
//                         </div>
//                     </form>

//                     {/* Lien de basculement entre les formulaires */}
//                     <div className="mt-6">
//                         <div className="relative">
//                             <div className="absolute inset-0 flex items-center">
//                                 <div className="w-full border-t border-gray-100" />
//                             </div>
//                             <div className="relative flex justify-center text-sm">
//                                 <span className="px-2 bg-white text-gray-400">
//                                     {isLogin ? 'Nouveau ici ?' : 'Déjà inscrit ?'}
//                                 </span>
//                             </div>
//                         </div>

//                         <div className="mt-6">
//                             <button
//                                 onClick={() => {
//                                     setIsLogin(!isLogin)
//                                     setError('')
//                                     setShowPassword(false)
//                                     setSelectedFaculty('')
//                                     setSelectedDepartment('')
//                                 }}
//                                 className="w-full flex justify-center py-2 px-4 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
//                             >
//                                 {isLogin ? 'Créer un compte' : 'Se connecter'}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { loginUser, registerUser } from '@/lib/auth-actions'
import Image from 'next/image'
import { 
  FiMail, 
  FiLock, 
  FiUser, 
  FiHash,
  FiBookOpen,
  FiChevronDown,
  FiInfo,
  FiCheckCircle,
  FiAlertCircle,
  FiX
} from 'react-icons/fi'
import { 
  BsBuilding,
  BsLayers
} from 'react-icons/bs'
import { PiGraduationCapLight, PiIdentificationCardLight } from 'react-icons/pi'

export default function AuthPage() {
    const router = useRouter()
    const [isLogin, setIsLogin] = useState(true)
    const [faculties, setFaculties] = useState([])
    const [departments, setDepartments] = useState([])
    const [filieres, setFilieres] = useState([])
    const [selectedFaculty, setSelectedFaculty] = useState('')
    const [selectedDepartment, setSelectedDepartment] = useState('')
    const [selectedPromotion, setSelectedPromotion] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    // Déterminer si département et filière sont requis (L3, L4, M1, M2 uniquement)
    const isSpecialisation = selectedPromotion === 'L3' || selectedPromotion === 'L4' || selectedPromotion === 'M1' || selectedPromotion === 'M2'
    const isTroncCommun = selectedPromotion === 'L1' || selectedPromotion === 'L2'

    useEffect(() => {
        if (!isLogin) {
            fetchFaculties()
        }
    }, [isLogin])

    useEffect(() => {
        if (selectedFaculty) {
            fetchDepartments(selectedFaculty)
        } else {
            setDepartments([])
            setFilieres([])
        }
        setSelectedDepartment('')
    }, [selectedFaculty])

    useEffect(() => {
        if (selectedDepartment) {
            fetchFilieres(selectedDepartment)
        } else {
            setFilieres([])
        }
    }, [selectedDepartment])

    // Réinitialiser département et filière si on passe à L1 ou L2
    useEffect(() => {
        if (isTroncCommun) {
            setSelectedDepartment('')
        }
    }, [selectedPromotion])

    const fetchFaculties = async () => {
        const { data, error } = await supabase
            .from('faculties')
            .select('*')
            .order('name')
            
        if (!error && data) {
            setFaculties(data)
        }
    }

    const fetchDepartments = async (facultyId) => {
        const { data, error } = await supabase
            .from('departments')
            .select('*')
            .eq('faculty_id', facultyId)
            .order('name')
            
        if (!error && data) {
            setDepartments(data)
        }
    }

    const fetchFilieres = async (departmentId) => {
        const { data, error } = await supabase
            .from('filieres')
            .select('*')
            .eq('department_id', departmentId)
            .order('name')
            
        if (!error && data) {
            setFilieres(data)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        
        const formData = new FormData(e.target)
        
        // Ajouter le rôle étudiant par défaut
        formData.set('role', 'student')
        
        if (!isLogin) {
            if (formData.get('password') !== formData.get('confirmPassword')) {
                setError('Les mots de passe ne correspondent pas')
                setLoading(false)
                return
            }
            
            // Pour L1 et L2, on met department_id et filiere_id à null
            if (isTroncCommun) {
                formData.set('department_id', '')
                formData.set('filiere_id', '')
            }
            
            const result = await registerUser(formData)
            
            if (result.error) {
                setError(result.error)
                setLoading(false)
            } else {
                router.push(`/${result.user.role}/dashboard`)
                router.refresh()
            }
        } else {
            const result = await loginUser(formData)
            
            if (result.error) {
                setError(result.error)
                setLoading(false)
            } else {
                router.push(`/${result.user.role}/dashboard`)
                router.refresh()
            }
        }
    }

    const getPromotionColor = (promotion) => {
        const colors = {
            'L1': 'bg-blue-50 text-blue-700 border-blue-200',
            'L2': 'bg-cyan-50 text-cyan-700 border-cyan-200',
            'L3': 'bg-orange-50 text-orange-700 border-orange-200',
            'L4': 'bg-red-50 text-red-700 border-red-200',
            'M1': 'bg-purple-50 text-purple-700 border-purple-200',
            'M2': 'bg-indigo-50 text-indigo-700 border-indigo-200'
        }
        return colors[promotion] || 'bg-gray-50 text-gray-700 border-gray-200'
    }

    const promotionLabels = {
        'L1': 'Licence 1 - Première année',
        'L2': 'Licence 2 - Deuxième année',
        'L3': 'Licence 3 - Troisième année',
        'L4': 'Licence 4 - Quatrième année',
        'M1': 'Master 1 - Première année',
        'M2': 'Master 2 - Deuxième année'
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className={`
                mx-auto w-full
                ${isLogin ? 'sm:max-w-md' : 'sm:max-w-4xl'}
                `}>
                <div className="bg-white py-8 px-4 shadow-sm border border-gray-200 sm:px-10">
                    <div className="flex justify-center mb-8">
                        <div className="relative h-16 w-48">
                            <Image
                                src="/logo.png"
                                alt="Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                    
                    <div className="mb-8 text-center">
                        <h2 className="text-2xl font-light text-gray-900">
                            {isLogin ? 'Connexion' : 'Inscription Étudiant'}
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            {isLogin 
                                ? 'Connectez-vous pour accéder à votre espace' 
                                : 'Créez votre compte étudiant en quelques instants'
                            }
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 border border-red-200 p-4">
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

                        {/* FORMULAIRE D'INSCRIPTION - 3 COLONNES */}
                        {!isLogin && (
                            <>
                                {/* Grille à 3 colonnes */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {/* Colonne 1 - Identité */}
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider pb-2 border-b border-gray-100">
                                            Identité
                                        </h3>
                                        
                                        <div>
                                            <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                                                Nom complet <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FiUser className="text-gray-400" size={18} />
                                                </div>
                                                <input
                                                    id="full_name"
                                                    name="full_name"
                                                    type="text"
                                                    required
                                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm bg-white"
                                                    placeholder="Jean Dupont"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                                Email <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FiMail className="text-gray-400" size={18} />
                                                </div>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm bg-white"
                                                    placeholder="jean.dupont@exemple.com"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="matricule" className="block text-sm font-medium text-gray-700 mb-1">
                                                Matricule <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <PiIdentificationCardLight className="text-gray-400" size={18} />
                                                </div>
                                                <input
                                                    id="matricule"
                                                    name="matricule"
                                                    type="text"
                                                    required
                                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm bg-white"
                                                    placeholder="ET2024001"
                                                />
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                <FiInfo size={12} />
                                                Votre numéro d'étudiant unique
                                            </p>
                                        </div>
                                    </div>

                                    {/* Colonne 2 - Académique */}
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider pb-2 border-b border-gray-100">
                                            Académique
                                        </h3>
                                        
                                        <div>
                                            <label htmlFor="promotion" className="block text-sm font-medium text-gray-700 mb-1">
                                                Niveau <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <PiGraduationCapLight className="text-gray-400" size={18} />
                                                </div>
                                                <select
                                                    id="promotion"
                                                    name="promotion"
                                                    value={selectedPromotion}
                                                    onChange={(e) => setSelectedPromotion(e.target.value)}
                                                    required
                                                    className="block w-full pl-10 pr-8 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm appearance-none bg-white cursor-pointer"
                                                >
                                                    <option value="">Sélectionner un niveau</option>
                                                    <option value="L1">L1 - Licence 1</option>
                                                    <option value="L2">L2 - Licence 2</option>
                                                    <option value="L3">L3 - Licence 3</option>
                                                    <option value="L4">L4 - Licence 4</option>
                                                    <option value="M1">M1 - Master 1</option>
                                                    <option value="M2">M2 - Master 2</option>
                                                </select>
                                                <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                                            </div>
                                            
                                            {/* Info sur le niveau */}
                                            {selectedPromotion && (
                                                <div className={`mt-2 p-3 border ${getPromotionColor(selectedPromotion)}`}>
                                                    <p className="text-xs">
                                                        {selectedPromotion === 'L1' && '📘 L1 - Première année : Tronc commun, seule la faculté est requise'}
                                                        {selectedPromotion === 'L2' && '📗 L2 - Deuxième année : Tronc commun, seule la faculté est requise'}
                                                        {selectedPromotion === 'L3' && '📙 L3 - Troisième année : Début de spécialisation (département et filière requis)'}
                                                        {selectedPromotion === 'L4' && '📕 L4 - Quatrième année : Spécialisation avancée (département et filière requis)'}
                                                        {selectedPromotion === 'M1' && '📔 M1 - Master 1 : Spécialisation (département et filière requis)'}
                                                        {selectedPromotion === 'M2' && '📚 M2 - Master 2 : Spécialisation avancée (département et filière requis)'}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Faculté - Toujours visible */}
                                        <div>
                                            <label htmlFor="faculty_id" className="block text-sm font-medium text-gray-700 mb-1">
                                                Faculté <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <BsBuilding className="text-gray-400" size={16} />
                                                </div>
                                                <select
                                                    id="faculty_id"
                                                    name="faculty_id"
                                                    value={selectedFaculty}
                                                    onChange={(e) => setSelectedFaculty(e.target.value)}
                                                    required
                                                    className="block w-full pl-10 pr-8 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm appearance-none bg-white cursor-pointer"
                                                >
                                                    <option value="">Sélectionner une faculté</option>
                                                    {faculties.map(faculty => (
                                                        <option key={faculty.id} value={faculty.id}>
                                                            {faculty.name}
                                                        </option>
                                                    ))}
                                                </select>
                                                <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                                            </div>
                                        </div>

                                        {/* Département - Affiché uniquement pour L3+ */}
                                        {isSpecialisation && (
                                            <div>
                                                <label htmlFor="department_id" className="block text-sm font-medium text-gray-700 mb-1">
                                                    Département <span className="text-red-500">*</span>
                                                </label>
                                                <div className="relative">
                                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                        <BsLayers className="text-gray-400" size={16} />
                                                    </div>
                                                    <select
                                                        id="department_id"
                                                        name="department_id"
                                                        value={selectedDepartment}
                                                        onChange={(e) => setSelectedDepartment(e.target.value)}
                                                        required={isSpecialisation}
                                                        disabled={!selectedFaculty}
                                                        className="block w-full pl-10 pr-8 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
                                                    >
                                                        <option value="">Sélectionner un département</option>
                                                        {departments.map(dept => (
                                                            <option key={dept.id} value={dept.id}>
                                                                {dept.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                                                </div>
                                                {!selectedFaculty && (
                                                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                        <FiInfo size={12} />
                                                        Sélectionnez d'abord une faculté
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        {/* Filière - Affiché uniquement pour L3+ */}
                                        {isSpecialisation && (
                                            <div>
                                                <label htmlFor="filiere_id" className="block text-sm font-medium text-gray-700 mb-1">
                                                    Filière <span className="text-red-500">*</span>
                                                </label>
                                                <div className="relative">
                                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                        <FiBookOpen className="text-gray-400" size={18} />
                                                    </div>
                                                    <select
                                                        id="filiere_id"
                                                        name="filiere_id"
                                                        required={isSpecialisation}
                                                        disabled={!selectedDepartment}
                                                        className="block w-full pl-10 pr-8 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
                                                    >
                                                        <option value="">Sélectionner une filière</option>
                                                        {filieres.map(filiere => (
                                                            <option key={filiere.id} value={filiere.id}>
                                                                {filiere.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                                                </div>
                                                {!selectedDepartment && selectedFaculty && (
                                                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                        <FiInfo size={12} />
                                                        Sélectionnez d'abord un département
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Colonne 3 - Sécurité */}
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider pb-2 border-b border-gray-100">
                                            Sécurité
                                        </h3>
                                        
                                        <div>
                                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                                Mot de passe <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FiLock className="text-gray-400" size={18} />
                                                </div>
                                                <input
                                                    id="password"
                                                    name="password"
                                                    type={showPassword ? "text" : "password"}
                                                    required
                                                    minLength={6}
                                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm bg-white"
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                <FiInfo size={12} />
                                                Minimum 6 caractères
                                            </p>
                                        </div>

                                        <div>
                                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                                Confirmer le mot de passe <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <FiLock className="text-gray-400" size={18} />
                                                </div>
                                                <input
                                                    id="confirmPassword"
                                                    name="confirmPassword"
                                                    type={showPassword ? "text" : "password"}
                                                    required
                                                    minLength={6}
                                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm bg-white"
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                        </div>

                                        <div className="pt-2">
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
                                            >
                                                {showPassword ? 'Masquer' : 'Afficher'} les mots de passe
                                            </button>
                                        </div>

                                        {/* Récapitulatif */}
                                       
                                    </div>
                                </div>
                            </>
                        )}

                        {/* FORMULAIRE DE CONNEXION - SIMPLE */}
                        {isLogin && (
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                        Email
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <FiMail className="text-gray-400" size={18} />
                                        </div>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required
                                            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm bg-white"
                                            placeholder="vous@exemple.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                        Mot de passe
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <FiLock className="text-gray-400" size={18} />
                                        </div>
                                        <input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            required
                                            className="block w-full pl-10 pr-16 py-2.5 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-sm bg-white"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-gray-400 hover:text-gray-600"
                                        >
                                            {showPassword ? 'Masquer' : 'Afficher'}
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-end">
                                    <button
                                        type="button"
                                        className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                                    >
                                        Mot de passe oublié ?
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Bouton de soumission */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <span className="flex items-center gap-2">
                                        <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                        Chargement...
                                    </span>
                                ) : (isLogin ? 'Se connecter' : 'Créer mon compte étudiant')}
                            </button>
                        </div>
                    </form>

                    {/* Lien de basculement entre les formulaires */}
                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-3 bg-white text-gray-400">
                                    {isLogin ? 'Nouveau ici ?' : 'Déjà inscrit ?'}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <button
                                onClick={() => {
                                    setIsLogin(!isLogin)
                                    setError('')
                                    setShowPassword(false)
                                    setSelectedFaculty('')
                                    setSelectedDepartment('')
                                    setSelectedPromotion('')
                                }}
                                className="w-full flex justify-center py-2.5 px-4 border border-gray-300 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
                            >
                                {isLogin ? 'Créer un compte étudiant' : 'Se connecter'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}