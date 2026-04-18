'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import DocumentsManager from './DocumentsManager'
import ModelSelector from './ModelSelector'
import { 
  FiArrowLeft, 
  FiBook, 
  FiCalendar, 
  FiUsers, 
  FiLayers, 
  FiInfo, 
  FiMapPin,
  FiFile,
  FiHardDrive,
  FiClock,
  FiEdit3,
  FiMessageCircle,
  FiTag,
  FiFileText
} from 'react-icons/fi'
import CoursNotesModal from './CoursNotesModal'
import { PiFileText } from 'react-icons/pi'
export default function DocumentsPageClient({ cours, initialDocuments = [], session, coursId }) {
  const [documents, setDocuments] = useState(initialDocuments)
  const [stats, setStats] = useState({
    totalDocuments: initialDocuments.length,
    totalSize: initialDocuments.reduce((acc, doc) => acc + (doc.size || 0), 0)
  })
const [notesModalOpen, setNotesModalOpen] = useState(false)
  // Mettre à jour les statistiques quand les documents changent
  useEffect(() => {
    setStats({
      totalDocuments: documents.length,
      totalSize: documents.reduce((acc, doc) => acc + (doc.size || 0), 0)
    })
  }, [documents])

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    } catch {
      return 'Date inconnue'
    }
  }

  const promotionLabels = {
    'L1': 'Licence 1',
    'L2': 'Licence 2',
    'L3': 'Licence 3',
    'L4': 'Licence 4',
    'M1': 'Master 1',
    'M2': 'Master 2'
  }

  const typeCoursLabels = {
    'theorique': 'Cours Théorique',
    'mathematique': 'Cours à Caractère Mathématique',
    'pratique': 'Cours Pratique / Technique',
    'methodologique': 'Cours Méthodologique',
    'applique': 'Cours Appliqué / Professionnalisant'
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

  const handleDocumentUploaded = (newDocument) => {
    setDocuments(prev => [newDocument, ...prev])
  }

  const handleDocumentDeleted = (documentId) => {
    setDocuments(prev => prev.filter(doc => doc.id !== documentId))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Navigation */}
        <div className="mb-8">
          <Link
            href="/teacher/cours"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors group"
          >
            <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Retour aux cours
          </Link>
        </div>
<CoursNotesModal 
  coursId={coursId}
  isOpen={notesModalOpen}
  onClose={() => setNotesModalOpen(false)}
/>
<button
  onClick={() => setNotesModalOpen(true)}
  className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-150"
>
  <FiFileText size={16} />
  <PiFileText/>
  Notes IA
</button>
        {/* Course Header */}
        <div className="bg-white border-x border-t border-gray-200 shadow-sm overflow-visible mb-">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="flex-1">
                {/* Title and Badges */}
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gray-900 flex items-center justify-center shadow-md">
                    <FiBook className="text-white" size={28} />
                  </div>
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                      {cours?.titre || 'Sans titre'}
                    </h1>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold bg-gray-900 text-white">
                        {promotionLabels[cours?.promotion] || cours?.promotion || 'Niveau inconnu'}
                      </span>
                      {cours?.type_cours && (
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium ${getTypeCoursColor(cours.type_cours).bg} ${getTypeCoursColor(cours.type_cours).text} border ${getTypeCoursColor(cours.type_cours).border}`}>
                          <FiTag size={12} />
                          {typeCoursLabels[cours.type_cours]}
                        </span>
                      )}
                      {cours?.faculty && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                          <FiLayers size={12} />
                          {cours.faculty.name}
                        </span>
                      )}
                      {cours?.department && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                          <FiUsers size={12} />
                          {cours.department.name}
                        </span>
                      )}
                      {cours?.filiere && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
                          <FiMapPin size={12} />
                          {cours.filiere.name}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Detailed Information Section */}
                <div className="mt-6 p-5 bg-gray-50 border border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <FiInfo size={16} />
                    Informations détaillées du cours
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type de cours
                      </p>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <FiTag size={14} className="text-gray-400" />
                        {cours?.type_cours ? typeCoursLabels[cours.type_cours] : 'Non spécifié'}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Faculté
                      </p>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <FiLayers size={14} className="text-gray-400" />
                        {cours?.faculty?.name || 'Non spécifiée'}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Département
                      </p>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <FiUsers size={14} className="text-gray-400" />
                        {cours?.department?.name || 'Non spécifié'}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Filière
                      </p>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <FiMapPin size={14} className="text-gray-400" />
                        {cours?.filiere?.name || 'Non spécifiée'}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Niveau
                      </p>
                      <p className="text-sm text-gray-900 font-medium">
                        {cours?.promotion ? (promotionLabels[cours.promotion] || cours.promotion) : 'Non spécifié'}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Créé le
                      </p>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <FiCalendar size={14} className="text-gray-400" />
                        {cours?.created_at ? formatDate(cours.created_at) : 'Date inconnue'}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Dernière modification
                      </p>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <FiClock size={14} className="text-gray-400" />
                        {cours?.updated_at ? formatDate(cours.updated_at) : (cours?.created_at ? formatDate(cours.created_at) : 'Date inconnue')}
                      </p>
                    </div>
                  </div>
                </div>

                {cours?.description && (
                  <div className="mt-4 p-4 bg-gray-50 border border-gray-200">
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                      Description du cours
                    </h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {cours.description}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                  <Link
                    href={`/teacher/cours/${coursId}/edit`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors duration-150"
                    title="Modifier le cours"
                  >
                    <FiEdit3 size={16} />
                    Modifier
                  </Link>

                  <ModelSelector 
    coursId={coursId}
    currentModel={cours?.model_preference || 'deepseek/deepseek-chat'}
  />
                  <Link
                    href={`/teacher/cours/${coursId}/chat`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                    title="AI Tutor"
                  >
                    <FiMessageCircle size={16} />
                    AI Tutor
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 border border-gray-200 p-4">
                    <div className="flex items-center gap-2 text-gray-600 mb-1">
                      <FiFile size={14} />
                      <span className="text-xs font-medium uppercase tracking-wider">Documents</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.totalDocuments}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      fichier{stats.totalDocuments !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 p-4">
                    <div className="flex items-center gap-2 text-gray-600 mb-1">
                      <FiHardDrive size={14} />
                      <span className="text-xs font-medium uppercase tracking-wider">Taille</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">
                      {formatFileSize(stats.totalSize)}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      total
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Documents Manager avec callbacks */}
        <DocumentsManager 
          coursId={coursId} 
          documents={documents} 
          teacherId={session.id}
          onDocumentUploaded={handleDocumentUploaded}
          onDocumentDeleted={handleDocumentDeleted}
        />
      </div>
    </div>
  )
}