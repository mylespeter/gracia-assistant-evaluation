// components/CoursNotesModal.jsx
'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { FiX, FiSave } from 'react-icons/fi'

export default function CoursNotesModal({ coursId, isOpen, onClose }) {
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (isOpen && coursId) {
      loadNote()
    }
  }, [isOpen, coursId])

  const loadNote = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('cours_notes')
        .select('note')
        .eq('cours_id', coursId)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Erreur chargement note:', error)
      }

      setNote(data?.note || '')
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const { data: existingNote } = await supabase
        .from('cours_notes')
        .select('id')
        .eq('cours_id', coursId)
        .single()

      if (existingNote) {
        const { error } = await supabase
          .from('cours_notes')
          .update({ note })
          .eq('cours_id', coursId)

        if (error) throw error
      } else {
        const { error } = await supabase
          .from('cours_notes')
          .insert({ cours_id: coursId, note })

        if (error) throw error
      }

      onClose()
    } catch (error) {
      console.error('Erreur sauvegarde:', error)
      alert('Erreur lors de la sauvegarde')
    } finally {
      setSaving(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Notes de direction pour l'IA
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 transition-colors"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="text-center py-12 text-gray-500">
              Chargement...
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-4">
                Ces notes seront utilisées comme contexte supplémentaire par l'IA pour mieux comprendre votre cours et fournir des réponses plus pertinentes aux étudiants.
              </p>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Exemple : Ce cours se concentre sur les concepts fondamentaux de... Les étudiants doivent maîtriser particulièrement... Les ressources recommandées incluent..."
                className="w-full h-64 p-4 border border-gray-300 focus:border-gray-900 focus:outline-none resize-none text-sm"
              />
            </>
          )}
        </div>

        <div className="flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleSave}
            disabled={saving || loading}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            <FiSave size={16} />
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  )
}