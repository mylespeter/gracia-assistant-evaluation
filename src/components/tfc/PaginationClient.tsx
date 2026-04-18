// // src/components/tfc/PaginationClient.tsx
// 'use client'

// import { ChevronLeft, ChevronRight } from 'lucide-react'

// interface PaginationProps {
//   currentPage: number
//   totalPages: number
//   onPageChange: (page: number) => void
// }

// export function PaginationClient({ currentPage, totalPages, onPageChange }: PaginationProps) {
//   const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  
//   return (
//     <div className="flex justify-center items-center gap-2 mt-8">
//       <button
//         onClick={() => onPageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
//       >
//         <ChevronLeft size={20} />
//       </button>
      
//       {pages.map(page => (
//         <button
//           key={page}
//           onClick={() => onPageChange(page)}
//           className={`w-10 h-10 rounded-lg border transition-all ${
//             page === currentPage
//               ? 'bg-blue-600 text-white border-blue-600'
//               : 'border-gray-300 hover:bg-gray-50'
//           }`}
//         >
//           {page}
//         </button>
//       ))}
      
//       <button
//         onClick={() => onPageChange(currentPage + 1)}
//         disabled={currentPage === totalPages}
//         className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
//       >
//         <ChevronRight size={20} />
//       </button>
//     </div>
//   )
// }

// src/components/tfc/PaginationClient.tsx
'use client'

import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'
import { useState, useEffect } from 'react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function PaginationClient({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const [visiblePages, setVisiblePages] = useState<number[]>([])
  
  // Générer les pages visibles de manière responsive
  useEffect(() => {
    const generateVisiblePages = () => {
      if (totalPages <= 7) {
        // Si peu de pages, on les montre toutes
        return Array.from({ length: totalPages }, (_, i) => i + 1)
      }
      
      const pages: number[] = []
      const maxVisiblePages = window.innerWidth < 768 ? 5 : 7 // Moins de pages sur mobile
      
      // Toujours afficher la première page
      pages.push(1)
      
      // Calculer le début et la fin des pages visibles
      let startPage = Math.max(2, currentPage - 1)
      let endPage = Math.min(totalPages - 1, currentPage + 1)
      
      // Ajuster pour avoir le bon nombre de pages visibles
      if (currentPage <= 3) {
        endPage = maxVisiblePages - 1
      } else if (currentPage >= totalPages - 2) {
        startPage = totalPages - maxVisiblePages + 2
      }
      
      // Ajouter les points de suspension au début si nécessaire
      if (startPage > 2) {
        pages.push(-1) // -1 représente les points de suspension
      }
      
      // Ajouter les pages du milieu
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }
      
      // Ajouter les points de suspension à la fin si nécessaire
      if (endPage < totalPages - 1) {
        pages.push(-2) // -2 représente les points de suspension de fin
      }
      
      // Toujours afficher la dernière page
      if (totalPages > 1) {
        pages.push(totalPages)
      }
      
      return pages
    }
    
    setVisiblePages(generateVisiblePages())
    
    // Réagir au redimensionnement de la fenêtre
    const handleResize = () => {
      setVisiblePages(generateVisiblePages())
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [currentPage, totalPages])

  if (totalPages <= 1) {
    return null // Pas de pagination si une seule page ou moins
  }

  return (
    <div className="flex justify-center items-center gap-1 sm:gap-2 mt-8 flex-wrap">
      {/* Bouton précédent */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors flex items-center justify-center"
        aria-label="Page précédente"
      >
        <ChevronLeft size={20} />
      </button>
      
      {/* Pages */}
      {visiblePages.map((page, index) => {
        if (page === -1 || page === -2) {
          // Points de suspension
          return (
            <span
              key={`ellipsis-${index}`}
              className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-gray-500"
            >
              <MoreHorizontal size={16} />
            </span>
          )
        }
        
        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`
              w-8 h-8 sm:w-10 sm:h-10 rounded-lg border transition-all flex items-center justify-center text-sm sm:text-base
              ${page === currentPage
                ? 'bg-blue-600 text-white border-blue-600 font-medium'
                : 'border-gray-300 hover:bg-gray-50 text-gray-700'
              }
            `}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        )
      })}
      
      {/* Bouton suivant */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors flex items-center justify-center"
        aria-label="Page suivante"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  )
}