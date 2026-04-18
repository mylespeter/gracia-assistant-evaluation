
// 'use client'

// import { useState, useMemo, useEffect } from 'react'
// import { supabase } from '@/lib/supabase'
// import { PaginationClient } from './PaginationClient'
// import { Grid, List, Search, FileText, Eye, X, AlertCircle, Hash, RotateCcw } from 'lucide-react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { FiFilter } from 'react-icons/fi'

// interface TFCClientViewProps {
//   tfcList: any[]
//   user: any
// }

// type ViewType = 'grid' | 'list'
// type SortOption = 'recent' | 'oldest' | 'views_desc' | 'views_asc'

// // Rôles qui ont accès à tous les TFCs
// const FULL_ACCESS_ROLES = ['admin', 'teacher', 'check_in_admin']

// export function TFCClientView({ tfcList, user }: TFCClientViewProps) {
//   const [currentView, setCurrentView] = useState<ViewType>('grid')
//   const [currentPage, setCurrentPage] = useState(1)
//   const [searchQuery, setSearchQuery] = useState('')
//   const [sortBy, setSortBy] = useState<SortOption>('recent')
//   const [filteredTfcList, setFilteredTfcList] = useState<any[]>([])
//   const [showSortModal, setShowSortModal] = useState(false)
//   const [isLoading, setIsLoading] = useState(true)
//   const [searchById, setSearchById] = useState(false)

//   // Options de tri avec labels (sans les options de note)
//   const sortOptions = [
//     { value: 'recent' as SortOption, label: 'Plus récent', icon: '🆕' },
//     { value: 'oldest' as SortOption, label: 'Plus ancien', icon: '📜' },
//     { value: 'views_desc' as SortOption, label: 'Plus de vues', icon: '👁️' },
//     { value: 'views_asc' as SortOption, label: 'Moins de vues', icon: '👁️' }
//   ]

//   // Filtrer les TFCs selon la nouvelle logique
//   useEffect(() => {
//     const filterTFCs = async () => {
//       try {
//         setIsLoading(true)
        
//         if (FULL_ACCESS_ROLES.includes(user?.role)) {
//           setFilteredTfcList(tfcList)
//           return
//         }

//         if (user?.departement) {
//           const { data: userDepartement } = await supabase
//             .from('departements')
//             .select('id')
//             .eq('nom', user.departement)
//             .single()

//           if (userDepartement) {
//             const filtered = tfcList.filter(tfc => 
//               tfc.departement_id === userDepartement.id
//             )
//             setFilteredTfcList(filtered)
//           } else {
//             setFilteredTfcList(tfcList)
//           }
//         } else {
//           setFilteredTfcList(tfcList)
//         }
//       } catch (error) {
//         console.error('Erreur lors du filtrage des TFCs:', error)
//         setFilteredTfcList(tfcList)
//       } finally {
//         setIsLoading(false)
//       }
//     }

//     if (user) {
//       filterTFCs()
//     } else {
//       setIsLoading(false)
//     }
//   }, [tfcList, user])

//   const filteredAndSortedTFC = useMemo(() => {
//     let filtered = filteredTfcList.filter(tfc => {
//       if (searchById) {
//         // Recherche par ID exact
//         return tfc.id?.toString().includes(searchQuery)
//       } else {
//         // Recherche normale
//         return (
//           tfc.titre?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           tfc.auteur?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           tfc.promoteur?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           tfc.resume?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           tfc.mots_cles?.some((mot: string) => 
//             mot.toLowerCase().includes(searchQuery.toLowerCase())
//           )
//         )
//       }
//     })

//     switch (sortBy) {
//       case 'recent':
//         filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
//         break
//       case 'oldest':
//         filtered.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
//         break
//       case 'views_asc':
//         filtered.sort((a, b) => (a.nombre_vues || 0) - (b.nombre_vues || 0))
//         break
//       case 'views_desc':
//         filtered.sort((a, b) => (b.nombre_vues || 0) - (a.nombre_vues || 0))
//         break
//     }

//     return filtered
//   }, [filteredTfcList, searchQuery, sortBy, searchById])

//   const itemsPerPage = currentView === 'grid' ? 9 : 12
//   const totalPages = Math.ceil(filteredAndSortedTFC.length / itemsPerPage)
//   const startIndex = (currentPage - 1) * itemsPerPage
//   const currentItems = filteredAndSortedTFC.slice(startIndex, startIndex + itemsPerPage)

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page)
//     window.scrollTo({ top: 0, behavior: 'smooth' })
//   }

//   const handleViewChange = (view: ViewType) => {
//     setCurrentView(view)
//     setCurrentPage(1)
//   }

//   const handleSearch = (query: string) => {
//     setSearchQuery(query)
//     setCurrentPage(1)
//   }

//   const handleSortChange = (option: SortOption) => {
//     setSortBy(option)
//     setShowSortModal(false)
//     setCurrentPage(1)
//   }

//   const resetSearch = () => {
//     setSearchQuery('')
//     setSearchById(false)
//     setCurrentPage(1)
//   }

