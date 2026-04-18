
// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation'
// import { supabase } from '@/lib/supabase'
// import { getSession } from '@/lib/auth-actions'
// import { 
//   Camera,
//   User,
//   Mail,
//   GraduationCap,
//   Hash,
//   Building2,
//   Wallet,
//   Calendar
// } from 'lucide-react'

// export default function ProfilePage() {
//     const router = useRouter()
//     const [user, setUser] = useState(null)
//     const [loading, setLoading] = useState(true)
//     const [uploading, setUploading] = useState(false)
//     const [departments, setDepartments] = useState([])
//     const [editMode, setEditMode] = useState(false)
//     const [formData, setFormData] = useState({})
//     const [message, setMessage] = useState({ type: '', text: '' })

//     useEffect(() => {
//         loadUserData()
//         loadDepartments()
//     }, [])

//     const loadUserData = async () => {
//         const session = await getSession()
//         if (!session) {
//             router.push('/login')
//             return
//         }

//         const { data: userData } = await supabase
//             .from('users')
//             .select(`
//                 *,
//                 department:departments(*, faculty:faculties(*))
//             `)
//             .eq('id', session.id)
//             .single()

//         if (userData) {
//             setUser(userData)
//             setFormData({
//                 full_name: userData.full_name,
//                 department_id: userData.department_id
//             })
//         }
//         setLoading(false)
//     }

//     const loadDepartments = async () => {
//         const { data } = await supabase
//             .from('departments')
//             .select('*')
//         if (data) setDepartments(data)
//     }

//     const handleImageUpload = async (e) => {
//         const file = e.target.files[0]
//         if (!file) return

//         setUploading(true)
//         try {
//             const fileExt = file.name.split('.').pop()
//             const fileName = `${user.id}.${fileExt}`
            
//             const { error: uploadError } = await supabase.storage
//                 .from('profiles')
//                 .upload(fileName, file, { upsert: true })
            
//             if (uploadError) throw uploadError
            
//             const { data: { publicUrl } } = supabase.storage
//                 .from('profiles')
//                 .getPublicUrl(fileName)
            
//             const { error: updateError } = await supabase
//                 .from('users')
//                 .update({ profile_image: publicUrl })
//                 .eq('id', user.id)
            
//             if (updateError) throw updateError
            
//             setUser({ ...user, profile_image: publicUrl })
//             setMessage({ type: 'success', text: 'Photo mise à jour' })
//         } catch (error) {
//             setMessage({ type: 'error', text: "Erreur lors de l'upload" })
//         } finally {
//             setUploading(false)
//         }
//     }

//     const handleUpdateProfile = async () => {
//         try {
//             const { error } = await supabase
//                 .from('users')
//                 .update(formData)
//                 .eq('id', user.id)
            
//             if (error) throw error
            
//             await loadUserData()
//             setEditMode(false)
//             setMessage({ type: 'success', text: 'Profil mis à jour' })
//         } catch (error) {
//             setMessage({ type: 'error', text: 'Erreur lors de la mise à jour' })
//         }
//     }

//     if (loading) {
//         return (
//             <div className="min-h-screen flex items-center justify-center">
//                 <div className="text-center">
//                     <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin mx-auto"></div>
//                     <p className="mt-4 text-sm text-gray-500">Chargement...</p>
//                 </div>
//             </div>
//         )
//     }

//     return (
//         <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//             <div className="max-w-5xl mx-auto">
//                 {/* Header */}
//                 <div className="mb-8">
//                     <h1 className="text-2xl font-light text-gray-900">Profil</h1>
//                     <p className="text-sm text-gray-500 mt-1">Gérez vos informations personnelles</p>
//                 </div>

//                 {/* Message */}
//                 {message.text && (
//                     <div className={`mb-6 p-4 text-sm ${
//                         message.type === 'success' 
//                             ? 'bg-green-50 text-green-700' 
//                             : 'bg-red-50 text-red-700'
//                     }`}>
//                         {message.text}
//                     </div>
//                 )}

