'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { getSession } from '@/lib/auth-actions'
import { 
  FiCamera,
  FiUser,
  FiMail,
  FiBookOpen,
  FiAward,
  FiCalendar,
  FiClock,
  FiBell,
  FiEdit2,
  FiSave,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiChevronRight,
  FiEye,
  FiDownload,
  FiFile,
  FiZap
} from 'react-icons/fi'
import { 
  BsBuilding,
  BsLayers,
  BsRobot
} from 'react-icons/bs'
import { 
  PiGraduationCapLight,
  PiFilePdfLight,
  PiMicrosoftWordLogoFill,
  PiMicrosoftExcelLogoFill,
  PiMicrosoftPowerpointLogoLight,
  PiFileTxtLight
} from 'react-icons/pi'
import { 
  BsFileEarmarkImage,
  BsFileEarmarkZip,
  BsFileEarmarkMusic,
  BsFileEarmarkPlay
} from 'react-icons/bs'

// Types
interface UserData {
  id: string
  full_name: string | null
  email: string
  role: 'admin' | 'teacher' | 'student'
  promotion: string | null
  matricule: string | null
  profile_image: string | null
  created_at: string
  updated_at: string
  department_id: string | null
  filiere_id: string | null
  department?: {
    id: string
    name: string
    faculty?: {
      id: string
      name: string
    }
  } | null
  filiere?: {
    id: string
    name: string
    department?: {
      id: string
      name: string
    }
  } | null
}

interface Cours {
  id: string
  titre: string
  description: string | null
  promotion: string | null
  created_at: string
  updated_at: string
  faculty_id: string | null
  department_id: string | null
  filiere_id: string | null
  user_id: string
  teacher?: {
    id: string
    full_name: string | null
    email: string
  } | null
  documents_count?: number
}

interface Document {
  id: string
  cours_id: string
  file_name: string
  file_path: string
  file_type: string | null
  size: number | null
  created_at: string
}