//   // Obtenir le badge d'accès selon le rôle
//   const getAccessBadge = () => {
//     if (FULL_ACCESS_ROLES.includes(user?.role)) {
//       return {
//         text: 'Accès complet à tous les TFCs',
//         light: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
//         dark: 'bg-emerald-900/20 text-emerald-300 border border-emerald-800'
//       }
//     } else if (user?.departement) {
//       return {
//         text: `Département: ${user.departement}`,
//         light: 'bg-blue-50 text-blue-700 border border-blue-200',
//         dark: 'bg-blue-900/20 text-blue-300 border border-blue-800'
//       }
//     } else {
//       return {
//         text: 'Accès général',
//         light: 'bg-gray-50 text-gray-700 border border-gray-200',
//         dark: 'bg-gray-800 text-gray-300 border border-gray-700'
//       }
//     }
//   }

//   const accessBadge = getAccessBadge()

//   // Skeleton Loader Components
//   const SkeletonGridCard = () => (
//     <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 h-[220px] overflow-hidden relative animate-pulse">
//       <div className="p-4 flex flex-col h-full">
//         <div className="flex justify-between items-start mb-3">
//           <div className="flex items-center gap-2">
//             <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
//             <div className="w-16 h-5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
//           </div>
//           <div className="w-8 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
//         </div>
        
//         <div className="space-y-2 mb-3">
//           <div className="w-3/4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
//           <div className="w-1/2 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
//         </div>

//         <div className="space-y-2 text-xs mb-4">
//           <div className="flex justify-between">
//             <div className="w-12 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//             <div className="w-20 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//           </div>
//           <div className="flex justify-between">
//             <div className="w-12 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//             <div className="w-10 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//           </div>
//         </div>

//         <div className="flex gap-1.5 mt-auto">
//           <div className="w-12 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
//           <div className="w-10 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
//         </div>
//       </div>
//     </div>
//   )

//   const SkeletonListItem = () => (
//     <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 animate-pulse">
//       <div className="flex items-start justify-between">
//         <div className="flex items-start gap-3 flex-1">
//           <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
//           <div className="flex-1 space-y-2">
//             <div className="w-3/4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
//             <div className="flex flex-col sm:flex-row sm:items-center gap-2">
//               <div className="w-24 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//               <div className="w-16 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//               <div className="w-12 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
//               <div className="w-20 h-5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
//             </div>
//           </div>
//         </div>
//         <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
//       </div>
//     </div>
//   )

//   // Composant TFCGridCard intégré
//   const TFCGridCard = ({ tfc }: { tfc: any }) => (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       whileHover={{ 
//         scale: 1.02,
//         y: -4
//       }}
//       transition={{ duration: 0.2 }}
//       className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col h-[220px] overflow-hidden relative"
//     >
//       {!tfc.doc_available && (
//         <div className="absolute bottom-3 right-3 z-10">
//           <AlertCircle className="text-red-500 dark:text-red-400" size={18} />
//         </div>
//       )}

//       <div className="p-4 flex flex-col flex-1">
//         <div className="flex justify-between items-start mb-3">
//           <div className="flex items-center gap-2">
//             <div className="p-1.5 bg-red-50 dark:bg-red-900/20 rounded-lg">
//               <FileText className="text-red-600 dark:text-red-400" size={14} />
//             </div>
//             <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//               tfc.statut === 'approuvé' 
//                 ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' 
//                 : tfc.statut === 'en_attente' 
//                 ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:amber-300 border border-amber-200 dark:border-amber-800'
//                 : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
//             }`}>
//               {tfc.statut}
//             </span>
//           </div>
          
//           <div className="flex flex-col items-end gap-1">
//             <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
//               <Eye size={10} />
//               <span>{tfc.nombre_vues || 0}</span>
//             </div>
//           </div>
//         </div>

//         <h3 className="font-semibold serifo text-gray-900 dark:text-white mb-3 line-clamp-2 text- leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors min-h-[40px]">
//           {tfc.titre}
//         </h3>

//         <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400 mb-2">
//           <div className="flex justify-between items-center">
//             <span className="text-gray-500 dark:text-gray-500 whitespace-nowrap">Auteur</span>
//             <span className="font-medium text-gray-900 dark:text-white truncate ml-2 text-right flex-1">{tfc.auteur}</span>
//           </div>
//           <div className="flex justify-between items-center">
//             <span className="text-gray-500 dark:text-gray-500 whitespace-nowrap">Année</span>
//             <span className="font-medium text-gray-900 dark:text-white">{tfc.annees_academiques?.annee}</span>
//           </div>
//         </div>

//         {tfc.mots_cles && tfc.mots_cles.length > 0 && (
//           <div className="flex flex-wrap gap-1.5 mt-auto">
//             {tfc.mots_cles.slice(0, 2).map((mot: string, index: number) => (
//               <span 
//                 key={index} 
//                 className="text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-2 py-1 rounded border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-800/30 transition-colors"
//               >
//                 #{mot}
//               </span>
//             ))}
//             {tfc.mots_cles.length > 2 && (
//               <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded border border-gray-200 dark:border-gray-600">
//                 +{tfc.mots_cles.length - 2}
//               </span>
//             )}
//           </div>
//         )}
//       </div>
//     </motion.div>
//   )