//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                     {/* Colonne gauche */}
//                     <div className="lg:col-span-1">
//                         {/* Photo */}
//                         <div className="bg-white border border-gray-200 p-6">
//                             <div className="flex flex-col items-center">
//                                 <div className="relative mb-4">
//                                     <div className="w-28 h-28 rounded-full overflow-hidden bg-gray-100">
//                                         {user?.profile_image ? (
//                                             <img
//                                                 src={user.profile_image}
//                                                 alt={user.full_name}
//                                                 className="w-full h-full object-cover"
//                                             />
//                                         ) : (
//                                             <div className="w-full h-full flex items-center justify-center">
//                                                 <User size={40} className="text-gray-400" />
//                                             </div>
//                                         )}
//                                     </div>
//                                     <label className="absolute bottom-1 right-1 bg-white p-1.5 rounded border border-gray-200 cursor-pointer hover:bg-gray-50">
//                                         <Camera size={16} className="text-gray-600" />
//                                         <input
//                                             type="file"
//                                             accept="image/*"
//                                             onChange={handleImageUpload}
//                                             className="hidden"
//                                         />
//                                     </label>
//                                 </div>
                                
//                                 <h2 className="text-lg font-medium text-gray-900">{user?.full_name}</h2>
//                                 <p className="text-sm text-gray-500">{user?.email}</p>
                                
//                                 <div className="mt-3">
//                                     <span className={`inline-flex px-2 py-1 text-xs font-medium
//                                         ${user?.role === 'admin' ? 'bg-purple-50 text-purple-700' : 
//                                           user?.role === 'teacher' ? 'bg-blue-50 text-blue-700' : 
//                                           'bg-green-50 text-green-700'}`}>
//                                         {user?.role === 'student' ? 'Étudiant' : 
//                                          user?.role === 'teacher' ? 'Enseignant' : 'Administrateur'}
//                                     </span>
//                                 </div>
                                
//                                 {uploading && (
//                                     <p className="mt-3 text-xs text-gray-500">Upload en cours...</p>
//                                 )}
//                             </div>
//                         </div>

//                         {/* Crédits */}
//                         <div className="mt-6 bg-gray-900 p-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-xs text-gray-400">Crédits disponibles</p>
//                                     <p className="text-2xl font-light text-white mt-1">{user?.credit}</p>
//                                 </div>
//                                 <Wallet size={24} className="text-gray-400" />
//                             </div>
//                         </div>
//                     </div>

//                     {/* Colonne droite */}
//                     <div className="lg:col-span-2">
//                         <div className="bg-white border border-gray-200 p-6">
//                             <div className="flex justify-between items-center mb-6">
//                                 <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wider">Informations</h3>
//                                 <button
//                                     onClick={() => editMode ? handleUpdateProfile() : setEditMode(true)}
//                                     className="px-4 py-2 text-sm bg-gray-900 text-white hover:bg-gray-800 transition-colors"
//                                 >
//                                     {editMode ? 'Enregistrer' : 'Modifier'}
//                                 </button>
//                             </div>

//                             <div className="space-y-6">
//                                 {/* Personnelles */}
//                                 <div>
//                                     <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Personnelles</h4>
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         <div>
//                                             <label className="flex items-center text-xs text-gray-500 mb-1">
//                                                 <User size={14} className="mr-1" />
//                                                 Nom complet
//                                             </label>
//                                             {editMode ? (
//                                                 <input
//                                                     type="text"
//                                                     value={formData.full_name || ''}
//                                                     onChange={(e) => setFormData({...formData, full_name: e.target.value})}
//                                                     className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400"
//                                                 />
//                                             ) : (
//                                                 <p className="text-sm text-gray-900">{user?.full_name}</p>
//                                             )}
//                                         </div>
                                        
