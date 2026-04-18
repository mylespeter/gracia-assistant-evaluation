// app/admin/cours/AdminCoursClient.tsx
'use client'

import { useState, useMemo } from 'react'
import AdminNav from '@/components/admin/AdminNav'
import { 
  Search, 
  Filter, 
  BookOpen, 
  Calendar, 
  FileText,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Building2,
  GraduationCap,
  Layers,
  X,
  ArrowUpDown,
  Grid,
  List,
  Database
} from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

// Types
interface AdminUser {
  id: string
  full_name: string | null
  email: string
  role: 'admin' | 'teacher' | 'student'
  profile_image: string | null
  created_at: string
  credit?: number
  matricule?: string | null
  promotion?: string | null
  department_id?: string | null
}

interface CoursUser {
  id: string
  full_name: string | null
  email: string
  role: 'admin' | 'teacher' | 'student'
  profile_image: string | null
  department?: {
    id: string
    name: string
    faculty?: {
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
  type_cours: string | null
  model_preference: string | null
  faculty_id: string | null
  department_id: string | null
  filiere_id: string | null
  user_id: string
  user?: CoursUser
  faculty?: {
    id: string
    name: string
  } | null
  department?: {
    id: string
    name: string
  } | null
  filiere?: {
    id: string
    name: string
  } | null
  documents_count?: number
  chunks_count?: number
  cours_notes?: {
    note: string
  } | null
}

interface Faculty {
  id: string
  name: string
}

interface Department {
  id: string
  name: string
  faculty_id: string
}

interface Filiere {
  id: string
  name: string
  department_id: string
}

// Types de cours disponibles
const COURS_TYPES = [
  { value: 'theorique', label: 'Théorique', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { value: 'mathematique', label: 'Mathématique', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { value: 'pratique', label: 'Pratique', color: 'bg-green-100 text-green-700 border-green-200' },
  { value: 'methodologique', label: 'Méthodologique', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { value: 'applique', label: 'Appliqué', color: 'bg-red-100 text-red-700 border-red-200' }
]

// Promotions disponibles
const PROMOTIONS = ['L1', 'L2', 'L3', 'L4']

// Modèles disponibles
const MODELS = [
  { value: 'deepseek/deepseek-chat', label: 'DeepSeek Chat' },
  { value: 'openai/gpt-4', label: 'GPT-4' },
  { value: 'openai/gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
  { value: 'anthropic/claude-3', label: 'Claude 3' }
]

// Fonction utilitaire pour les initiales
function getInitials(name: string | null | undefined): string {
  if (!name) return '?'
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

// Composant pour le badge de type de cours
function CoursTypeBadge({ type }: { type: string | null }) {
  const typeInfo = COURS_TYPES.find(t => t.value === type) || COURS_TYPES[0]
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border  ${typeInfo.color}`}>
      {typeInfo.label}
    </span>
  )
}

// Composant pour le badge de promotion
function PromotionBadge({ promotion }: { promotion: string | null }) {
  if (!promotion) return null
  const colors: Record<string, string> = {
    'L1': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'L2': 'bg-blue-100 text-blue-700 border-blue-200',
    'L3': 'bg-purple-100 text-purple-700 border-purple-200',
    'L4': 'bg-amber-100 text-amber-700 border-amber-200'
  }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border  ${colors[promotion] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
      <GraduationCap size={12} />
      {promotion}
    </span>
  )
}

// Composant pour la carte de cours (vue grille)
function CoursCard({ cours, onView, onEdit, onDelete }: { 
  cours: Cours
  onView: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="bg-white border border-gray-200 -lg hover:shadow-md transition-shadow">
      <div className="p-4">
        {/* En-tête */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate">{cours.titre}</h3>
            <div className="flex items-center gap-2 mt-1">
              <CoursTypeBadge type={cours.type_cours} />
              {cours.promotion && <PromotionBadge promotion={cours.promotion} />}
            </div>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 hover:bg-gray-100  transition-colors"
            >
              <MoreVertical size={16} className="text-gray-400" />
            </button>
            {showMenu && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 mt-1 w-36 bg-white border border-gray-200 -lg shadow-lg z-20">
                  <button
                    onClick={() => { onView(cours.id); setShowMenu(false) }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 transition-colors"
                  >
                    <Eye size={14} /> Voir
                  </button>
                  <button
                    onClick={() => { onEdit(cours.id); setShowMenu(false) }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 transition-colors"
                  >
                    <Edit size={14} /> Modifier
                  </button>
                  <button
                    onClick={() => { onDelete(cours.id); setShowMenu(false) }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-2 transition-colors"
                  >
                    <Trash2 size={14} /> Supprimer
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Description */}
        {cours.description && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {cours.description}
          </p>
        )}

        {/* Informations */}
        <div className="space-y-2 mb-3">
          {/* Professeur */}
          <div className="flex items-center gap-2 text-sm">
            <div className="w-6 h-6 -full bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-medium text-gray-600">
                {getInitials(cours.user?.full_name)}
              </span>
            </div>
            <span className="text-gray-700 truncate">{cours.user?.full_name || 'Inconnu'}</span>
          </div>

          {/* Faculté/Département */}
          {(cours.faculty || cours.department) && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Building2 size={12} />
              <span className="truncate">
                {cours.faculty?.name}
                {cours.faculty && cours.department && ' • '}
                {cours.department?.name}
              </span>
            </div>
          )}

          {/* Filière */}
          {cours.filiere && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Layers size={12} />
              <span className="truncate">{cours.filiere.name}</span>
            </div>
          )}
        </div>

        {/* Statistiques */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <FileText size={12} />
              <span>{cours.documents_count || 0} docs</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Database size={12} />
              <span>{cours.chunks_count || 0} chunks</span>
            </div>
          </div>
          <div className="text-xs text-gray-400">
            {format(new Date(cours.created_at), 'dd/MM/yyyy')}
          </div>
        </div>
      </div>
    </div>
  )
}

// Composant pour la ligne de cours (vue liste)
function CoursRow({ cours, onView, onEdit, onDelete }: { 
  cours: Cours
  onView: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <tr className="hover:bg-gray-50/50 transition-colors">
      <td className="px-4 py-3">
        <div>
          <div className="font-medium text-gray-900">{cours.titre}</div>
          {cours.description && (
            <div className="text-xs text-gray-500 line-clamp-1 mt-0.5">
              {cours.description}
            </div>
          )}
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 -full bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-medium text-gray-600">
              {getInitials(cours.user?.full_name)}
            </span>
          </div>
          <span className="text-sm text-gray-700">{cours.user?.full_name || 'Inconnu'}</span>
        </div>
      </td>
      <td className="px-4 py-3">
        <CoursTypeBadge type={cours.type_cours} />
      </td>
      <td className="px-4 py-3">
        {cours.promotion ? (
          <PromotionBadge promotion={cours.promotion} />
        ) : (
          <span className="text-sm text-gray-400">-</span>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="text-sm text-gray-600">
          {cours.faculty?.name && (
            <div className="flex items-center gap-1">
              <Building2 size={12} className="text-gray-400" />
              <span>{cours.faculty.name}</span>
            </div>
          )}
          {cours.department?.name && (
            <div className="text-xs text-gray-500 mt-0.5">{cours.department.name}</div>
          )}
          {!cours.faculty?.name && !cours.department?.name && (
            <span className="text-gray-400">-</span>
          )}
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <FileText size={14} className="text-gray-400" />
            <span>{cours.documents_count || 0}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Database size={14} className="text-gray-400" />
            <span>{cours.chunks_count || 0}</span>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="text-sm text-gray-500">
          {format(new Date(cours.updated_at), 'dd/MM/yyyy')}
        </div>
      </td>
      <td className="px-4 py-3 text-right">
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 hover:bg-gray-100  transition-colors"
          >
            <MoreVertical size={16} className="text-gray-400" />
          </button>
          {showMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 mt-1 w-36 bg-white border border-gray-200 -lg shadow-lg z-20">
                <button
                  onClick={() => { onView(cours.id); setShowMenu(false) }}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 transition-colors"
                >
                  <Eye size={14} /> Voir
                </button>
                <button
                  onClick={() => { onEdit(cours.id); setShowMenu(false) }}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 transition-colors"
                >
                  <Edit size={14} /> Modifier
                </button>
                <button
                  onClick={() => { onDelete(cours.id); setShowMenu(false) }}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-2 transition-colors"
                >
                  <Trash2 size={14} /> Supprimer
                </button>
              </div>
            </>
          )}
        </div>
      </td>
    </tr>
  )
}

// Composant pour les filtres
function FilterPanel({ 
  isOpen, 
  onClose,
  filters,
  onFilterChange,
  onClearFilters,
  faculties,
  departments,
  filieres
}: { 
  isOpen: boolean
  onClose: () => void
  filters: any
  onFilterChange: (key: string, value: any) => void
  onClearFilters: () => void
  faculties: Faculty[]
  departments: Department[]
  filieres: Filiere[]
}) {
  const [localFilters, setLocalFilters] = useState(filters)
  
  const activeFiltersCount = Object.values(filters).filter(v => v !== '' && v !== null).length

  const handleApply = () => {
    Object.entries(localFilters).forEach(([key, value]) => {
      onFilterChange(key, value)
    })
    onClose()
  }

  const handleClear = () => {
    setLocalFilters({
      search: '',
      type_cours: '',
      promotion: '',
      faculty_id: '',
      department_id: '',
      filiere_id: '',
      model_preference: '',
      has_documents: ''
    })
    onClearFilters()
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl z-50 overflow-y-auto">
        <div className="p-4 border-b border-gray-200 bg-gray-50/50">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-900">Filtres</h3>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-200  transition-colors"
            >
              <X size={16} />
            </button>
          </div>
          {activeFiltersCount > 0 && (
            <p className="text-xs text-gray-500 mt-1">{activeFiltersCount} filtre(s) actif(s)</p>
          )}
        </div>

        <div className="p-4 space-y-4">
          {/* Type de cours */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Type de cours
            </label>
            <select
              value={localFilters.type_cours}
              onChange={(e) => setLocalFilters({ ...localFilters, type_cours: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-200 -lg focus:outline-none focus:ring-2 focus:ring-black/5"
            >
              <option value="">Tous les types</option>
              {COURS_TYPES.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>

          {/* Promotion */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Promotion
            </label>
            <select
              value={localFilters.promotion}
              onChange={(e) => setLocalFilters({ ...localFilters, promotion: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-200 -lg focus:outline-none focus:ring-2 focus:ring-black/5"
            >
              <option value="">Toutes les promotions</option>
              {PROMOTIONS.map(promo => (
                <option key={promo} value={promo}>{promo}</option>
              ))}
            </select>
          </div>

          {/* Faculté */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Faculté
            </label>
            <select
              value={localFilters.faculty_id}
              onChange={(e) => {
                setLocalFilters({ 
                  ...localFilters, 
                  faculty_id: e.target.value,
                  department_id: '',
                  filiere_id: ''
                })
              }}
              className="w-full px-3 py-2 text-sm border border-gray-200 -lg focus:outline-none focus:ring-2 focus:ring-black/5"
            >
              <option value="">Toutes les facultés</option>
              {faculties.map(faculty => (
                <option key={faculty.id} value={faculty.id}>{faculty.name}</option>
              ))}
            </select>
          </div>

          {/* Département */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Département
            </label>
            <select
              value={localFilters.department_id}
              onChange={(e) => {
                setLocalFilters({ 
                  ...localFilters, 
                  department_id: e.target.value,
                  filiere_id: ''
                })
              }}
              className="w-full px-3 py-2 text-sm border border-gray-200 -lg focus:outline-none focus:ring-2 focus:ring-black/5"
              disabled={!localFilters.faculty_id}
            >
              <option value="">Tous les départements</option>
              {departments
                .filter(d => !localFilters.faculty_id || d.faculty_id === localFilters.faculty_id)
                .map(dept => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
            </select>
          </div>

          {/* Filière */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Filière
            </label>
            <select
              value={localFilters.filiere_id}
              onChange={(e) => setLocalFilters({ ...localFilters, filiere_id: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-200 -lg focus:outline-none focus:ring-2 focus:ring-black/5"
            >
              <option value="">Toutes les filières</option>
              {filieres
                .filter(f => !localFilters.department_id || f.department_id === localFilters.department_id)
                .map(filiere => (
                  <option key={filiere.id} value={filiere.id}>{filiere.name}</option>
                ))}
            </select>
          </div>

          {/* Modèle préféré */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Modèle IA
            </label>
            <select
              value={localFilters.model_preference}
              onChange={(e) => setLocalFilters({ ...localFilters, model_preference: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-200 -lg focus:outline-none focus:ring-2 focus:ring-black/5"
            >
              <option value="">Tous les modèles</option>
              {MODELS.map(model => (
                <option key={model.value} value={model.value}>{model.label}</option>
              ))}
            </select>
          </div>

          {/* Documents */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Documents
            </label>
            <select
              value={localFilters.has_documents}
              onChange={(e) => setLocalFilters({ ...localFilters, has_documents: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-200 -lg focus:outline-none focus:ring-2 focus:ring-black/5"
            >
              <option value="">Tous</option>
              <option value="true">Avec documents</option>
              <option value="false">Sans documents</option>
            </select>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50/50 flex gap-2">
          <button
            onClick={handleClear}
            className="flex-1 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 -lg transition-colors"
          >
            Effacer
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-3 py-2 text-sm bg-black text-white hover:bg-gray-800 -lg transition-colors"
          >
            Appliquer
          </button>
        </div>
      </div>
    </>
  )
}

// Composant principal
export default function AdminCoursClient({ 
  user,
  initialCours, 
  initialFaculties, 
  initialDepartments,
  initialFilieres
}: { 
  user: AdminUser
  initialCours: Cours[]
  initialFaculties: Faculty[]
  initialDepartments: Department[]
  initialFilieres: Filiere[]
}) {
  const [cours, setCours] = useState<Cours[]>(initialCours)
  const [faculties] = useState<Faculty[]>(initialFaculties)
  const [departments] = useState<Department[]>(initialDepartments)
  const [filieres] = useState<Filiere[]>(initialFilieres)
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    type_cours: '',
    promotion: '',
    faculty_id: '',
    department_id: '',
    filiere_id: '',
    model_preference: '',
    has_documents: ''
  })
  
  const [sortConfig, setSortConfig] = useState<{
    key: string
    direction: 'asc' | 'desc'
  }>({ key: 'created_at', direction: 'desc' })

  // Filtrer les cours
  const filteredCours = useMemo(() => {
    let result = [...cours]
    
    // Recherche textuelle
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter(c => 
        c.titre.toLowerCase().includes(term) ||
        c.description?.toLowerCase().includes(term) ||
        c.user?.full_name?.toLowerCase().includes(term) ||
        c.user?.email?.toLowerCase().includes(term)
      )
    }
    
    // Filtres
    if (filters.type_cours) {
      result = result.filter(c => c.type_cours === filters.type_cours)
    }
    if (filters.promotion) {
      result = result.filter(c => c.promotion === filters.promotion)
    }
    if (filters.faculty_id) {
      result = result.filter(c => c.faculty_id === filters.faculty_id)
    }
    if (filters.department_id) {
      result = result.filter(c => c.department_id === filters.department_id)
    }
    if (filters.filiere_id) {
      result = result.filter(c => c.filiere_id === filters.filiere_id)
    }
    if (filters.model_preference) {
      result = result.filter(c => c.model_preference === filters.model_preference)
    }
    if (filters.has_documents === 'true') {
      result = result.filter(c => (c.documents_count || 0) > 0)
    }
    if (filters.has_documents === 'false') {
      result = result.filter(c => (c.documents_count || 0) === 0)
    }
    
    // Tri
    result.sort((a, b) => {
      let aVal: any = a[sortConfig.key as keyof Cours]
      let bVal: any = b[sortConfig.key as keyof Cours]
      
      if (sortConfig.key === 'user') {
        aVal = a.user?.full_name || ''
        bVal = b.user?.full_name || ''
      } else if (sortConfig.key === 'faculty') {
        aVal = a.faculty?.name || ''
        bVal = b.faculty?.name || ''
      } else if (sortConfig.key === 'documents_count') {
        aVal = a.documents_count || 0
        bVal = b.documents_count || 0
      }
      
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
      return 0
    })
    
    return result
  }, [cours, searchTerm, filters, sortConfig])

  // Statistiques
  const stats = useMemo(() => {
    return {
      total: filteredCours.length,
      avecDocuments: filteredCours.filter(c => (c.documents_count || 0) > 0).length,
      parType: COURS_TYPES.reduce((acc, type) => {
        acc[type.value] = filteredCours.filter(c => c.type_cours === type.value).length
        return acc
      }, {} as Record<string, number>),
      parPromotion: PROMOTIONS.reduce((acc, promo) => {
        acc[promo] = filteredCours.filter(c => c.promotion === promo).length
        return acc
      }, {} as Record<string, number>)
    }
  }, [filteredCours])

  const handleSort = (key: string) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    })
  }

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleClearFilters = () => {
    setFilters({
      type_cours: '',
      promotion: '',
      faculty_id: '',
      department_id: '',
      filiere_id: '',
      model_preference: '',
      has_documents: ''
    })
    setSearchTerm('')
  }

  const handleView = (id: string) => {
    console.log('View course:', id)
    // Navigation vers la page de détail
  }

  const handleEdit = (id: string) => {
    console.log('Edit course:', id)
    // Navigation vers la page d'édition
  }

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
      console.log('Delete course:', id)
      // Logique de suppression
    }
  }

  const activeFiltersCount = Object.values(filters).filter(v => v !== '' && v !== null).length

  return (
    <div className="min-h-screen  bg-gray-50/50">
      <AdminNav  activeTab="cours" />
      
      <div className="p-6 max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-light tracking-wide">Cours</h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Gestion de tous les cours
              </p>
            </div>
            
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
          <div className="bg-white border border-gray-200 -lg p-3">
            <div className="text-2xl font-light text-gray-900">{stats.total}</div>
            <div className="text-xs text-gray-500">Total cours</div>
          </div>
          <div className="bg-white border border-gray-200 -lg p-3">
            <div className="text-2xl font-light text-gray-900">{stats.avecDocuments}</div>
            <div className="text-xs text-gray-500">Avec documents</div>
          </div>
          {COURS_TYPES.slice(0, 4).map(type => (
            <div key={type.value} className="bg-white border border-gray-200 -lg p-3">
              <div className="text-2xl font-light text-gray-900">{stats.parType[type.value] || 0}</div>
              <div className="text-xs text-gray-500">{type.label}</div>
            </div>
          ))}
        </div>

        {/* Barre de recherche et filtres */}
        <div className="bg-white border border-gray-200 -lg p-4 mb-6">
          <div className="flex items-center gap-3">
            {/* Recherche */}
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un cours, un professeur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 -lg focus:outline-none focus:ring-2 focus:ring-black/5"
              />
            </div>

            {/* Bouton filtres */}
            <button
              onClick={() => setShowFilters(true)}
              className={`px-4 py-2 text-sm border -lg transition-colors flex items-center gap-2 ${
                activeFiltersCount > 0 
                  ? 'bg-black text-white border-black' 
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Filter size={16} />
              Filtres
              {activeFiltersCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-white/20 -full text-xs">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Toggle vue */}
            <div className="flex items-center border border-gray-200 -lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-black text-white' 
                    : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-black text-white' 
                    : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>

          {/* Filtres actifs */}
          {activeFiltersCount > 0 && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
              <span className="text-xs text-gray-500">Filtres actifs :</span>
              <div className="flex flex-wrap gap-2">
                {filters.type_cours && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-xs ">
                    {COURS_TYPES.find(t => t.value === filters.type_cours)?.label}
                    <button
                      onClick={() => handleFilterChange('type_cours', '')}
                      className="hover:text-red-500"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}
                {filters.promotion && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-xs ">
                    {filters.promotion}
                    <button
                      onClick={() => handleFilterChange('promotion', '')}
                      className="hover:text-red-500"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}
                {filters.faculty_id && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-xs ">
                    {faculties.find(f => f.id === filters.faculty_id)?.name}
                    <button
                      onClick={() => handleFilterChange('faculty_id', '')}
                      className="hover:text-red-500"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}
                <button
                  onClick={handleClearFilters}
                  className="text-xs text-red-500 hover:text-red-700"
                >
                  Effacer tout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Résultats */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {filteredCours.length} cours trouvé{filteredCours.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Affichage grille */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCours.map(cours => (
              <CoursCard
                key={cours.id}
                cours={cours}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Affichage liste */}
        {viewMode === 'list' && (
          <div className="bg-white border border-gray-200 -lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50/50 border-b border-gray-200">
                <tr>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort('titre')}
                  >
                    <div className="flex items-center gap-1">
                      Titre
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort('user')}
                  >
                    <div className="flex items-center gap-1">
                      Professeur
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort('type_cours')}
                  >
                    <div className="flex items-center gap-1">
                      Type
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort('promotion')}
                  >
                    <div className="flex items-center gap-1">
                      Promotion
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort('faculty')}
                  >
                    <div className="flex items-center gap-1">
                      Faculté/Département
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort('documents_count')}
                  >
                    <div className="flex items-center gap-1">
                      Docs/Chunks
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-700"
                    onClick={() => handleSort('updated_at')}
                  >
                    <div className="flex items-center gap-1">
                      Mise à jour
                      <ArrowUpDown size={12} />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCours.map(cours => (
                  <CoursRow
                    key={cours.id}
                    cours={cours}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Message si aucun résultat */}
        {filteredCours.length === 0 && (
          <div className="text-center py-12">
            <BookOpen size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">Aucun cours trouvé</h3>
            <p className="text-sm text-gray-500">
              Aucun cours ne correspond à vos critères de recherche.
            </p>
            {(searchTerm || activeFiltersCount > 0) && (
              <button
                onClick={handleClearFilters}
                className="mt-4 px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 -lg transition-colors"
              >
                Effacer les filtres
              </button>
            )}
          </div>
        )}

        {/* Panneau de filtres */}
        <FilterPanel
          isOpen={showFilters}
          onClose={() => setShowFilters(false)}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          faculties={faculties}
          departments={departments}
          filieres={filieres}
        />
      </div>
    </div>
  )
}