// Mapping des types de fichiers pour les icônes
const FILE_ICONS = {
  pdf: { icon: PiFilePdfLight, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
  word: { icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  excel: { icon: PiMicrosoftExcelLogoFill, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
  powerpoint: { icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
  image: { icon: BsFileEarmarkImage, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  archive: { icon: BsFileEarmarkZip, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  audio: { icon: BsFileEarmarkMusic, color: 'text-pink-600', bg: 'bg-pink-50', border: 'border-pink-200' },
  video: { icon: BsFileEarmarkPlay, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  text: { icon: PiFileTxtLight, color: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200' }
}

// Fonction pour obtenir l'icône selon le type de fichier
const getFileIcon = (fileType: string | null, fileName: string) => {
  if (!fileType) {
    return { icon: FiFile, color: 'text-gray-400', bg: 'bg-gray-50', border: 'border-gray-200' }
  }

  const typeLower = fileType.toLowerCase()
  const nameLower = fileName.toLowerCase()

  // Vérifier par type MIME
  if (typeLower.includes('pdf')) return FILE_ICONS.pdf
  if (typeLower.includes('word') || typeLower.includes('document')) return FILE_ICONS.word
  if (typeLower.includes('excel') || typeLower.includes('spreadsheet')) return FILE_ICONS.excel
  if (typeLower.includes('powerpoint') || typeLower.includes('presentation')) return FILE_ICONS.powerpoint
  if (typeLower.includes('image')) return FILE_ICONS.image
  if (typeLower.includes('zip') || typeLower.includes('rar') || typeLower.includes('archive')) return FILE_ICONS.archive
  if (typeLower.includes('audio')) return FILE_ICONS.audio
  if (typeLower.includes('video')) return FILE_ICONS.video
  if (typeLower.includes('text') || typeLower.includes('plain')) return FILE_ICONS.text

  // Vérifier par extension
  if (nameLower.endsWith('.pdf')) return FILE_ICONS.pdf
  if (nameLower.endsWith('.doc') || nameLower.endsWith('.docx')) return FILE_ICONS.word
  if (nameLower.endsWith('.xls') || nameLower.endsWith('.xlsx')) return FILE_ICONS.excel
  if (nameLower.endsWith('.ppt') || nameLower.endsWith('.pptx')) return FILE_ICONS.powerpoint
  if (nameLower.endsWith('.txt')) return FILE_ICONS.text
  if (nameLower.endsWith('.zip') || nameLower.endsWith('.rar')) return FILE_ICONS.archive
  if (nameLower.match(/\.(jpg|jpeg|png|gif|bmp|webp)$/)) return FILE_ICONS.image
  if (nameLower.match(/\.(mp3|wav|ogg)$/)) return FILE_ICONS.audio
  if (nameLower.match(/\.(mp4|avi|mov)$/)) return FILE_ICONS.video

  return { icon: FiFile, color: 'text-gray-400', bg: 'bg-gray-50', border: 'border-gray-200' }
}

export default function DashboardPage() {
    const router = useRouter()
    const [user, setUser] = useState<UserData | null>(null)
    const [loading, setLoading] = useState(true)
    const [uploading, setUploading] = useState(false)
    const [departments, setDepartments] = useState<any[]>([])
    const [editMode, setEditMode] = useState(false)
    const [formData, setFormData] = useState({ full_name: '', department_id: '' })
    const [message, setMessage] = useState({ type: '', text: '' })
    
    // Données cours et documents
    const [cours, setCours] = useState<Cours[]>([])
    const [documentsRecents, setDocumentsRecents] = useState<Document[]>([])

    useEffect(() => {
        loadUserData()
        loadDepartments()
    }, [])

    useEffect(() => {
        if (user) {
            loadCoursData()
            loadDocumentsRecents()
        }
    }, [user])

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
                department:departments(*, faculty:faculties(*)),
                filiere:filieres(*, department:departments(*, faculty:faculties(*)))
            `)
            .eq('id', session.id)
            .single()

        if (userData) {
            setUser(userData as UserData)
            setFormData({
                full_name: userData.full_name || '',
                department_id: userData.department_id || ''
            })
        }
        setLoading(false)
    }

    const loadDepartments = async () => {
        const { data } = await supabase
            .from('departments')
            .select('*')
        if (data) setDepartments(data)
    }

    const loadCoursData = async () => {
        if (!user) return

        let query = supabase
            .from('cours')
            .select(`
                *,
                teacher:users!cours_user_id_fkey(id, full_name, email)
            `)

        if (user.role === 'student') {
            const conditions = []
            if (user.promotion) conditions.push(`promotion.eq.${user.promotion}`)
            if (user.filiere_id) conditions.push(`filiere_id.eq.${user.filiere_id}`)
            else if (user.department_id) conditions.push(`department_id.eq.${user.department_id}`)
            if (conditions.length > 0) query = query.or(conditions.join(','))
        } else if (user.role === 'teacher') {
            query = query.eq('user_id', user.id)
        }

        const { data: coursData } = await query.order('created_at', { ascending: false })

        if (coursData) {
            const coursWithCount = await Promise.all(
                coursData.map(async (c) => {
                    const { count } = await supabase
                        .from('documents')
                        .select('*', { count: 'exact', head: true })
                        .eq('cours_id', c.id)
                    return { ...c, documents_count: count || 0 }
                })
            )

            setCours(coursWithCount as Cours[])
        }
    }

    const loadDocumentsRecents = async () => {
        if (!user) return

        let coursIds: string[] = []
        
        if (user.role === 'student') {
            if (user.promotion) {
                const { data: promo } = await supabase
                    .from('cours')
                    .select('id')
                    .eq('promotion', user.promotion)
                if (promo) coursIds = promo.map(c => c.id)
            }
            
            if (user.filiere_id) {
                const { data: filiere } = await supabase
                    .from('cours')
                    .select('id')
                    .eq('filiere_id', user.filiere_id)
                if (filiere) coursIds = [...coursIds, ...filiere.map(c => c.id)]
            }
        } else if (user.role === 'teacher') {
            const { data: teacherCours } = await supabase
                .from('cours')
                .select('id')
                .eq('user_id', user.id)
            if (teacherCours) coursIds = teacherCours.map(c => c.id)
        }

        if (coursIds.length > 0) {
            const { data: docs } = await supabase
                .from('documents')
                .select('*')
                .in('cours_id', coursIds)
                .order('created_at', { ascending: false })
                .limit(5)
            
            if (docs) setDocumentsRecents(docs)
        }
    }

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file || !user) return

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
            setTimeout(() => setMessage({ type: '', text: '' }), 3000)
        } catch (error) {
            setMessage({ type: 'error', text: "Erreur lors de l'upload" })
        } finally {
            setUploading(false)
        }
    }

    const handleUpdateProfile = async () => {
        if (!user) return
        
        try {
            const { error } = await supabase
                .from('users')
                .update(formData)
                .eq('id', user.id)
            
            if (error) throw error
            
            await loadUserData()
            setEditMode(false)
            setMessage({ type: 'success', text: 'Profil mis à jour' })
            setTimeout(() => setMessage({ type: '', text: '' }), 3000)
        } catch (error) {
            setMessage({ type: 'error', text: 'Erreur lors de la mise à jour' })
        }
    }

    const formatFileSize = (bytes: number | null): string => {
        if (!bytes) return '0 B'
        const k = 1024
        const sizes = ['B', 'KB', 'MB', 'GB']
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    const formatDate = (dateString: string): string => {
        const date = new Date(dateString)
        const now = new Date()
        const diffTime = Math.abs(now.getTime() - date.getTime())
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        
        if (diffDays === 0) return "Aujourd'hui"
        if (diffDays === 1) return "Hier"
        if (diffDays < 7) return `Il y a ${diffDays} jours`
        return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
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
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
             

                {/* Message de notification */}
                {message.text && (
                    <div className={`mb-6 p-4 text-sm flex items-center gap-2 ${
                        message.type === 'success' 
                            ? 'bg-green-50 text-green-700 border border-green-200' 
                            : 'bg-red-50 text-red-700 border border-red-200'
                    }`}>
                        {message.type === 'success' ? <FiCheckCircle size={16} /> : <FiAlertCircle size={16} />}
                        {message.text}
                    </div>
                )}

                {/* Bouton Réviser avec Assistant - Bien visible */}
                <Link
                    href="/student/assistant"
                    className="block w-full mb-8 p-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                                <BsRobot size={32} className="text-white" />
                            </div>
                            <div className="text-left">
                                <h2 className="text-xl font-semibold mb-1">
                                    Réviser avec l'Assistant IA
                                </h2>
                                <p className="text-purple-100 text-sm">
                                    Posez vos questions, générez des quiz et améliorez votre compréhension des cours
                                </p>
                            </div>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                            <FiZap size={16} />
                            <span className="font-medium">Commencer</span>
                        </div>
                    </div>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Colonne gauche - Profil */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Carte profil */}
                        <div className="bg-white border border-gray-200 p-6">
                            <div className="flex flex-col items-center">
                                <div className="relative group">
                                    <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center overflow-hidden">
                                        {user?.profile_image ? (
                                            <img 
                                                src={user.profile_image} 
                                                alt="Profile" 
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <FiUser size={40} className="text-gray-400" />
                                        )}
                                    </div>
                                    <label className="absolute bottom-0 right-0 p-1.5 bg-white border border-gray-200 rounded-full cursor-pointer hover:bg-gray-50 transition-colors shadow-sm">
                                        <FiCamera size={14} className="text-gray-600" />
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            disabled={uploading}
                                            className="hidden"
                                        />
                                    </label>
                                </div>
                                
                                {uploading && (
                                    <p className="text-xs text-gray-500 mt-2">Upload en cours...</p>
                                )}

                                {editMode ? (
                                    <div className="w-full mt-4 space-y-3">
                                        <input
                                            type="text"
                                            value={formData.full_name}
                                            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                            className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
                                            placeholder="Nom complet"
                                        />
                                        <select
                                            value={formData.department_id}
                                            onChange={(e) => setFormData({ ...formData, department_id: e.target.value })}
                                            className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
                                        >
                                            <option value="">Sélectionner un département</option>
                                            {departments.map((d: any) => (
                                                <option key={d.id} value={d.id}>{d.name}</option>
                                            ))}
                                        </select>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleUpdateProfile}
                                                className="flex-1 px-3 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors flex items-center justify-center gap-1"
                                            >
                                                <FiSave size={14} />
                                                Enregistrer
                                            </button>
                                            <button
                                                onClick={() => setEditMode(false)}
                                                className="px-3 py-2 text-sm border border-gray-300 hover:border-black transition-colors"
                                            >
                                                <FiX size={14} />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="text-lg font-medium text-gray-900 mt-3">
                                            {user?.full_name || 'Sans nom'}
                                        </h2>
                                        <p className="text-sm text-gray-500">{user?.email}</p>
                                        <button
                                            onClick={() => setEditMode(true)}
                                            className="mt-3 text-xs text-gray-500 hover:text-black flex items-center gap-1 transition-colors"
                                        >
                                            <FiEdit2 size={12} />
                                            Modifier le profil
                                        </button>
                                    </>
                                )}
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                                <div className="flex items-center gap-3 text-sm">
                                    <PiGraduationCapLight size={16} className="text-gray-400" />
                                    <span className="text-gray-600">
                                        {user?.role === 'student' 
                                            ? user?.promotion || 'Promotion non définie'
                                            : user?.role === 'teacher' 
                                                ? 'Enseignant'
                                                : 'Administrateur'
                                        }
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <BsBuilding size={16} className="text-gray-400" />
                                    <span className="text-gray-600">
                                        {user?.department?.name || 'Département non défini'}
                                    </span>
                                </div>
                                {user?.department?.faculty && (
                                    <div className="flex items-center gap-3 text-sm">
                                        <FiAward size={16} className="text-gray-400" />
                                        <span className="text-gray-600">
                                            {user.department.faculty.name}
                                        </span>
                                    </div>
                                )}
                                {user?.filiere && (
                                    <div className="flex items-center gap-3 text-sm">
                                        <BsLayers size={16} className="text-gray-400" />
                                        <span className="text-gray-600">
                                            {user.filiere.name}
                                        </span>
                                    </div>
                                )}
                                <div className="flex items-center gap-3 text-sm">
                                    <FiCalendar size={16} className="text-gray-400" />
                                    <span className="text-gray-600">
                                        Membre depuis {new Date(user?.created_at || '').toLocaleDateString('fr-FR', { 
                                            month: 'long', 
                                            year: 'numeric' 
                                        })}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Colonne droite - Cours et Documents */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Liste des cours */}
                        <div className="bg-white border border-gray-200">
                            <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-700">Mes cours</h3>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                        {cours.length} cours disponible(s)
                                    </p>
                                </div>
                            
                            </div>
                            <div className="divide-y divide-gray-100">
                                {cours.length === 0 ? (
                                    <div className="p-8 text-center">
                                        <FiBookOpen size={32} className="mx-auto text-gray-300 mb-3" />
                                        <p className="text-gray-500 text-sm">Aucun cours disponible</p>
                                    </div>
                                ) : (
                                    cours.map((cours) => (
                                        <Link 
                                            key={cours.id} 
                                            href={`/cours/${cours.id}`}
                                            className="block p-4 hover:bg-gray-50/50 transition-colors"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h4 className="text-sm font-medium text-gray-900">
                                                            {cours.titre}
                                                        </h4>
                                                        {cours.promotion && (
                                                            <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600">
                                                                {cours.promotion}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {cours.description && (
                                                        <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                                                            {cours.description}
                                                        </p>
                                                    )}
                                                    <div className="flex items-center gap-4 text-xs text-gray-400">
                                                        {cours.teacher && (
                                                            <span className="flex items-center gap-1">
                                                                <FiUser size={10} />
                                                                {cours.teacher.full_name || cours.teacher.email}
                                                            </span>
                                                        )}
                                                        <span className="flex items-center gap-1">
                                                            <FiFile size={10} />
                                                            {cours.documents_count || 0} document(s)
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <FiClock size={10} />
                                                            {formatDate(cours.updated_at)}
                                                        </span>
                                                    </div>
                                                </div>
                                                <FiChevronRight size={16} className="text-gray-300" />
                                            </div>
                                        </Link>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Documents récents */}
                        <div className="bg-white border border-gray-200">
                            <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-700">Documents récents</h3>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                        Derniers documents ajoutés à vos cours
                                    </p>
                                </div>
                               
                            </div>
                            <div className="divide-y divide-gray-100">
                                {documentsRecents.length === 0 ? (
                                    <div className="p-8 text-center">
                                        <FiFile size={32} className="mx-auto text-gray-300 mb-3" />
                                        <p className="text-gray-500 text-sm">Aucun document récent</p>
                                    </div>
                                ) : (
                                    documentsRecents.map((doc) => {
                                        const { icon: IconComponent, color, bg, border } = getFileIcon(doc.file_type, doc.file_name)
                                        return (
                                            <div key={doc.id} className="p-4 hover:bg-gray-50/50 transition-colors">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-start gap-3">
                                                        <div className={`p-2 ${bg} border ${border}`}>
                                                            <IconComponent size={18} className={color} />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium text-gray-900">
                                                                {doc.file_name}
                                                            </p>
                                                            <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                                                                <span>{formatFileSize(doc.size)}</span>
                                                                <span>{formatDate(doc.created_at)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <button 
                                                            onClick={() => window.open(doc.file_path, '_blank')}
                                                            className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors border border-transparent hover:border-gray-300"
                                                            title="Voir"
                                                        >
                                                            <FiEye size={14} />
                                                        </button>
                                                        <a 
                                                            href={doc.file_path} 
                                                            download={doc.file_name}
                                                            className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors border border-transparent hover:border-gray-300"
                                                            title="Télécharger"
                                                        >
                                                            <FiDownload size={14} />
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}