//   // Composant TFCListItem intégré
//   const TFCListItem = ({ tfc }: { tfc: any }) => (
//     <motion.div
//       initial={{ opacity: 0, x: -20 }}
//       animate={{ opacity: 1, x: 0 }}
//       whileHover={{ 
//         scale: 1.01,
//         x: 4
//       }}
//       transition={{ duration: 0.2 }}
//       className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all duration-200 relative"
//     >
//       {!tfc.doc_available && (
//         <div className="absolute top-3 right-3 z-10">
//           <AlertCircle className="text-red-500 dark:text-red-400" size={18} />
//         </div>
//       )}

//       <div className="flex items-start justify-between">
//         <div className="flex items-start gap-3 flex-1 min-w-0">
//           <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg flex-shrink-0">
//             <FileText className="text-red-600 dark:text-red-400" size={18} />
//           </div>
          
//           <div className="flex-1 min-w-0">
//             <h3 className="font-semibold serifo text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
//               {tfc.titre}
//             </h3>
            
//             <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
//               <div className="flex items-center gap-1">
//                 <span className="font-medium text-gray-900 dark:text-gray-300">Par {tfc.auteur}</span>
//               </div>
              
//               <div className="flex items-center gap-1">
//                 <span className="font-medium text-gray-900 dark:text-gray-400">
//                  En {tfc.annees_academiques?.annee}
//                 </span>
//               </div>

//               <div className="flex items-center gap-1">
//                 <Eye size={12} className="text-gray-400" />
//                 <span className="font-medium text-gray-900 dark:text-gray-400">
//                   {tfc.nombre_vues || 0} vues
//                 </span>
//               </div>
              
//               <div className="flex items-center gap-2">
//                 <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                   tfc.statut === 'approuvé' 
//                     ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
//                     : tfc.statut === 'en_attente'
//                     ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:amber-300 border border-amber-200 dark:border-amber-800'
//                     : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
//                 }`}>
//                   {tfc.statut}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   )

//   // Composant Modal de tri modernisé pour mobile
//   const SortModal = () => (
//     <AnimatePresence>
//       {showSortModal && (
//         <>
//           {/* Overlay */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black backdrop-blur-sm bg-opacity-50 z-40 md:bg-opacity-30"
//             onClick={() => setShowSortModal(false)}
//           />
          
//           {/* Modal modernisé */}
//           <motion.div
//             initial={{ opacity: 0, y: '100%' }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: '100%' }}
//             transition={{ type: "spring", damping: 25, stiffness: 300 }}
//             className="fixed bottom-0 left-0 right-0 z-50 md:absolute md:top-0 md:left-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2 md:bottom-auto md:w-80"
//           >
//             <div className="bg-white dark:bg-gray-800 rounded-t-3xl md:rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden md:rounded-b-xl">
//               {/* Header avec poignée pour mobile */}
//               <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 md:p-4">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-white font-semibold text-lg flex items-center gap-2">
//                     <FiFilter size={20} />
//                     Trier par
//                   </h3>
//                   <button
//                     onClick={() => setShowSortModal(false)}
//                     className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
//                   >
//                     <X size={20} />
//                   </button>
//                 </div>
//                 {/* Poignée pour mobile */}
//                 <div className="md:hidden flex justify-center mt-2">
//                   <div className="w-12 h-1 bg-white/30 rounded-full"></div>
//                 </div>
//               </div>

//               {/* Options de tri */}
//               <div className="p-4 space-y-2 max-h-[60vh] overflow-y-auto">
//                 {sortOptions.map((option) => (
//                   <motion.button
//                     key={option.value}
//                     onClick={() => handleSortChange(option.value)}
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 text-left ${
//                       sortBy === option.value
//                         ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
//                         : 'bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
//                     }`}
//                   >
//                     <span className="text-lg">{option.icon}</span>
//                     <span className="font-medium">{option.label}</span>
//                     {sortBy === option.value && (
//                       <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full" />
//                     )}
//                   </motion.button>
//                 ))}
//               </div>

//               {/* Footer */}
//               <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
//                 <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
//                   {filteredAndSortedTFC.length} TFC{filteredAndSortedTFC.length > 1 ? 's' : ''} trouvé{filteredAndSortedTFC.length > 1 ? 's' : ''}
//                 </p>
//               </div>
//             </div>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   )

//   const renderTFCList = () => {
//     if (isLoading) {
//       switch (currentView) {
//         case 'grid':
//           return (
//             <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8">
//               {Array.from({ length: 6 }).map((_, index) => (
//                 <SkeletonGridCard key={index} />
//               ))}
//             </div>
//           )
        
//         case 'list':
//           return (
//             <div className="space-y-3 mb-8">
//               {Array.from({ length: 6 }).map((_, index) => (
//                 <SkeletonListItem key={index} />
//               ))}
//             </div>
//           )
//       }
//     }

//     if (filteredAndSortedTFC.length === 0) {
//       return (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="text-center py-12"
//         >
//           <div className="text-gray-400 dark:text-gray-500 mb-4">
//             <FileText size={48} className="mx-auto" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
//             Aucun TFC trouvé
//           </h3>
//           <p className="text-gray-500 dark:text-gray-400">
//             {searchQuery ? 'Essayez de modifier vos critères de recherche' : 'Aucun travail ne correspond à vos filtres'}
//           </p>
//         </motion.div>
//       )
//     }

//     switch (currentView) {
//       case 'grid':
//         return (
//           <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8">
//             <AnimatePresence>
//               {currentItems.map((tfc, index) => (
//                 <motion.a
//                   key={tfc.id}
//                   href={`/tfc/${tfc.id}`}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3, delay: index * 0.05 }}
//                   className="block"
//                 >
//                   <TFCGridCard tfc={tfc} />
//                 </motion.a>
//               ))}
//             </AnimatePresence>
//           </div>
//         )
      
//       case 'list':
//         return (
//           <div className="space-y-3 mb-8">
//             <AnimatePresence>
//               {currentItems.map((tfc, index) => (
//                 <motion.a
//                   key={tfc.id}
//                   href={`/tfc/${tfc.id}`}
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ duration: 0.3, delay: index * 0.03 }}
//                   className="block"
//                 >
//                   <TFCListItem tfc={tfc} />
//                 </motion.a>
//               ))}
//             </AnimatePresence>
//           </div>
//         )
//     }
//   }

