// // app/dashboard/cours/[id]/DocumentsSection.jsx
// import { supabase } from '@/lib/supabase'
// import Link from 'next/link'

// export default async function DocumentsSection({ coursId, session }) {
//   const { data: documents } = await supabase
//     .from('documents')
//     .select('id, file_name, file_type, created_at')
//     .eq('cours_id', coursId)
//     .order('created_at', { ascending: false })
//     .limit(5)

//   const formatFileType = (type) => {
//     if (type.includes('pdf')) return 'PDF'
//     if (type.includes('word')) return 'Word'
//     if (type.includes('excel') || type.includes('sheet')) return 'Excel'
//     if (type.includes('text')) return 'Texte'
//     return 'Document'
//   }

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('fr-FR', {
//       day: 'numeric',
//       month: 'short'
//     })
//   }

//   return (
//     <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold text-gray-800">Derniers documents</h2>
//         {(session.role === 'teacher' || session.role === 'admin') && (
//           <Link
//             href={`/dashboard/cours/${coursId}/documents`}
//             className="text-blue-600 hover:text-blue-800 text-sm"
//           >
//             Voir tous →
//           </Link>
//         )}
//       </div>

//       {(!documents || documents.length === 0) ? (
//         <div className="text-center py-8">
//           <svg className="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//           </svg>
//           <p className="text-gray-500">Aucun document uploadé</p>
//           {(session.role === 'teacher' || session.role === 'admin') && (
//             <Link
//               href={`/dashboard/cours/${coursId}/documents`}
//               className="inline-block mt-2 text-blue-600 hover:text-blue-800 text-sm"
//             >
//               Ajouter des documents
//             </Link>
//           )}
//         </div>
//       ) : (
//         <div className="space-y-3">
//           {documents.map((doc) => (
//             <div key={doc.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded">
//               <div className="flex items-center">
//                 <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center mr-3">
//                   <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <p className="font-medium text-gray-900">{doc.file_name}</p>
//                   <p className="text-xs text-gray-500">
//                     {formatFileType(doc.file_type)} • {formatDate(doc.created_at)}
//                   </p>
//                 </div>
//               </div>
//               <Link
//                 href={`/dashboard/cours/${coursId}/documents?view=${doc.id}`}
//                 className="text-blue-600 hover:text-blue-800 text-sm"
//               >
//                 Voir
//               </Link>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

// app/dashboard/cours/[id]/DocumentsSection.tsx
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { FiFile, FiArrowRight } from 'react-icons/fi'
import { BsFileEarmarkPdf, BsFileEarmarkWord, BsFileEarmarkExcel } from 'react-icons/bs'

interface Props {
  coursId: string
  session: any
}

const FILE_PREVIEW_ICONS = {
  'application/pdf': { icon: BsFileEarmarkPdf, color: 'text-red-500', bg: 'bg-red-50' },
  'application/msword': { icon: BsFileEarmarkWord, color: 'text-blue-600', bg: 'bg-blue-50' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { icon: BsFileEarmarkWord, color: 'text-blue-600', bg: 'bg-blue-50' },
  'application/vnd.ms-excel': { icon: BsFileEarmarkExcel, color: 'text-green-600', bg: 'bg-green-50' },
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { icon: BsFileEarmarkExcel, color: 'text-green-600', bg: 'bg-green-50' },
}

export default async function DocumentsSection({ coursId, session }: Props) {
  const { data: documents } = await supabase
    .from('documents')
    .select('id, file_name, file_type, created_at')
    .eq('cours_id', coursId)
    .order('created_at', { ascending: false })
    .limit(3)

  const getFileIcon = (type: string) => {
    const match = Object.entries(FILE_PREVIEW_ICONS).find(([key]) => 
      type.includes(key.split('/')[1]?.split('.')[0] || '')
    )
    return match ? match[1] : { icon: FiFile, color: 'text-gray-400', bg: 'bg-gray-50' }
  }

  if (!documents?.length) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Documents</h3>
          {session.role === 'teacher' && (
            <Link
              href={`/dashboard/cours/${coursId}/documents`}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              Gérer
            </Link>
          )}
        </div>
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-3">
            <FiFile className="text-gray-300" size={20} />
          </div>
          <p className="text-sm text-gray-500">Aucun document</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">Derniers documents</h3>
        <Link
          href={`/dashboard/cours/${coursId}/documents`}
          className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors"
        >
          Voir tout <FiArrowRight size={12} />
        </Link>
      </div>

      <div className="space-y-3">
        {documents.map((doc) => {
          const { icon: Icon, color, bg } = getFileIcon(doc.file_type)
          
          return (
            <div key={doc.id} className="flex items-center gap-3">
              <div className={`w-8 h-8 ${bg} rounded flex items-center justify-center flex-shrink-0`}>
                <Icon className={color} size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {doc.file_name}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(doc.created_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'short'
                  })}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}