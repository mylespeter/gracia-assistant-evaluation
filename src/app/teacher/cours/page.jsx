// app/teacher/cours/page.jsx
export const dynamic = 'force-dynamic'

// app/teacher/cours/page.jsx
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth-actions'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import Image from 'next/image'
import DeleteCoursButton from './DeleteCoursButton'
import { 
  FiBook, 
  FiFile, 
  FiFileText, 
  FiPlus,
  FiLayers,
  FiUsers,
  FiCalendar,
  FiChevronRight,
  FiGrid,
  FiList,
  FiFolder,
  FiMessageCircle,
  FiBarChart2,
  FiClock,
  FiActivity,
  FiMoreVertical,
  FiExternalLink
} from 'react-icons/fi'
import { 
  BsFileEarmarkPdf, 
  BsFileEarmarkWord, 
  BsFileEarmarkExcel, 
  BsFileEarmarkZip,
  BsFileEarmarkImage,
  BsFileEarmarkPlay 
} from 'react-icons/bs'
import { PiMicrosoftPowerpointLogoLight, PiFilePdfLight, PiMicrosoftWordLogoFill } from "react-icons/pi"
import { RiFileExcel2Line } from "react-icons/ri"

// Configuration des modèles avec leurs logos
const MODEL_CONFIG = {
  'deepseek/deepseek-chat': { name: 'DeepSeek', logo: '/models/deepseek.png' },
  'anthropic/claude-3-haiku': { name: 'Claude', logo: '/models/claude.svg' },
  'openai/gpt-4o': { name: 'GPT-4o', logo: '/models/chatgpt.png' },
  'google/gemini-2.5-flash': { name: 'Gemini', logo: '/models/gemini.jpg' },
  'meta-llama/llama-3.3-70b-instruct': { name: 'Llama', logo: '/models/llama.jpg' },
  'qwen/qwen-2.5-72b-instruct': { name: 'Qwen', logo: '/models/qwen.png' },
}

