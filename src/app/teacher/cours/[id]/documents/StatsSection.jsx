// app/dashboard/cours/[id]/StatsSection.jsx
import { supabase } from '@/lib/supabase'

export default async function StatsSection({ coursId, session }) {
  const { data: chunks } = await supabase
    .from('document_chunks')
    .select('chunk_index')
    .eq('cours_id', coursId)

  const totalChunks = chunks?.length || 0
  const avgChunkSize = totalChunks > 0 ? Math.round(totalChunks / (chunks?.length || 1)) : 0

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Statistiques d'apprentissage</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">{totalChunks}</div>
          <p className="text-gray-600 text-sm mt-2">Segments de connaissance</p>
          <p className="text-gray-500 text-xs">Chunks pour le RAG</p>
        </div>
        
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600">{avgChunkSize}</div>
          <p className="text-gray-600 text-sm mt-2">Taille moyenne</p>
          <p className="text-gray-500 text-xs">Mots par chunk</p>
        </div>
        
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600">
            {totalChunks > 0 ? 'Actif' : 'Inactif'}
          </div>
          <p className="text-gray-600 text-sm mt-2">Status AI Tutor</p>
          <p className="text-gray-500 text-xs">
            {totalChunks > 0 ? 'Prêt à répondre' : 'En attente de données'}
          </p>
        </div>
      </div>

      {session.role === 'teacher' && totalChunks === 0 && (
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <span className="font-medium">Conseil :</span> Ajoutez des documents pour activer l'AI Tutor. 
            Une fois les documents uploadés, ils seront automatiquement segmentés et traités.
          </p>
        </div>
      )}
    </div>
  )
}