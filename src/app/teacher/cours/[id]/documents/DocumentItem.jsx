// app/teacher/cours/[id]/documents/DocumentItem.jsx
'use client'

import { useState } from 'react'

export default function DocumentItem({ document, onDelete }) {
  const [loading, setLoading] = useState(false)

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getFileIcon = (type) => {
    if (type.includes('pdf')) return '📄'
    if (type.includes('word')) return '📝'
    if (type.includes('excel') || type.includes('sheet')) return '📊'
    return '📎'
  }

  const handleDelete = async () => {
    setLoading(true)
    try {
      await onDelete(document.id, document.file_path)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
      <div className="flex items-center space-x-4">
        <div className="text-2xl">{getFileIcon(document.file_type)}</div>
        <div>
          <h4 className="font-medium text-gray-900">{document.file_name}</h4>
          <div className="flex items-center space-x-3 text-sm text-gray-500 mt-1">
            <span>{formatFileSize(document.size)}</span>
            <span>•</span>
            <span>{formatDate(document.created_at)}</span>
          </div>
        </div>
      </div>
      
      <button
        onClick={handleDelete}
        disabled={loading}
        className="text-red-600 hover:text-red-800 p-2 disabled:opacity-50"
        title="Supprimer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  )
}