//                                         <div>
//                                             <label className="flex items-center text-xs text-gray-500 mb-1">
//                                                 <Mail size={14} className="mr-1" />
//                                                 Email
//                                             </label>
//                                             <p className="text-sm text-gray-900">{user?.email}</p>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Académiques */}
//                                 <div>
//                                     <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Académiques</h4>
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         {user?.role === 'student' && (
//                                             <>
//                                                 <div>
//                                                     <label className="flex items-center text-xs text-gray-500 mb-1">
//                                                         <Hash size={14} className="mr-1" />
//                                                         Matricule
//                                                     </label>
//                                                     <p className="text-sm text-gray-900">{user?.matricule}</p>
//                                                 </div>
                                                
//                                                 <div>
//                                                     <label className="flex items-center text-xs text-gray-500 mb-1">
//                                                         <GraduationCap size={14} className="mr-1" />
//                                                         Promotion
//                                                     </label>
//                                                     <p className="text-sm text-gray-900">{user?.promotion}</p>
//                                                 </div>
//                                             </>
//                                         )}
                                        
//                                         <div className={user?.role === 'student' ? 'md:col-span-2' : ''}>
//                                             <label className="flex items-center text-xs text-gray-500 mb-1">
//                                                 <Building2 size={14} className="mr-1" />
//                                                 Département
//                                             </label>
//                                             {editMode ? (
//                                                 <select
//                                                     value={formData.department_id || ''}
//                                                     onChange={(e) => setFormData({...formData, department_id: e.target.value})}
//                                                     className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400"
//                                                 >
//                                                     <option value="">Sélectionner</option>
//                                                     {departments.map(dept => (
//                                                         <option key={dept.id} value={dept.id}>
//                                                             {dept.name}
//                                                         </option>
//                                                     ))}
//                                                 </select>
//                                             ) : (
//                                                 <p className="text-sm text-gray-900">
//                                                     {user?.department?.name || 'Non spécifié'}
//                                                     {user?.department?.faculty && ` - ${user.department.faculty.name}`}
//                                                 </p>
//                                             )}
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Système */}
//                                 <div>
//                                     <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Système</h4>
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                         <div>
//                                             <label className="flex items-center text-xs text-gray-500 mb-1">
//                                                 <Calendar size={14} className="mr-1" />
//                                                 Inscription
//                                             </label>
//                                             <p className="text-sm text-gray-900">
//                                                 {new Date(user?.created_at).toLocaleDateString('fr-FR')}
//                                             </p>
//                                         </div>
                                        
//                                         <div>
//                                             <label className="flex items-center text-xs text-gray-500 mb-1">
//                                                 <Calendar size={14} className="mr-1" />
//                                                 Mise à jour
//                                             </label>
//                                             <p className="text-sm text-gray-900">
//                                                 {new Date(user?.updated_at).toLocaleDateString('fr-FR')}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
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
import { getSession } from '@/lib/auth-actions'
import { 
  Camera,
  User,
  Mail,
  GraduationCap,
  Hash,
  Building2,
  Wallet,
  Calendar,
  BookOpen
} from 'lucide-react'

export default function ProfilePage() {
    const router = useRouter()
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [uploading, setUploading] = useState(false)
    const [faculties, setFaculties] = useState([])
    const [departments, setDepartments] = useState([])
    const [filieres, setFilieres] = useState([])
    const [editMode, setEditMode] = useState(false)
    const [formData, setFormData] = useState({})
    const [message, setMessage] = useState({ type: '', text: '' })

    useEffect(() => {
        loadUserData()
        loadFaculties()
    }, [])

    useEffect(() => {
        if (formData.faculty_id) {
            loadDepartments(formData.faculty_id)
        } else {
            setDepartments([])
            setFilieres([])
        }
        setFormData(prev => ({ ...prev, department_id: '', filiere_id: '' }))
    }, [formData.faculty_id])

    useEffect(() => {
        if (formData.department_id) {
            loadFilieres(formData.department_id)
        } else {
            setFilieres([])
        }
        setFormData(prev => ({ ...prev, filiere_id: '' }))
    }, [formData.department_id])

    const loadUserData = async () => {
        const session = await getSession()
        if (!session) {
            router.push('/login')
            return
        }

        const { data: userData } = await supabase
            .from('users')
            .select(`
                *,
                department:departments(
                    *,
                    faculty:faculties(*)
                ),
                filiere:filieres(
                    *,
                    department:departments(
                        *,
                        faculty:faculties(*)
                    )
                )
            `)
            .eq('id', session.id)
            .single()

        if (userData) {
            setUser(userData)
            setFormData({
                full_name: userData.full_name,
                faculty_id: userData.department?.faculty?.id || '',
                department_id: userData.department_id || '',
                filiere_id: userData.filiere_id || ''
            })
        }
        setLoading(false)
    }

    const loadFaculties = async () => {
        const { data } = await supabase
            .from('faculties')
            .select('*')
            .order('name')
        if (data) setFaculties(data)
    }

    const loadDepartments = async (facultyId) => {
        const { data } = await supabase
            .from('departments')
            .select('*')
            .eq('faculty_id', facultyId)
            .order('name')
        if (data) setDepartments(data)
    }

    const loadFilieres = async (departmentId) => {
        const { data } = await supabase
            .from('filieres')
            .select('*')
            .eq('department_id', departmentId)
            .order('name')
        if (data) setFilieres(data)
    }

    const handleImageUpload = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        setUploading(true)
        try {
            const fileExt = file.name.split('.').pop()
            const fileName = `${user.id}.${fileExt}`
            
            const { error: uploadError } = await supabase.storage
                .from('profiles')
                .upload(fileName, file, { upsert: true })
            
            if (uploadError) throw uploadError
            
            const { data: { publicUrl } } = supabase.storage
                .from('profiles')
                .getPublicUrl(fileName)
            
            const { error: updateError } = await supabase
                .from('users')
                .update({ profile_image: publicUrl })
                .eq('id', user.id)
            
            if (updateError) throw updateError
            
            setUser({ ...user, profile_image: publicUrl })
            setMessage({ type: 'success', text: 'Photo mise à jour' })
        } catch (error) {
            setMessage({ type: 'error', text: "Erreur lors de l'upload" })
        } finally {
            setUploading(false)
        }
    }

    const handleUpdateProfile = async () => {
        try {
            const updates = {
                full_name: formData.full_name,
                department_id: formData.department_id || null,
                filiere_id: formData.filiere_id || null
            }

            const { error } = await supabase
                .from('users')
                .update(updates)
                .eq('id', user.id)
            
            if (error) throw error
            
            await loadUserData()
            setEditMode(false)
            setMessage({ type: 'success', text: 'Profil mis à jour' })
        } catch (error) {
            setMessage({ type: 'error', text: 'Erreur lors de la mise à jour' })
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-sm text-gray-500">Chargement...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-light text-gray-900">Profil</h1>
                    <p className="text-sm text-gray-500 mt-1">Gérez vos informations personnelles</p>
                </div>

                {/* Message */}
                {message.text && (
                    <div className={`mb-6 p-4 text-sm ${
                        message.type === 'success' 
                            ? 'bg-green-50 text-green-700' 
                            : 'bg-red-50 text-red-700'
                    }`}>
                        {message.text}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Colonne gauche */}
                    <div className="lg:col-span-1">
                        {/* Photo */}
                        <div className="bg-white border border-gray-200 p-6">
                            <div className="flex flex-col items-center">
                                <div className="relative mb-4">
                                    <div className="w-28 h-28 rounded-full overflow-hidden bg-gray-100">
                                        {user?.profile_image ? (
                                            <img
                                                src={user.profile_image}
                                                alt={user.full_name}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <User size={40} className="text-gray-400" />
                                            </div>
                                        )}
                                    </div>
                                    <label className="absolute bottom-1 right-1 bg-white p-1.5 rounded border border-gray-200 cursor-pointer hover:bg-gray-50">
                                        <Camera size={16} className="text-gray-600" />
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="hidden"
                                        />
                                    </label>
                                </div>
                                
                                <h2 className="text-lg font-medium text-gray-900">{user?.full_name}</h2>
                                <p className="text-sm text-gray-500">{user?.email}</p>
                                
                                <div className="mt-3">
                                    <span className={`inline-flex px-2 py-1 text-xs font-medium
                                        ${user?.role === 'admin' ? 'bg-purple-50 text-purple-700' : 
                                          user?.role === 'teacher' ? 'bg-blue-50 text-blue-700' : 
                                          'bg-green-50 text-green-700'}`}>
                                        {user?.role === 'student' ? 'Étudiant' : 
                                         user?.role === 'teacher' ? 'Enseignant' : 'Administrateur'}
                                    </span>
                                </div>
                                
                                {uploading && (
                                    <p className="mt-3 text-xs text-gray-500">Upload en cours...</p>
                                )}
                            </div>
                        </div>

                        {/* Crédits */}
                        <div className="mt-6 bg-gray-900 p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-400">Crédits disponibles</p>
                                    <p className="text-2xl font-light text-white mt-1">{user?.credit}</p>
                                </div>
                                <Wallet size={24} className="text-gray-400" />
                            </div>
                        </div>
                    </div>

                    {/* Colonne droite */}
                    <div className="lg:col-span-2">
                        <div className="bg-white border border-gray-200 p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wider">Informations</h3>
                                <button
                                    onClick={() => editMode ? handleUpdateProfile() : setEditMode(true)}
                                    className="px-4 py-2 text-sm bg-gray-900 text-white hover:bg-gray-800 transition-colors"
                                >
                                    {editMode ? 'Enregistrer' : 'Modifier'}
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* Personnelles */}
                                <div>
                                    <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Personnelles</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="flex items-center text-xs text-gray-500 mb-1">
                                                <User size={14} className="mr-1" />
                                                Nom complet
                                            </label>
                                            {editMode ? (
                                                <input
                                                    type="text"
                                                    value={formData.full_name || ''}
                                                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                                                    className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400"
                                                />
                                            ) : (
                                                <p className="text-sm text-gray-900">{user?.full_name}</p>
                                            )}
                                        </div>
                                        
                                        <div>
                                            <label className="flex items-center text-xs text-gray-500 mb-1">
                                                <Mail size={14} className="mr-1" />
                                                Email
                                            </label>
                                            <p className="text-sm text-gray-900">{user?.email}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Académiques */}
                                <div>
                                    <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Académiques</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {user?.role === 'student' && (
                                            <>
                                                <div>
                                                    <label className="flex items-center text-xs text-gray-500 mb-1">
                                                        <Hash size={14} className="mr-1" />
                                                        Matricule
                                                    </label>
                                                    <p className="text-sm text-gray-900">{user?.matricule}</p>
                                                </div>
                                                
                                                <div>
                                                    <label className="flex items-center text-xs text-gray-500 mb-1">
                                                        <GraduationCap size={14} className="mr-1" />
                                                        Promotion
                                                    </label>
                                                    <p className="text-sm text-gray-900">{user?.promotion || '—'}</p>
                                                </div>
                                            </>
                                        )}
                                        
                                        <div className={user?.role === 'student' ? 'md:col-span-2' : ''}>
                                            <label className="flex items-center text-xs text-gray-500 mb-1">
                                                <Building2 size={14} className="mr-1" />
                                                Faculté
                                            </label>
                                            {editMode ? (
                                                <select
                                                    value={formData.faculty_id || ''}
                                                    onChange={(e) => setFormData({...formData, faculty_id: e.target.value})}
                                                    className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400"
                                                >
                                                    <option value="">Sélectionner une faculté</option>
                                                    {faculties.map(faculty => (
                                                        <option key={faculty.id} value={faculty.id}>
                                                            {faculty.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : (
                                                <p className="text-sm text-gray-900">
                                                    {user?.department?.faculty?.name || '—'}
                                                </p>
                                            )}
                                        </div>

                                        <div className={user?.role === 'student' ? 'md:col-span-2' : ''}>
                                            <label className="flex items-center text-xs text-gray-500 mb-1">
                                                <Building2 size={14} className="mr-1" />
                                                Département
                                            </label>
                                            {editMode ? (
                                                <select
                                                    value={formData.department_id || ''}
                                                    onChange={(e) => setFormData({...formData, department_id: e.target.value})}
                                                    disabled={!formData.faculty_id}
                                                    className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400"
                                                >
                                                    <option value="">Sélectionner un département</option>
                                                    {departments.map(dept => (
                                                        <option key={dept.id} value={dept.id}>
                                                            {dept.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : (
                                                <p className="text-sm text-gray-900">
                                                    {user?.department?.name || '—'}
                                                </p>
                                            )}
                                        </div>

                                        {/* Filière - NOUVEAU */}
                                        <div className={user?.role === 'student' ? 'md:col-span-2' : ''}>
                                            <label className="flex items-center text-xs text-gray-500 mb-1">
                                                <BookOpen size={14} className="mr-1" />
                                                Filière
                                            </label>
                                            {editMode ? (
                                                <select
                                                    value={formData.filiere_id || ''}
                                                    onChange={(e) => setFormData({...formData, filiere_id: e.target.value})}
                                                    disabled={!formData.department_id}
                                                    className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400"
                                                >
                                                    <option value="">Sélectionner une filière</option>
                                                    {filieres.map(filiere => (
                                                        <option key={filiere.id} value={filiere.id}>
                                                            {filiere.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : (
                                                <p className="text-sm text-gray-900">
                                                    {user?.filiere?.name || '—'}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Système */}
                                <div>
                                    <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Système</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="flex items-center text-xs text-gray-500 mb-1">
                                                <Calendar size={14} className="mr-1" />
                                                Inscription
                                            </label>
                                            <p className="text-sm text-gray-900">
                                                {new Date(user?.created_at).toLocaleDateString('fr-FR')}
                                            </p>
                                        </div>
                                        
                                        <div>
                                            <label className="flex items-center text-xs text-gray-500 mb-1">
                                                <Calendar size={14} className="mr-1" />
                                                Mise à jour
                                            </label>
                                            <p className="text-sm text-gray-900">
                                                {new Date(user?.updated_at).toLocaleDateString('fr-FR')}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}