// Mapping des types MIME vers icônes
const FILE_ICON_MAP = {
  'application/pdf': { icon: PiFilePdfLight, color: 'text-red-600', bg: 'bg-red-50' },
  'application/msword': { icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { 
    icon: PiMicrosoftWordLogoFill, color: 'text-blue-600', bg: 'bg-blue-50' 
  },
  'application/vnd.ms-excel': { icon: RiFileExcel2Line, color: 'text-green-600', bg: 'bg-green-50' },
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { 
    icon: RiFileExcel2Line, color: 'text-green-600', bg: 'bg-green-50' 
  },
  'application/vnd.ms-powerpoint': { icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50' },
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': { 
    icon: PiMicrosoftPowerpointLogoLight, color: 'text-orange-600', bg: 'bg-orange-50' 
  },
  'image/jpeg': { icon: BsFileEarmarkImage, color: 'text-purple-600', bg: 'bg-purple-50' },
  'image/png': { icon: BsFileEarmarkImage, color: 'text-purple-600', bg: 'bg-purple-50' },
  'image/gif': { icon: BsFileEarmarkImage, color: 'text-purple-600', bg: 'bg-purple-50' },
  'application/zip': { icon: BsFileEarmarkZip, color: 'text-amber-600', bg: 'bg-amber-50' },
  'application/x-rar-compressed': { icon: BsFileEarmarkZip, color: 'text-amber-600', bg: 'bg-amber-50' },
  'video/mp4': { icon: BsFileEarmarkPlay, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  'text/plain': { icon: FiFileText, color: 'text-gray-600', bg: 'bg-gray-50' },
}

const DEFAULT_ICON = { icon: FiFile, color: 'text-gray-400', bg: 'bg-gray-50' }
const PROMOTION_LABELS = {
  'L1': 'Licence 1',
  'L2': 'Licence 2',
  'L3': 'Licence 3',
  'L4': 'Licence 4',
  'M1': 'Master 1',
  'M2': 'Master 2'
}

function getFileIcon(fileType) {
  return FILE_ICON_MAP[fileType] || DEFAULT_ICON
}

async function getCoursWithDetails(teacherId) {
  const { data: coursList, error } = await supabase
    .from('cours')
    .select(`
      *,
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
    .eq('user_id', teacherId)
    .order('created_at', { ascending: false })

  if (error || !coursList) {
    return { coursList: [], documentsByCours: {} }
  }

  const documentsByCours = {}
  
  await Promise.all(
    coursList.map(async (cours) => {
      const { data: docs } = await supabase
        .from('documents')
        .select('file_name, file_type, size')
        .eq('cours_id', cours.id)
        .order('created_at', { ascending: false })

      documentsByCours[cours.id] = docs || []
    })
  )

  return { coursList, documentsByCours }
}

// Composant Stats Cards modernisé
function EnhancedStatsCards({ coursCount, totalDocuments, lastActivityDate, formatDate }) {
  return (
    <div className="space-y-4 mb-6">
      {/* Première ligne - Cartes principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white border border-gray-200 p-4 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light">{coursCount}</div>
            <FiBook size={20} className="text-gray-400" />
          </div>
          <div className="text-xs text-gray-500 mt-1">Total des cours</div>
        </div>
        
        <div className="bg-emerald-50 border border-emerald-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-emerald-700">{totalDocuments}</div>
            <FiFile size={20} className="text-emerald-400" />
          </div>
          <div className="text-xs text-emerald-600 mt-1">Documents uploadés</div>
        </div>
        
        <div className="bg-purple-50 border border-purple-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-purple-700">
              {lastActivityDate ? formatDate(lastActivityDate) : '—'}
            </div>
            <FiActivity size={20} className="text-purple-400" />
          </div>
          <div className="text-xs text-purple-600 mt-1">Dernière activité</div>
        </div>
      </div>

      {/* Deuxième ligne - Informations complémentaires */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gray-50/50 border border-gray-100 p-3">
          <div className="text-xl font-light text-gray-700">{coursCount}</div>
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <FiBook size={12} /> Cours actifs
          </div>
        </div>
        <div className="bg-blue-50/50 border border-blue-100 p-3">
          <div className="text-xl font-light text-blue-700">
            {totalDocuments > 0 ? Math.round(totalDocuments / coursCount * 10) / 10 : 0}
          </div>
          <div className="text-xs text-blue-600 flex items-center gap-1">
            <FiFile size={12} /> Docs par cours
          </div>
        </div>
        <div className="bg-indigo-50/50 border border-indigo-100 p-3">
          <div className="text-xl font-light text-indigo-700">
            {coursCount > 0 ? '📚' : '—'}
          </div>
          <div className="text-xs text-indigo-600 flex items-center gap-1">
            <FiLayers size={12} /> Cours disponibles
          </div>
        </div>
        <div className="bg-amber-50/50 border border-amber-100 p-3">
          <div className="text-xl font-light text-amber-700">✓</div>
          <div className="text-xs text-amber-600 flex items-center gap-1">
            <FiClock size={12} /> Prêt à utiliser
          </div>
        </div>
      </div>
    </div>
  )
}

export default async function CoursPage({ searchParams }) {
  const session = await getSession()
  
  if (!session || session.role !== 'teacher') {
    redirect('/auth/login')
  }

  const { coursList, documentsByCours } = await getCoursWithDetails(session.id)
  const coursCount = coursList?.length || 0
  
  const params = await searchParams
  const viewMode = params?.view || 'grid'

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const totalDocuments = Object.values(documentsByCours).reduce((acc, docs) => acc + docs.length, 0)
  const lastActivityDate = coursList[0]?.created_at || null

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-2xl font-light tracking-wide text-gray-900">
                Mes cours
                {coursCount > 0 && (
                  <span className="ml-3 text-base font-normal text-gray-500">
                    {coursCount} cours
                  </span>
                )}
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Gérez vos cours et leurs ressources pédagogiques
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {coursCount > 0 && (
                <div className="flex items-center border border-gray-300 bg-white overflow-hidden">
                  <Link
                    href="/teacher/cours?view=grid"
                    className={`p-2.5 transition-all duration-200 ${
                      viewMode === 'grid' 
                        ? 'bg-black text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    title="Vue grille"
                  >
                    <FiGrid size={18} />
                  </Link>
                  <Link
                    href="/teacher/cours?view=list"
                    className={`p-2.5 transition-all duration-200 ${
                      viewMode === 'list' 
                        ? 'bg-black text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    title="Vue liste"
                  >
                    <FiList size={18} />
                  </Link>
                </div>
              )}
              
              <Link
                href="/teacher/cours/create"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-black text-white text-sm font-medium hover:bg-gray-800 transition-all duration-200"
              >
                <FiPlus size={18} />
                Nouveau cours
              </Link>
            </div>
          </div>

          {/* Stats Cards modernisées */}
          {coursCount > 0 && (
            <EnhancedStatsCards 
              coursCount={coursCount}
              totalDocuments={totalDocuments}
              lastActivityDate={lastActivityDate}
              formatDate={formatDate}
            />
          )}
        </div>

        {/* Content */}
        {coursCount === 0 ? (
          // Empty state
          <div className="bg-white border border-gray-200 p-16">
            <div className="max-w-md mx-auto text-center">
              <div className="w-20 h-20 bg-gray-100 flex items-center justify-center mx-auto mb-6 border border-gray-200">
                <FiBook className="text-gray-400" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Aucun cours créé
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Commencez par créer votre premier cours pour ajouter des documents et utiliser l'AI Tutor
              </p>
              <Link
                href="/teacher/cours/create"
                className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white text-sm font-medium hover:bg-gray-800 transition-all duration-200"
              >
                Créer mon premier cours
                <FiChevronRight size={16} />
              </Link>
            </div>
          </div>
        ) : viewMode === 'list' ? (
          // Vue liste - MODIFIÉE : ajout du modèle et flex pour faculté/département
          <div className="bg-white border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Cours
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Promotion
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Faculté/Département
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Modèle IA
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Documents
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {coursList.map((cours) => {
                    const coursDocs = documentsByCours[cours.id] || []
                    const hasDocs = coursDocs.length > 0
                    const modelInfo = MODEL_CONFIG[cours.model_preference] || MODEL_CONFIG['deepseek/deepseek-chat']
                    
                    return (
                      <tr key={cours.id} className="hover:bg-gray-50 transition-colors duration-150">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-50 flex items-center justify-center flex-shrink-0 border border-blue-100">
                              <FiBook className="text-blue-600" size={20} />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-sm font-medium text-gray-900 truncate">
                                {cours.titre}
                              </h3>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium bg-black text-white">
                            {PROMOTION_LABELS[cours.promotion] || cours.promotion}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {/* MODIFIÉ : Flex layout pour faculté/département/filière */}
                          <div className="flex flex-wrap items-center gap-2">
                            {cours.faculty && (
                              <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 border border-gray-200 text-xs">
                                <FiLayers size={10} className="text-gray-500" />
                                <span className="text-gray-700">{cours.faculty.name}</span>
                              </div>
                            )}
                            {cours.department && (
                              <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 border border-gray-200 text-xs">
                                <FiUsers size={10} className="text-gray-500" />
                                <span className="text-gray-700">{cours.department.name}</span>
                              </div>
                            )}
                            {cours.filiere && (
                              <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 border border-gray-200 text-xs">
                                <FiBook size={10} className="text-gray-500" />
                                <span className="text-gray-700">{cours.filiere.name}</span>
                              </div>
                            )}
                          </div>
                        </td>
                        {/* AJOUTÉ : Colonne Modèle IA */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Image 
                              src={modelInfo.logo} 
                              alt={modelInfo.name}
                              width={16}
                              height={16}
                              className="object-contain"
                            />
                            <span className="text-xs text-gray-600">{modelInfo.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {hasDocs ? (
                            <div>
                              <div className="flex items-center gap-1">
                                {coursDocs.slice(0, 3).map((doc, idx) => {
                                  const { icon: Icon, color, bg } = getFileIcon(doc.file_type)
                                  return (
                                    <div
                                      key={idx}
                                      className={`w-7 h-7 ${bg} flex items-center justify-center border border-gray-200`}
                                      title={doc.file_name}
                                    >
                                      <Icon className={color} size={14} />
                                    </div>
                                  )
                                })}
                                {coursDocs.length > 3 && (
                                  <span className="text-xs font-medium text-gray-600 ml-1">
                                    +{coursDocs.length - 3}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mt-1.5">
                                {coursDocs.length} document{coursDocs.length !== 1 ? 's' : ''}
                              </p>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">Aucun document</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs text-gray-600">
                            {formatDate(cours.created_at)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-1">
                            <Link
                              href={`/teacher/cours/${cours.id}/documents`}
                              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-150"
                              title="Documents"
                            >
                              <FiFolder size={18} />
                            </Link>
                            <Link
                              href={`/teacher/cours/${cours.id}/chat`}
                              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-150"
                              title="AI Tutor"
                            >
                              <FiMessageCircle size={18} />
                            </Link>
                            <DeleteCoursButton coursId={cours.id} />
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          // Vue grille
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursList.map((cours) => {
              const coursDocs = documentsByCours[cours.id] || []
              const hasDocs = coursDocs.length > 0
              const recentDocs = coursDocs.slice(0, 3)
              const remainingDocs = coursDocs.length - 3
              const modelInfo = MODEL_CONFIG[cours.model_preference] || MODEL_CONFIG['deepseek/deepseek-chat']
              
              return (
                <div 
                  key={cours.id} 
                  className="group bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200"
                >
                  <div className="p-5">
                    {/* Header avec titre et modèle */}
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-base font-semibold text-gray-900 line-clamp-2 flex-1 pr-2">
                        {cours.titre}
                      </h3>
                      <DeleteCoursButton coursId={cours.id} />
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-black text-white">
                        {PROMOTION_LABELS[cours.promotion] || cours.promotion}
                      </span>
                      {cours.faculty && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                          <FiLayers size={10} />
                          <span className="truncate max-w-[120px]">{cours.faculty.name}</span>
                        </span>
                      )}
                    </div>

                    {/* Infos département/filière - MODIFIÉ : Flex layout */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                      {cours.department && (
                        <div className="flex items-center gap-1 px-2 py-0.5 bg-gray-50 border border-gray-100 text-xs text-gray-600">
                          <FiUsers size={10} className="text-gray-400 flex-shrink-0" />
                          <span className="truncate">{cours.department.name}</span>
                        </div>
                      )}
                      {cours.filiere && (
                        <div className="flex items-center gap-1 px-2 py-0.5 bg-gray-50 border border-gray-100 text-xs text-gray-600">
                          <FiBook size={10} className="text-gray-400 flex-shrink-0" />
                          <span className="truncate">{cours.filiere.name}</span>
                        </div>
                      )}
                    </div>

                    {/* Modèle IA et Date sur la même ligne */}
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <Image 
                          src={modelInfo.logo} 
                          alt={modelInfo.name}
                          width={16}
                          height={16}
                          className="object-contain"
                        />
                        <span className="text-xs text-gray-600">{modelInfo.name}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <FiCalendar size={12} />
                        <span>{formatDate(cours.created_at)}</span>
                      </div>
                    </div>

                    {/* Documents Preview */}
                    {hasDocs ? (
                      <div className="mb-4">
                        <div className="flex items-center gap-1.5">
                          {recentDocs.map((doc, idx) => {
                            const { icon: Icon, color, bg } = getFileIcon(doc.file_type)
                            return (
                              <div
                                key={idx}
                                className={`w-8 h-8 ${bg} flex items-center justify-center border border-gray-200`}
                                title={doc.file_name}
                              >
                                <Icon className={color} size={16} />
                              </div>
                            )
                          })}
                          {remainingDocs > 0 && (
                            <div className="w-8 h-8 bg-gray-50 flex items-center justify-center text-xs font-medium text-gray-600 border border-gray-200">
                              +{remainingDocs}
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          {coursDocs.length} document{coursDocs.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    ) : (
                      <div className="mb-4 p-3 bg-gray-50 text-center border border-gray-100">
                        <p className="text-xs text-gray-500">Aucun document</p>
                      </div>
                    )}

                    {/* Actions - Design simplifié */}
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/teacher/cours/${cours.id}/documents`}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-colors duration-150"
                      >
                        <FiFolder size={16} />
                        <span>Documents</span>
                        {coursDocs.length > 0 && (
                          <span className="text-xs text-gray-500">
                            ({coursDocs.length})
                          </span>
                        )}
                      </Link>
                      <Link
                        href={`/teacher/cours/${cours.id}/chat`}
                        className="inline-flex items-center justify-center p-2 text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-colors duration-150"
                        title="AI Tutor"
                      >
                        <FiMessageCircle size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}