//   const viewButtons = [
//     { view: 'grid' as ViewType, icon: Grid, label: 'Grille' },
//     { view: 'list' as ViewType, icon: List, label: 'Liste' }
//   ]

//   return (
//     <div className="relative">
//       {/* Modal de tri */}
//       <SortModal />

//       {/* View Controls */}
//       <motion.div
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.4 }}
//         className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-6"
//       >
//         <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
//           <div className="flex items-center gap-3 w-full lg:w-auto">
//             <div className="relative flex-1 lg:flex-none min-w-[280px]">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
//               <input
//                 type="text"
//                 placeholder={searchById ? "Rechercher par ID..." : "Rechercher un TFC..."}
//                 value={searchQuery}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 className="pl-10 pr-12 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200 text-sm"
//               />
              
//               {/* Bouton reset et switch ID */}
//               <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
//                 {searchQuery && (
//                   <motion.button
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     onClick={resetSearch}
//                     className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
//                   >
//                     <RotateCcw size={16} />
//                   </motion.button>
//                 )}
                
//                 <motion.button
//                   onClick={() => setSearchById(!searchById)}
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className={`p-1.5 rounded-lg transition-all duration-200 ${
//                     searchById 
//                       ? 'bg-blue-500 text-white' 
//                       : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
//                   }`}
//                   title={searchById ? "Recherche par ID activée" : "Recherche par texte"}
//                 >
//                   <Hash size={14} />
//                 </motion.button>
//               </div>
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             {/* Bouton de tri personnalisé */}
//             <motion.button
//               onClick={() => setShowSortModal(true)}
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//               className="flex items-center gap-2 px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all duration-200 text-sm font-medium shadow-sm"
//             >
//               <FiFilter size={16} />
//               <span className="hidden sm:block">Trier</span>
//             </motion.button>

//             {/* Boutons de vue */}
//             <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700/50 p-1 rounded-lg">
//               {viewButtons.map(({ view, icon: Icon, label }) => (
//                 <motion.button
//                   key={view}
//                   onClick={() => handleViewChange(view)}
//                   whileHover={{ scale: 1.03 }}
//                   whileTap={{ scale: 0.97 }}
//                   className={`flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-200 text-sm font-medium ${
//                     currentView === view 
//                       ? 'bg-white dark:bg-gray-600 shadow-sm text-blue-600 dark:text-blue-400' 
//                       : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
//                   }`}
//                   title={label}
//                 >
//                   <Icon size={16} />
//                   <span className="hidden sm:block">{label}</span>
//                 </motion.button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Indicateur de mode de recherche */}
//         {searchById && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             className="mt-3 flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400"
//           >
//             <Hash size={12} />
//             <span>Mode recherche par ID activé</span>
//           </motion.div>
//         )}
//       </motion.div>

//       {/* Header avec statistiques et tri actif */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.1, duration: 0.4 }}
//         className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6"
//       >
//         <div className="flex items-center gap-3">
//           <div className="text-gray-600 dark:text-gray-400">
//             <span className="text-2xl font-medium text-gray-900 dark:text-white">
//               {filteredAndSortedTFC.length}
//             </span>
//             <span className="ml-2 text-sm">TFC trouvé{filteredAndSortedTFC.length > 1 ? 's' : ''}</span>
//           </div>
//           {user && (
//             <span className={`px-3 py-1 rounded-lg text-xs font-medium ${accessBadge.light} dark:${accessBadge.dark}`}>
//               {accessBadge.text}
//             </span>
//           )}
//         </div>
        
//         {/* Affichage du tri actif */}
//         <div className="flex items-center gap-2">
//           <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
//             Tri: <span className="text-blue-600 dark:text-blue-400">
//               {sortOptions.find(opt => opt.value === sortBy)?.label}
//             </span>
//           </span>
//         </div>
//       </motion.div>

//       <AnimatePresence mode="wait">
//         {renderTFCList()}
//       </AnimatePresence>

//       {totalPages > 1 && (
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.4 }}
//         >
//           <PaginationClient 
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </motion.div>
//       )}
//     </div>
//   )
// }
'use client'

import { useState, useMemo, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { PaginationClient } from './PaginationClient'
import { Grid, List, Search, FileText, Eye, X, AlertCircle, Hash, RotateCcw, ChevronDown, Calendar, Building, Users } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFilter } from 'react-icons/fi'

interface TFCClientViewProps {
  tfcList: any[]
  user: any
}

type ViewType = 'grid' | 'list'
type SortOption = 'recent' | 'oldest' | 'views_desc' | 'views_asc'

// Rôles qui ont accès à tous les TFCs
const FULL_ACCESS_ROLES = ['admin', 'teacher', 'check_in_admin']

export function TFCClientView({ tfcList, user }: TFCClientViewProps) {
  const [currentView, setCurrentView] = useState<ViewType>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('recent')
  const [filteredTfcList, setFilteredTfcList] = useState<any[]>([])
  const [showSortModal, setShowSortModal] = useState(false)
  const [showFilterModal, setShowFilterModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [searchById, setSearchById] = useState(false)
  
  // États pour les filtres
  const [selectedYear, setSelectedYear] = useState<string>('all')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all')
  const [selectedFiliere, setSelectedFiliere] = useState<string>('all')
  const [availableFilters, setAvailableFilters] = useState<{
    years: string[]
    departments: string[]
    filieres: string[]
  }>({
    years: [],
    departments: [],
    filieres: []
  })

  // Options de tri avec labels
  const sortOptions = [
    { value: 'recent' as SortOption, label: 'Plus récent', icon: '🆕' },
    { value: 'oldest' as SortOption, label: 'Plus ancien', icon: '📜' },
    { value: 'views_desc' as SortOption, label: 'Plus de vues', icon: '👁️' },
    { value: 'views_asc' as SortOption, label: 'Moins de vues', icon: '👁️' }
  ]

  // Extraire les filtres disponibles depuis les données
  useEffect(() => {
    const years = Array.from(new Set(
      tfcList
        .map(tfc => tfc.annees_academiques?.annee)
        .filter(Boolean)
        .sort((a, b) => b.localeCompare(a)) // Tri décroissant
    ))

    const departments = Array.from(new Set(
      tfcList
        .map(tfc => tfc.departements?.nom)
        .filter(Boolean)
        .sort()
    ))

    const filieres = Array.from(new Set(
      tfcList
        .map(tfc => tfc.filieres?.nom)
        .filter(Boolean)
        .sort()
    ))

    setAvailableFilters({
      years: years as string[],
      departments: departments as string[],
      filieres: filieres as string[]
    })
  }, [tfcList])

  // Filtrer les TFCs selon la logique d'accès
  useEffect(() => {
    const filterTFCs = async () => {
      try {
        setIsLoading(true)
        
        if (FULL_ACCESS_ROLES.includes(user?.role)) {
          setFilteredTfcList(tfcList)
          return
        }

        if (user?.departement) {
          const { data: userDepartement } = await supabase
            .from('departements')
            .select('id')
            .eq('nom', user.departement)
            .single()

          if (userDepartement) {
            const filtered = tfcList.filter(tfc => 
              tfc.departement_id === userDepartement.id
            )
            setFilteredTfcList(filtered)
          } else {
            setFilteredTfcList(tfcList)
          }
        } else {
          setFilteredTfcList(tfcList)
        }
      } catch (error) {
        console.error('Erreur lors du filtrage des TFCs:', error)
        setFilteredTfcList(tfcList)
      } finally {
        setIsLoading(false)
      }
    }

    if (user) {
      filterTFCs()
    } else {
      setIsLoading(false)
    }
  }, [tfcList, user])

  const filteredAndSortedTFC = useMemo(() => {
    let filtered = filteredTfcList.filter(tfc => {
      // Filtre par recherche
      const searchMatch = searchById
        ? tfc.id?.toString().includes(searchQuery)
        : tfc.titre?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tfc.auteur?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tfc.promoteur?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tfc.resume?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tfc.mots_cles?.some((mot: string) => 
            mot.toLowerCase().includes(searchQuery.toLowerCase())
          )

      // Filtres par année, département et filière
      const yearMatch = selectedYear === 'all' || tfc.annees_academiques?.annee === selectedYear
      const departmentMatch = selectedDepartment === 'all' || tfc.departements?.nom === selectedDepartment
      const filiereMatch = selectedFiliere === 'all' || tfc.filieres?.nom === selectedFiliere

      return searchMatch && yearMatch && departmentMatch && filiereMatch
    })

    // Application du tri
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        break
      case 'oldest':
        filtered.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
        break
      case 'views_asc':
        filtered.sort((a, b) => (a.nombre_vues || 0) - (b.nombre_vues || 0))
        break
      case 'views_desc':
        filtered.sort((a, b) => (b.nombre_vues || 0) - (a.nombre_vues || 0))
        break
    }

    return filtered
  }, [filteredTfcList, searchQuery, sortBy, searchById, selectedYear, selectedDepartment, selectedFiliere])

  const itemsPerPage = currentView === 'grid' ? 9 : 12
  const totalPages = Math.ceil(filteredAndSortedTFC.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentItems = filteredAndSortedTFC.slice(startIndex, startIndex + itemsPerPage)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view)
    setCurrentPage(1)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const handleSortChange = (option: SortOption) => {
    setSortBy(option)
    setShowSortModal(false)
    setCurrentPage(1)
  }

  const resetSearch = () => {
    setSearchQuery('')
    setSearchById(false)
    setCurrentPage(1)
  }

  const resetFilters = () => {
    setSelectedYear('all')
    setSelectedDepartment('all')
    setSelectedFiliere('all')
    setCurrentPage(1)
  }

  // Vérifier si des filtres sont actifs
  const hasActiveFilters = selectedYear !== 'all' || selectedDepartment !== 'all' || selectedFiliere !== 'all'

  // Obtenir le badge d'accès selon le rôle
  const getAccessBadge = () => {
    if (FULL_ACCESS_ROLES.includes(user?.role)) {
      return {
        text: 'Accès complet à tous les TFCs',
        light: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
        dark: 'bg-emerald-900/20 text-emerald-300 border border-emerald-800'
      }
    } else if (user?.departement) {
      return {
        text: `Département: ${user.departement}`,
        light: 'bg-blue-50 text-blue-700 border border-blue-200',
        dark: 'bg-blue-900/20 text-blue-300 border border-blue-800'
      }
    } else {
      return {
        text: 'Accès général',
        light: 'bg-gray-50 text-gray-700 border border-gray-200',
        dark: 'bg-gray-800 text-gray-300 border border-gray-700'
      }
    }
  }

  const accessBadge = getAccessBadge()

  // Skeleton Loader Components
  const SkeletonGridCard = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 h-[220px] overflow-hidden relative animate-pulse">
      <div className="p-4 flex flex-col h-full">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
            <div className="w-16 h-5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          </div>
          <div className="w-8 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
        
        <div className="space-y-2 mb-3">
          <div className="w-3/4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="w-1/2 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>

        <div className="space-y-2 text-xs mb-4">
          <div className="flex justify-between">
            <div className="w-12 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="w-20 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
          <div className="flex justify-between">
            <div className="w-12 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="w-10 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
        </div>

        <div className="flex gap-1.5 mt-auto">
          <div className="w-12 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="w-10 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
      </div>
    </div>
  )

  const SkeletonListItem = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
          <div className="flex-1 space-y-2">
            <div className="w-3/4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="w-24 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="w-16 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="w-12 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="w-20 h-5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            </div>
          </div>
        </div>
        <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
      </div>
    </div>
  )

  // Composant TFCGridCard intégré
  const TFCGridCard = ({ tfc }: { tfc: any }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.02,
        y: -4
      }}
      transition={{ duration: 0.2 }}
      className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col h-[220px] overflow-hidden relative"
    >
      {!tfc.doc_available && (
        <div className="absolute bottom-3 right-3 z-10">
          <AlertCircle className="text-red-500 dark:text-red-400" size={18} />
        </div>
      )}

      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <FileText className="text-red-600 dark:text-red-400" size={14} />
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              tfc.statut === 'approuvé' 
                ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' 
                : tfc.statut === 'en_attente' 
                ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:amber-300 border border-amber-200 dark:border-amber-800'
                : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
            }`}>
              {tfc.statut}
            </span>
          </div>
          
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
              <Eye size={10} />
              <span>{tfc.nombre_vues || 0}</span>
            </div>
          </div>
        </div>

        <h3 className="font-semibold serifo text-gray-900 dark:text-white mb-3 line-clamp-2 text- leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors min-h-[40px]">
          {tfc.titre}
        </h3>

        <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400 mb-2">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-500 whitespace-nowrap">Auteur</span>
            <span className="font-medium text-gray-900 dark:text-white truncate ml-2 text-right flex-1">{tfc.auteur}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-500 whitespace-nowrap">Année</span>
            <span className="font-medium text-gray-900 dark:text-white">{tfc.annees_academiques?.annee}</span>
          </div>
        </div>

        {tfc.mots_cles && tfc.mots_cles.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto">
            {tfc.mots_cles.slice(0, 2).map((mot: string, index: number) => (
              <span 
                key={index} 
                className="text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-2 py-1 rounded border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-800/30 transition-colors"
              >
                #{mot}
              </span>
            ))}
            {tfc.mots_cles.length > 2 && (
              <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded border border-gray-200 dark:border-gray-600">
                +{tfc.mots_cles.length - 2}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )

  // Composant TFCListItem intégré
  const TFCListItem = ({ tfc }: { tfc: any }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ 
        scale: 1.01,
        x: 4
      }}
      transition={{ duration: 0.2 }}
      className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all duration-200 relative"
    >
      {!tfc.doc_available && (
        <div className="absolute top-3 right-3 z-10">
          <AlertCircle className="text-red-500 dark:text-red-400" size={18} />
        </div>
      )}

      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg flex-shrink-0">
            <FileText className="text-red-600 dark:text-red-400" size={18} />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold serifo text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ">
              {tfc.titre}
            </h3>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <span className="font-medium text-gray-900 dark:text-gray-300">Par {tfc.auteur}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <span className="font-medium text-gray-900 dark:text-gray-400">
                  {tfc.annees_academiques?.annee}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <Eye size={12} className="text-gray-400" />
                <span className="font-medium text-gray-900 dark:text-gray-400">
                  {tfc.nombre_vues || 0} vues
                </span>
              </div>
              
              {/* <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  tfc.statut === 'approuvé' 
                    ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : tfc.statut === 'en_attente'
                    ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:amber-300 border border-amber-200 dark:border-amber-800'
                    : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
                }`}>
                  {tfc.statut}
                </span>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )

  // Composant Modal de tri
  const SortModal = () => (
    <AnimatePresence>
      {showSortModal && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black backdrop-blur-sm bg-opacity-50 z-40 md:bg-opacity-30"
            onClick={() => setShowSortModal(false)}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:absolute md:top-0 md:left-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2 md:bottom-auto md:w-80"
          >
            <div className="bg-white dark:bg-gray-800 rounded-t-3xl md:rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden md:rounded-b-xl">
              {/* Header avec poignée pour mobile */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 md:p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-semibold text-lg flex items-center gap-2">
                    <FiFilter size={20} />
                    Trier par
                  </h3>
                  <button
                    onClick={() => setShowSortModal(false)}
                    className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                {/* Poignée pour mobile */}
                <div className="md:hidden flex justify-center mt-2">
                  <div className="w-12 h-1 bg-white/30 rounded-full"></div>
                </div>
              </div>

              {/* Options de tri */}
              <div className="p-4 space-y-2 max-h-[60vh] overflow-y-auto">
                {sortOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 text-left ${
                      sortBy === option.value
                        ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
                        : 'bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                    }`}
                  >
                    <span className="text-lg">{option.icon}</span>
                    <span className="font-medium">{option.label}</span>
                    {sortBy === option.value && (
                      <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full" />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                  {filteredAndSortedTFC.length} TFC{filteredAndSortedTFC.length > 1 ? 's' : ''} trouvé{filteredAndSortedTFC.length > 1 ? 's' : ''}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  // Composant Modal de filtrage
  const FilterModal = () => (
    <AnimatePresence>
      {showFilterModal && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black backdrop-blur-sm bg-opacity-50 z-40 md:bg-opacity-30"
            onClick={() => setShowFilterModal(false)}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:absolute md:top-0 md:left-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2 md:bottom-auto md:w-96"
          >
            <div className="bg-white dark:bg-gray-800 rounded-t-3xl md:rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden md:rounded-b-xl max-h-[90vh]">
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-4 md:p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-semibold text-lg flex items-center gap-2">
                    <FiFilter size={20} />
                    Filtrer les TFCs
                  </h3>
                  <button
                    onClick={() => setShowFilterModal(false)}
                    className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                {/* Poignée pour mobile */}
                <div className="md:hidden flex justify-center mt-2">
                  <div className="w-12 h-1 bg-white/30 rounded-full"></div>
                </div>
              </div>

              {/* Contenu des filtres */}
              <div className="p-4 space-y-6 max-h-[60vh] overflow-y-auto">
                {/* Filtre par année */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Calendar size={16} />
                    Année académique
                  </label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="all">Toutes les années</option>
                    {availableFilters.years.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Filtre par département */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Building size={16} />
                    Département
                  </label>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="all">Tous les départements</option>
                    {availableFilters.departments.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Filtre par filière */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Users size={16} />
                    Filière
                  </label>
                  <select
                    value={selectedFiliere}
                    onChange={(e) => setSelectedFiliere(e.target.value)}
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="all">Toutes les filières</option>
                    {availableFilters.filieres.map((filiere) => (
                      <option key={filiere} value={filiere}>
                        {filiere}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Footer avec actions */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                <div className="flex gap-3">
                  <motion.button
                    onClick={resetFilters}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!hasActiveFilters}
                    className={`flex-1 py-2.5 px-4 rounded-lg border transition-all duration-200 font-medium text-sm ${
                      hasActiveFilters
                        ? 'bg-red-500 hover:bg-red-600 text-white border-red-500'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-600 cursor-not-allowed'
                    }`}
                  >
                    Réinitialiser
                  </motion.button>
                  <motion.button
                    onClick={() => setShowFilterModal(false)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-2.5 px-4 bg-purple-500 hover:bg-purple-600 text-white rounded-lg border border-purple-500 transition-all duration-200 font-medium text-sm"
                  >
                    Appliquer
                  </motion.button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
                  {filteredAndSortedTFC.length} TFC{filteredAndSortedTFC.length > 1 ? 's' : ''} correspondant{filteredAndSortedTFC.length > 1 ? 's' : ''} aux filtres
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  const renderTFCList = () => {
    if (isLoading) {
      switch (currentView) {
        case 'grid':
          return (
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8">
              {Array.from({ length: 6 }).map((_, index) => (
                <SkeletonGridCard key={index} />
              ))}
            </div>
          )
        
        case 'list':
          return (
            <div className="space-y-3 mb-8">
              {Array.from({ length: 6 }).map((_, index) => (
                <SkeletonListItem key={index} />
              ))}
            </div>
          )
      }
    }

    if (filteredAndSortedTFC.length === 0) {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-gray-400 dark:text-gray-500 mb-4">
            <FileText size={48} className="mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Aucun TFC trouvé
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            {searchQuery || hasActiveFilters 
              ? 'Essayez de modifier vos critères de recherche ou filtres' 
              : 'Aucun travail ne correspond à vos critères'
            }
          </p>
          {(searchQuery || hasActiveFilters) && (
            <motion.button
              onClick={resetFilters}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Réinitialiser les filtres
            </motion.button>
          )}
        </motion.div>
      )
    }

    switch (currentView) {
      case 'grid':
        return (
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8">
            <AnimatePresence>
              {currentItems.map((tfc, index) => (
                <motion.a
                  key={tfc.id}
                  href={`/tfc/${tfc.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="block"
                >
                  <TFCGridCard tfc={tfc} />
                </motion.a>
              ))}
            </AnimatePresence>
          </div>
        )
      
      case 'list':
        return (
          <div className="space-y-3 mb-8">
            <AnimatePresence>
              {currentItems.map((tfc, index) => (
                <motion.a
                  key={tfc.id}
                  href={`/tfc/${tfc.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="block"
                >
                  <TFCListItem tfc={tfc} />
                </motion.a>
              ))}
            </AnimatePresence>
          </div>
        )
    }
  }

  const viewButtons = [
    { view: 'grid' as ViewType, icon: Grid, label: 'Grille' },
    { view: 'list' as ViewType, icon: List, label: 'Liste' }
  ]

  return (
    <div className="relative">
      {/* Modals */}
      <SortModal />
      <FilterModal />

      {/* View Controls */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-6"
      >
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:flex-none min-w-[280px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
              <input
                type="text"
                placeholder={searchById ? "Rechercher par ID..." : "Rechercher un TFC..."}
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 pr-12 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200 text-sm"
              />
              
              {/* Bouton reset et switch ID */}
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                {searchQuery && (
                  <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={resetSearch}
                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    <RotateCcw size={16} />
                  </motion.button>
                )}
                
                <motion.button
                  onClick={() => setSearchById(!searchById)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-1.5 rounded-lg transition-all duration-200 ${
                    searchById 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
                  }`}
                  title={searchById ? "Recherche par ID activée" : "Recherche par texte"}
                >
                  <Hash size={14} />
                </motion.button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Bouton de filtrage */}
            <motion.button
              onClick={() => setShowFilterModal(true)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium shadow-sm ${
                hasActiveFilters
                  ? 'bg-purple-500 hover:bg-purple-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
            >
              <FiFilter size={16} />
              <span className="hidden sm:block">Filtrer</span>
              {hasActiveFilters && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-2 h-2 bg-white rounded-full"
                />
              )}
            </motion.button>

            {/* Bouton de tri */}
            <motion.button
              onClick={() => setShowSortModal(true)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all duration-200 text-sm font-medium shadow-sm"
            >
              <FiFilter size={16} />
              <span className="hidden sm:block">Trier</span>
            </motion.button>

            {/* Boutons de vue */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700/50 p-1 rounded-lg">
              {viewButtons.map(({ view, icon: Icon, label }) => (
                <motion.button
                  key={view}
                  onClick={() => handleViewChange(view)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-200 text-sm font-medium ${
                    currentView === view 
                      ? 'bg-white dark:bg-gray-600 shadow-sm text-blue-600 dark:text-blue-400' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                  title={label}
                >
                  <Icon size={16} />
                  <span className="hidden sm:block">{label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Indicateur de mode de recherche */}
        {searchById && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-3 flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400"
          >
            <Hash size={12} />
            <span>Mode recherche par ID activé</span>
          </motion.div>
        )}

        {/* Indicateurs de filtres actifs */}
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-3 flex flex-wrap gap-2"
          >
            {selectedYear !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs border border-purple-200 dark:border-purple-800">
                <Calendar size={10} />
                {selectedYear}
                <button
                  onClick={() => setSelectedYear('all')}
                  className="hover:text-purple-900 dark:hover:text-purple-100"
                >
                  <X size={10} />
                </button>
              </span>
            )}
            {selectedDepartment !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs border border-purple-200 dark:border-purple-800">
                <Building size={10} />
                {selectedDepartment}
                <button
                  onClick={() => setSelectedDepartment('all')}
                  className="hover:text-purple-900 dark:hover:text-purple-100"
                >
                  <X size={10} />
                </button>
              </span>
            )}
            {selectedFiliere !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs border border-purple-200 dark:border-purple-800">
                <Users size={10} />
                {selectedFiliere}
                <button
                  onClick={() => setSelectedFiliere('all')}
                  className="hover:text-purple-900 dark:hover:text-purple-100"
                >
                  <X size={10} />
                </button>
              </span>
            )}
            <button
              onClick={resetFilters}
              className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-medium"
            >
              Tout effacer
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Header avec statistiques et tri actif */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6"
      >
        <div className="flex items-center gap-3">
          <div className="text-gray-600 dark:text-gray-400">
            <span className="text-2xl font-medium text-gray-900 dark:text-white">
              {filteredAndSortedTFC.length}
            </span>
            <span className="ml-2 text-sm">TFC trouvé{filteredAndSortedTFC.length > 1 ? 's' : ''}</span>
          </div>
          {user && (
            <span className={`px-3 py-1 rounded-lg text-xs font-medium ${accessBadge.light} dark:${accessBadge.dark}`}>
              {accessBadge.text}
            </span>
          )}
        </div>
        
        {/* Affichage du tri actif */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            Tri: <span className="text-blue-600 dark:text-blue-400">
              {sortOptions.find(opt => opt.value === sortBy)?.label}
            </span>
          </span>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {renderTFCList()}
      </AnimatePresence>

      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <PaginationClient 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </motion.div>
      )}
    </div>
  )
}