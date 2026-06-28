
// // components/admin/UsersTable.tsx
// 'use client'

// import { useState, useEffect } from 'react'
// import { supabase } from '@/lib/supabase'
// import { createUserOnly } from '@/lib/auth-actions'
// import { 
//   Pencil, 
//   Trash2,  
//   Eye,
//   ChevronUp,
//   ChevronDown,
//   UserCircle,
//   Users,
//   UserCog,
//   GraduationCap,
//   Shield,
//   Plus,
//   X,
//   TrendingUp,
//   Search,
//   Filter,
//   Mail,
//   Calendar,
//   Building2,
//   BookOpen,
//   Fingerprint,
//   Loader2,
//   ChevronLeft,
//   LayoutGrid,
//   List,
//   MapPin,
//   AlertCircle,
//   CheckCircle2
// } from 'lucide-react'

// // Types
// interface User {
//   id: string
//   full_name: string | null
//   email: string
//   role: 'admin' | 'teacher' | 'student'
//   promotion: string | null
//   matricule: string | null
//   profile_image: string | null
//   created_at: string
//   updated_at: string
//   department_id: string | null
//   filiere_id: string | null
//   department?: {
//     id: string
//     name: string
//     faculty?: {
//       id: string
//       name: string
//     }
//   } | null
//   filiere?: {
//     id: string
//     name: string
//     department?: {
//       id: string
//       name: string
//       faculty?: {
//         id: string
//         name: string
//       }
//     }
//   } | null
// }

// interface Faculty {
//   id: string
//   name: string
// }

// interface Department {
//   id: string
//   name: string
//   faculty_id: string
// }

// interface Filiere {
//   id: string
//   name: string
//   department_id: string
// }

// interface Stats {
//   total: number
//   students: number
//   teachers: number
//   admins: number
//   newThisMonth: number
//   activeThisMonth: number
// }

// const ROLES = [
//   { value: 'student', label: 'Étudiant', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '🎓' },
//   { value: 'teacher', label: 'Enseignant', color: 'bg-violet-50 text-violet-700 border-violet-200', icon: '📚' },
//   { value: 'admin', label: 'Administrateur', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: '🛡️' }
// ]

// const PROMOTIONS = ['L1', 'L2', 'L3', 'L4', 'M1', 'M2']

// const MOIS = [
//   'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
//   'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
// ]

// // Skeleton pour le chargement
// function StatsSkeleton() {
//   return (
//     <div className="space-y-4 mb-6">
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
//         {[...Array(6)].map((_, i) => (
//           <div key={i} className="bg-white border border-gray-200 p-3 animate-pulse">
//             <div className="flex items-center justify-between">
//               <div className="h-8 w-16 bg-gray-200 rounded" />
//               <div className="h-5 w-5 bg-gray-200 rounded" />
//             </div>
//             <div className="h-3 w-24 bg-gray-200 rounded mt-2" />
//           </div>
//         ))}
//       </div>
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//         {[...Array(4)].map((_, i) => (
//           <div key={i} className="bg-gray-50/50 border border-gray-100 p-3 animate-pulse">
//             <div className="h-7 w-20 bg-gray-200 rounded" />
//             <div className="h-3 w-16 bg-gray-200 rounded mt-2" />
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// function TableSkeleton() {
//   return (
//     <div className="bg-white border border-gray-200 overflow-hidden animate-pulse">
//       <div className="p-4 border-b border-gray-200">
//         <div className="h-4 w-32 bg-gray-200 rounded" />
//       </div>
//       <div className="p-4 space-y-4">
//         {[...Array(8)].map((_, i) => (
//           <div key={i} className="flex items-center gap-4">
//             <div className="h-4 w-4 bg-gray-200 rounded" />
//             <div className="flex items-center gap-3 flex-1">
//               <div className="h-8 w-8 bg-gray-200 rounded-full" />
//               <div className="space-y-2 flex-1">
//                 <div className="h-4 w-32 bg-gray-200 rounded" />
//                 <div className="h-3 w-48 bg-gray-200 rounded" />
//               </div>
//             </div>
//             <div className="h-6 w-20 bg-gray-200 rounded" />
//             <div className="h-6 w-16 bg-gray-200 rounded" />
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// // Composant pour les statistiques
// function EnhancedStatsCards({ stats }: { stats: Stats | null }) {
//   if (!stats) return <StatsSkeleton />

//   return (
//     <div className="space-y-4 mb-6">
//       {/* Première ligne - Cartes principales */}
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
//         <div className="bg-white border border-gray-200 p-3 hover:shadow-sm transition-shadow">
//           <div className="flex items-center justify-between">
//             <div className="text-2xl font-light">{stats.total}</div>
//             <Users size={20} className="text-gray-400" />
//           </div>
//           <div className="text-xs text-gray-500 mt-1">Total utilisateurs</div>
//         </div>
        
//         <div className="bg-emerald-50 border border-emerald-200 p-3">
//           <div className="flex items-center justify-between">
//             <div className="text-2xl font-light text-emerald-700">{stats.students}</div>
//             <GraduationCap size={20} className="text-emerald-400" />
//           </div>
//           <div className="text-xs text-emerald-600 mt-1">Étudiants</div>
//         </div>
        
//         <div className="bg-violet-50 border border-violet-200 p-3">
//           <div className="flex items-center justify-between">
//             <div className="text-2xl font-light text-violet-700">{stats.teachers}</div>
//             <UserCog size={20} className="text-violet-400" />
//           </div>
//           <div className="text-xs text-violet-600 mt-1">Enseignants</div>
//         </div>
        
//         <div className="bg-amber-50 border border-amber-200 p-3">
//           <div className="flex items-center justify-between">
//             <div className="text-2xl font-light text-amber-700">{stats.admins}</div>
//             <Shield size={20} className="text-amber-400" />
//           </div>
//           <div className="text-xs text-amber-600 mt-1">Administrateurs</div>
//         </div>
        
//         <div className="bg-blue-50 border border-blue-200 p-3">
//           <div className="flex items-center justify-between">
//             <div className="text-2xl font-light text-blue-700">{stats.newThisMonth}</div>
//             <Calendar size={20} className="text-blue-400" />
//           </div>
//           <div className="text-xs text-blue-600 mt-1">Nouveaux ce mois</div>
//         </div>
        
//         <div className="bg-purple-50 border border-purple-200 p-3">
//           <div className="flex items-center justify-between">
//             <div className="text-2xl font-light text-purple-700">{stats.activeThisMonth}</div>
//             <CheckCircle2 size={20} className="text-purple-400" />
//           </div>
//           <div className="text-xs text-purple-600 mt-1">Actifs ce mois</div>
//         </div>
//       </div>

//       {/* Deuxième ligne - Informations complémentaires */}
//       <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//         <div className="bg-indigo-50/50 border border-indigo-100 p-3">
//           <div className="text-xl font-light text-indigo-700">
//             {stats.total > 0 ? Math.round((stats.students / stats.total) * 100) : 0}%
//           </div>
//           <div className="text-xs text-indigo-600 flex items-center gap-1">
//             <GraduationCap size={12} /> % Étudiants
//           </div>
//         </div>
//         <div className="bg-orange-50/50 border border-orange-100 p-3">
//           <div className="text-xl font-light text-orange-700">
//             {stats.total > 0 ? Math.round((stats.teachers / stats.total) * 100) : 0}%
//           </div>
//           <div className="text-xs text-orange-600 flex items-center gap-1">
//             <UserCog size={12} /> % Enseignants
//           </div>
//         </div>
//         <div className="bg-gray-50/50 border border-gray-100 p-3">
//           <div className="text-xl font-light text-gray-700">
//             {stats.total > 0 ? Math.round((stats.admins / stats.total) * 100) : 0}%
//           </div>
//           <div className="text-xs text-gray-500 flex items-center gap-1">
//             <Shield size={12} /> % Admins
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// // Composant pour la vue en liste
// function UsersListView({ 
//   users, 
//   onViewDetails,
//   onEdit,
//   onDelete,
//   selectedUsers,
//   onSelectUser,
//   onSelectAll,
//   hoveredUser,
//   setHoveredUser,
//   imageErrors,
//   onImageError,
//   sortField,
//   sortDirection,
//   onSort,
//   loading
// }: { 
//   users: User[]
//   onViewDetails: (user: User) => void
//   onEdit: (user: User) => void
//   onDelete: (user: User) => void
//   selectedUsers: string[]
//   onSelectUser: (userId: string) => void
//   onSelectAll: (checked: boolean) => void
//   hoveredUser: string | null
//   setHoveredUser: (id: string | null) => void
//   imageErrors: Record<string, boolean>
//   onImageError: (userId: string) => void
//   sortField: string
//   sortDirection: 'asc' | 'desc'
//   onSort: (field: string) => void
//   loading?: boolean
// }) {
//   const getInitials = (name: string | null) => {
//     if (!name) return '?'
//     return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
//   }

//   const formatDate = (dateString: string) => {
//     if (!dateString) return '—'
//     const date = new Date(dateString)
//     return date.toLocaleDateString('fr-FR', {
//       day: 'numeric',
//       month: 'short',
//       year: 'numeric'
//     })
//   }

//   const getRoleInfo = (role: string) => {
//     return ROLES.find(r => r.value === role) || ROLES[0]
//   }

//   const SortIcon = ({ field }: { field: string }) => {
//     if (sortField !== field) return null
//     return sortDirection === 'asc' ? 
//       <ChevronUp size={14} /> : 
//       <ChevronDown size={14} />
//   }

//   if (loading) return <TableSkeleton />

//   if (users.length === 0) {
//     return (
//       <div className="border border-gray-200 py-16 text-center bg-white">
//         <Users size={48} className="mx-auto text-gray-300 mb-3" />
//         <p className="text-gray-400">Aucun utilisateur trouvé</p>
//       </div>
//     )
//   }

//   return (
//     <div className="bg-white border border-gray-200 overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead>
//             <tr className="border-b border-gray-200 bg-gray-50/50">
//               <th className="px-4 py-3">
//                 <input
//                   type="checkbox"
//                   checked={selectedUsers.length === users.length && users.length > 0}
//                   onChange={(e) => onSelectAll(e.target.checked)}
//                   className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
//                 />
//               </th>
//               <th 
//                 className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
//                 onClick={() => onSort('full_name')}
//               >
//                 <div className="flex items-center gap-1">
//                   Utilisateur
//                   <SortIcon field="full_name" />
//                 </div>
//               </th>
//               <th 
//                 className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
//                 onClick={() => onSort('role')}
//               >
//                 <div className="flex items-center gap-1">
//                   Rôle
//                   <SortIcon field="role" />
//                 </div>
//               </th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
//                 Email
//               </th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
//                 Département / Faculté
//               </th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
//                 Filière
//               </th>
//               <th 
//                 className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
//                 onClick={() => onSort('created_at')}
//               >
//                 <div className="flex items-center gap-1">
//                   Inscription
//                   <SortIcon field="created_at" />
//                 </div>
//               </th>
//               <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 w-20">
                
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((user) => {
//               const isHovered = hoveredUser === user.id
//               const initials = getInitials(user.full_name)
//               const hasImageError = imageErrors[user.id]
//               const roleInfo = getRoleInfo(user.role)
              
//               return (
//                 <tr 
//                   key={user.id} 
//                   className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
//                   onMouseEnter={() => setHoveredUser(user.id)}
//                   onMouseLeave={() => setHoveredUser(null)}
//                 >
//                   <td className="px-4 py-3">
//                     <input
//                       type="checkbox"
//                       checked={selectedUsers.includes(user.id)}
//                       onChange={() => onSelectUser(user.id)}
//                       className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
//                     />
//                   </td>
//                   <td className="px-4 py-3">
//                     <div className="flex items-center gap-3">
//                       {user.profile_image && !hasImageError ? (
//                         <img
//                           className="w-8 h-8 rounded-full object-cover border border-gray-200"
//                           src={user.profile_image}
//                           alt=""
//                           onError={() => onImageError(user.id)}
//                         />
//                       ) : (
//                         <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
//                           <span className="text-xs font-medium text-gray-600">
//                             {initials}
//                           </span>
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-sm font-medium text-gray-900">
//                           {user.full_name || 'Sans nom'}
//                         </p>
//                         {user.role === 'student' && user.matricule && (
//                           <p className="text-xs text-gray-500 flex items-center gap-1">
//                             <Fingerprint size={10} />
//                             {user.matricule}
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-4 py-3">
//                     <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs border ${roleInfo.color}`}>
//                       <span>{roleInfo.icon}</span>
//                       {roleInfo.label}
//                     </span>
//                     {user.role === 'student' && user.promotion && (
//                       <p className="text-xs text-gray-500 mt-1">{user.promotion}</p>
//                     )}
//                   </td>
//                   <td className="px-4 py-3">
//                     <p className="text-sm text-gray-600 truncate max-w-[200px]">
//                       {user.email}
//                     </p>
//                   </td>
//                   <td className="px-4 py-3">
//                     <p className="text-sm text-gray-600">
//                       {user.department?.name || '—'}
//                     </p>
//                     {user.department?.faculty?.name && (
//                       <p className="text-xs text-gray-400">
//                         {user.department.faculty.name}
//                       </p>
//                     )}
//                   </td>
//                   <td className="px-4 py-3">
//                     <p className="text-sm text-gray-600">
//                       {user.filiere?.name || '—'}
//                     </p>
//                     {user.filiere?.department?.name && (
//                       <p className="text-xs text-gray-400">
//                         {user.filiere.department.name}
//                       </p>
//                     )}
//                   </td>
//                   <td className="px-4 py-3">
//                     <p className="text-sm text-gray-500">
//                       {formatDate(user.created_at)}
//                     </p>
//                   </td>
//                   <td className="px-4 py-3">
//                     <div className={`flex items-center gap-0.5 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
//                       <button 
//                         onClick={() => onViewDetails(user)}
//                         className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
//                         title="Voir détails"
//                       >
//                         <Eye size={16} />
//                       </button>
//                       <button 
//                         onClick={() => onEdit(user)}
//                         className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
//                         title="Modifier"
//                       >
//                         <Pencil size={16} />
//                       </button>
//                       <button 
//                         onClick={() => onDelete(user)}
//                         className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
//                         title="Supprimer"
//                       >
//                         <Trash2 size={16} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

// // Composant pour la vue en cartes
// function UsersGridView({ 
//   users, 
//   onViewDetails,
//   onEdit,
//   onDelete,
//   selectedUsers,
//   onSelectUser,
//   hoveredUser,
//   setHoveredUser,
//   imageErrors,
//   onImageError,
//   loading
// }: { 
//   users: User[]
//   onViewDetails: (user: User) => void
//   onEdit: (user: User) => void
//   onDelete: (user: User) => void
//   selectedUsers: string[]
//   onSelectUser: (userId: string) => void
//   hoveredUser: string | null
//   setHoveredUser: (id: string | null) => void
//   imageErrors: Record<string, boolean>
//   onImageError: (userId: string) => void
//   loading?: boolean
// }) {
//   const getInitials = (name: string | null) => {
//     if (!name) return '?'
//     return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
//   }

//   const getRoleInfo = (role: string) => {
//     return ROLES.find(r => r.value === role) || ROLES[0]
//   }

//   if (loading) {
//     return (
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//         {[...Array(8)].map((_, i) => (
//           <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 animate-pulse">
//             <div className="flex items-start gap-3">
//               <div className="h-12 w-12 bg-gray-200 rounded-full" />
//               <div className="flex-1 space-y-2">
//                 <div className="h-4 w-32 bg-gray-200 rounded" />
//                 <div className="h-3 w-48 bg-gray-200 rounded" />
//               </div>
//             </div>
//             <div className="mt-3 space-y-2">
//               <div className="flex justify-between">
//                 <div className="h-5 w-20 bg-gray-200 rounded" />
//                 <div className="h-5 w-16 bg-gray-200 rounded" />
//               </div>
//               <div className="h-3 w-24 bg-gray-200 rounded" />
//               <div className="h-3 w-36 bg-gray-200 rounded" />
//             </div>
//           </div>
//         ))}
//       </div>
//     )
//   }

//   if (users.length === 0) {
//     return (
//       <div className="border border-gray-200 py-16 text-center bg-white">
//         <Users size={48} className="mx-auto text-gray-300 mb-3" />
//         <p className="text-gray-400">Aucun utilisateur trouvé</p>
//       </div>
//     )
//   }

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//       {users.map((user) => {
//         const initials = getInitials(user.full_name)
//         const hasImageError = imageErrors[user.id]
//         const roleInfo = getRoleInfo(user.role)
//         const isSelected = selectedUsers.includes(user.id)
//         const isHovered = hoveredUser === user.id
        
//         return (
//           <div
//             key={user.id}
//             className={`bg-white border rounded-lg overflow-hidden transition-all duration-200 hover:shadow-md
//               ${isSelected ? 'border-black ring-1 ring-black' : 'border-gray-200'}`}
//             onMouseEnter={() => setHoveredUser(user.id)}
//             onMouseLeave={() => setHoveredUser(null)}
//           >
//             <div className="p-4">
//               <div className="flex items-start gap-3">
//                 <div className="relative">
//                   <input
//                     type="checkbox"
//                     checked={isSelected}
//                     onChange={() => onSelectUser(user.id)}
//                     className="absolute -top-1 -left-1 w-4 h-4 rounded border-gray-300 text-black focus:ring-black z-10"
//                   />
//                   {user.profile_image && !hasImageError ? (
//                     <img
//                       className="w-12 h-12 rounded-full object-cover border-2 border-gray-100"
//                       src={user.profile_image}
//                       alt=""
//                       onError={() => onImageError(user.id)}
//                     />
//                   ) : (
//                     <div className="w-12 h-12 rounded-full bg-gray-100 border-2 border-gray-100 flex items-center justify-center">
//                       <span className="text-sm font-medium text-gray-600">
//                         {initials}
//                       </span>
//                     </div>
//                   )}
//                 </div>
                
//                 <div className="flex-1 min-w-0">
//                   <h3 className="font-medium text-gray-900 truncate">
//                     {user.full_name || 'Sans nom'}
//                   </h3>
//                   <p className="text-xs text-gray-500 truncate mt-0.5">
//                     {user.email}
//                   </p>
//                 </div>
//               </div>
              
//               <div className="mt-3 space-y-1.5">
//                 <div className="flex items-center justify-between">
//                   <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs border ${roleInfo.color}`}>
//                     <span>{roleInfo.icon}</span>
//                     {roleInfo.label}
//                   </span>
//                 </div>
                
//                 {user.role === 'student' && user.matricule && (
//                   <p className="text-xs text-gray-500 flex items-center gap-1">
//                     <Fingerprint size={10} />
//                     {user.matricule}
//                     {user.promotion && <span className="ml-2">• {user.promotion}</span>}
//                   </p>
//                 )}
                
//                 {user.department?.name && (
//                   <p className="text-xs text-gray-500 flex items-center gap-1">
//                     <Building2 size={10} />
//                     {user.department.name}
//                     {user.department.faculty?.name && (
//                       <span className="text-gray-400">({user.department.faculty.name})</span>
//                     )}
//                   </p>
//                 )}
                
//                 {user.filiere?.name && (
//                   <p className="text-xs text-gray-500 flex items-center gap-1">
//                     <BookOpen size={10} />
//                     {user.filiere.name}
//                   </p>
//                 )}
//               </div>
//             </div>
            
//             <div className={`border-t border-gray-100 bg-gray-50/30 px-4 py-2 flex items-center justify-end gap-1 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
//               <button 
//                 onClick={() => onViewDetails(user)}
//                 className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
//                 title="Voir détails"
//               >
//                 <Eye size={14} />
//               </button>
//               <button 
//                 onClick={() => onEdit(user)}
//                 className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
//                 title="Modifier"
//               >
//                 <Pencil size={14} />
//               </button>
//               <button 
//                 onClick={() => onDelete(user)}
//                 className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
//                 title="Supprimer"
//               >
//                 <Trash2 size={14} />
//               </button>
//             </div>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// // Modal de détails
// function DetailsModal({ user, onClose, onEdit }: { user: User | null, onClose: () => void, onEdit: (user: User) => void }) {
//   if (!user) return null

//   const roleInfo = ROLES.find(r => r.value === user.role) || ROLES[0]
//   const initials = user.full_name?.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?'

//   const formatDate = (dateString: string) => {
//     if (!dateString) return '—'
//     const date = new Date(dateString)
//     return date.toLocaleDateString('fr-FR', {
//       weekday: 'long',
//       day: 'numeric',
//       month: 'long',
//       year: 'numeric'
//     })
//   }

//   return (
//     <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
//         <div className="flex justify-between items-center p-4 border-b border-gray-200">
//           <h3 className="text-lg font-light">Détails de l'utilisateur</h3>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-black transition-colors"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <div className="flex-1 overflow-y-auto p-6">
//           <div className="flex items-center gap-4 mb-6">
//             <div className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
//               {user.profile_image ? (
//                 <img
//                   src={user.profile_image}
//                   alt=""
//                   className="w-full h-full rounded-full object-cover"
//                 />
//               ) : (
//                 <span className="text-xl font-medium text-gray-600">{initials}</span>
//               )}
//             </div>
//             <div>
//               <h2 className="text-xl font-medium">{user.full_name || 'Sans nom'}</h2>
//               <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs border mt-1 ${roleInfo.color}`}>
//                 <span>{roleInfo.icon}</span>
//                 {roleInfo.label}
//               </span>
//             </div>
//           </div>

//           <div className="mb-6">
//             <div className="flex items-center gap-3">
//               <Mail size={18} className="text-gray-400" />
//               <div>
//                 <div className="text-xs text-gray-500">Email</div>
//                 <div className="text-sm">{user.email}</div>
//               </div>
//             </div>
//           </div>

//           {user.role === 'student' && (
//             <div className="grid grid-cols-2 gap-4 mb-6">
//               <div className="flex items-center gap-3">
//                 <Fingerprint size={18} className="text-gray-400" />
//                 <div>
//                   <div className="text-xs text-gray-500">Matricule</div>
//                   <div className="text-sm">{user.matricule || '—'}</div>
//                 </div>
//               </div>
//               <div className="flex items-center gap-3">
//                 <GraduationCap size={18} className="text-gray-400" />
//                 <div>
//                   <div className="text-xs text-gray-500">Promotion</div>
//                   <div className="text-sm">{user.promotion || '—'}</div>
//                 </div>
//               </div>
//             </div>
//           )}

//           <div className="space-y-3 border-t border-gray-100 pt-4">
//             <div className="flex items-center gap-3">
//               <Building2 size={18} className="text-gray-400" />
//               <div>
//                 <div className="text-xs text-gray-500">Département</div>
//                 <div className="text-sm">{user.department?.name || '—'}</div>
//                 {user.department?.faculty?.name && (
//                   <div className="text-xs text-gray-400">{user.department.faculty.name}</div>
//                 )}
//               </div>
//             </div>
//             <div className="flex items-center gap-3">
//               <BookOpen size={18} className="text-gray-400" />
//               <div>
//                 <div className="text-xs text-gray-500">Filière</div>
//                 <div className="text-sm">{user.filiere?.name || '—'}</div>
//               </div>
//             </div>
//             <div className="flex items-center gap-3">
//               <Calendar size={18} className="text-gray-400" />
//               <div>
//                 <div className="text-xs text-gray-500">Inscription</div>
//                 <div className="text-sm">{formatDate(user.created_at)}</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
//           <button
//             onClick={() => {
//               onClose()
//               onEdit(user)
//             }}
//             className="px-4 py-2 text-sm border border-gray-300 hover:border-black transition-colors"
//           >
//             Modifier
//           </button>
//           <button
//             onClick={onClose}
//             className="px-4 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors"
//           >
//             Fermer
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// // Dans le composant UserFormModal, remplacer par cette version corrigée :

// function UserFormModal({ 
//   isOpen, 
//   onClose, 
//   onSubmit, 
//   user, 
//   loading,
//   faculties,
//   departments,
//   filieres,
//   onFacultyChange,
//   onDepartmentChange,
//   formData,
//   setFormData
// }: { 
//   isOpen: boolean
//   onClose: () => void
//   onSubmit: (formData: any) => void
//   user: User | null
//   loading: boolean
//   faculties: Faculty[]
//   departments: Department[]
//   filieres: Filiere[]
//   onFacultyChange: (facultyId: string) => void
//   onDepartmentChange: (departmentId: string) => void
//   formData: any
//   setFormData: (data: any) => void
// }) {
//   const [showPassword, setShowPassword] = useState(false)

//   if (!isOpen) return null

//   return (
//     <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
//         <div className="flex justify-between items-center p-4 border-b border-gray-200">
//           <h3 className="text-lg font-light">
//             {user ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}
//           </h3>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-black transition-colors"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <div className="flex-1 overflow-y-auto p-6">
//           <div className="space-y-4">
//             <div>
//               <label className="block text-xs text-gray-500 mb-1">Nom complet</label>
//               <input
//                 type="text"
//                 value={formData.full_name}
//                 onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
//                 placeholder="John Doe"
//               />
//             </div>

//             <div>
//               <label className="block text-xs text-gray-500 mb-1">Email</label>
//               <input
//                 type="email"
//                 value={formData.email}
//                 onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
//                 placeholder="john@example.com"
//               />
//             </div>

//             {!user && (
//               <>
//                 <div>
//                   <label className="block text-xs text-gray-500 mb-1">Mot de passe</label>
//                   <div className="relative">
//                     <input
//                       type={showPassword ? "text" : "password"}
//                       value={formData.password}
//                       onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                       className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black pr-16"
//                       placeholder="••••••••"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
//                     >
//                       {showPassword ? 'Masquer' : 'Afficher'}
//                     </button>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs text-gray-500 mb-1">Confirmer le mot de passe</label>
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     value={formData.confirmPassword}
//                     onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
//                     placeholder="••••••••"
//                   />
//                 </div>
//               </>
//             )}

//             {user && (
//               <div className="bg-amber-50 border border-amber-200 p-3">
//                 <p className="text-xs text-amber-700 flex items-center gap-1">
//                   <AlertCircle size={12} />
//                   Laissez le mot de passe vide pour le conserver inchangé
//                 </p>
//                 <div className="relative mt-2">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     value={formData.password}
//                     onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black pr-16"
//                     placeholder="Nouveau mot de passe (optionnel)"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
//                   >
//                     {showPassword ? 'Masquer' : 'Afficher'}
//                   </button>
//                 </div>
//               </div>
//             )}

//             <div>
//               <label className="block text-xs text-gray-500 mb-1">Rôle</label>
//               <select
//                 value={formData.role}
//                 onChange={(e) => setFormData({ ...formData, role: e.target.value as 'admin' | 'teacher' | 'student' })}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
//               >
//                 <option value="student">Étudiant</option>
//                 <option value="teacher">Enseignant</option>
//                 <option value="admin">Administrateur</option>
//               </select>
//             </div>

//             {formData.role === 'student' && (
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs text-gray-500 mb-1">Promotion</label>
//                   <select
//                     value={formData.promotion}
//                     onChange={(e) => setFormData({ ...formData, promotion: e.target.value })}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
//                   >
//                     <option value="">Sélectionner</option>
//                     {PROMOTIONS.map(p => (
//                       <option key={p} value={p}>{p}</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-xs text-gray-500 mb-1">Matricule</label>
//                   <input
//                     type="text"
//                     value={formData.matricule}
//                     onChange={(e) => setFormData({ ...formData, matricule: e.target.value })}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
//                     placeholder="Ex: 2024001"
//                   />
//                 </div>
//               </div>
//             )}

//             <div className="space-y-3">
//               <div>
//                 <label className="block text-xs text-gray-500 mb-1">Faculté</label>
//                 <select
//                   value={formData.faculty_id}
//                   onChange={(e) => {
//                     setFormData({ ...formData, faculty_id: e.target.value, department_id: '', filiere_id: '' })
//                     onFacultyChange(e.target.value)
//                   }}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
//                 >
//                   <option value="">Sélectionner une faculté</option>
//                   {faculties.map(f => (
//                     <option key={f.id} value={f.id}>{f.name}</option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-xs text-gray-500 mb-1">Département</label>
//                 <select
//                   value={formData.department_id}
//                   onChange={(e) => {
//                     setFormData({ ...formData, department_id: e.target.value, filiere_id: '' })
//                     onDepartmentChange(e.target.value)
//                   }}
//                   disabled={!formData.faculty_id}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white disabled:bg-gray-100 disabled:text-gray-400"
//                 >
//                   <option value="">Sélectionner un département</option>
//                   {departments.map(d => (
//                     <option key={d.id} value={d.id}>{d.name}</option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-xs text-gray-500 mb-1">Filière</label>
//                 <select
//                   value={formData.filiere_id}
//                   onChange={(e) => setFormData({ ...formData, filiere_id: e.target.value })}
//                   disabled={!formData.department_id}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white disabled:bg-gray-100 disabled:text-gray-400"
//                 >
//                   <option value="">Sélectionner une filière</option>
//                   {filieres.map(f => (
//                     <option key={f.id} value={f.id}>{f.name}</option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 text-sm border border-gray-300 hover:border-black transition-colors"
//           >
//             Annuler
//           </button>
//           <button
//             onClick={() => onSubmit(formData)}
//             disabled={loading}
//             className="px-4 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//           >
//             {loading && <Loader2 size={14} className="animate-spin" />}
//             {loading ? 'Enregistrement...' : (user ? 'Enregistrer' : 'Créer')}
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// // Modal de confirmation de suppression
// function DeleteConfirmModal({ 
//   isOpen, 
//   onClose, 
//   onConfirm, 
//   user, 
//   loading,
//   count 
// }: { 
//   isOpen: boolean
//   onClose: () => void
//   onConfirm: () => void
//   user: User | null
//   loading: boolean
//   count?: number
// }) {
//   if (!isOpen) return null

//   return (
//     <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-white w-full max-w-md shadow-xl">
//         <div className="p-6">
//           <div className="flex items-center gap-3 mb-4">
//             <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
//               <AlertCircle size={20} className="text-red-600" />
//             </div>
//             <h3 className="text-lg font-light">Confirmer la suppression</h3>
//           </div>
          
//           <p className="text-sm text-gray-600">
//             {count && count > 1 ? (
//               <>Êtes-vous sûr de vouloir supprimer <span className="font-medium text-gray-900">{count} utilisateurs</span> ?</>
//             ) : (
//               <>Êtes-vous sûr de vouloir supprimer <span className="font-medium text-gray-900">{user?.full_name || user?.email}</span> ?</>
//             )}
//           </p>
//           <p className="text-xs text-gray-400 mt-2">
//             Cette action est irréversible.
//           </p>
//         </div>

//         <div className="p-4 border-t border-gray-200 bg-gray-50/50 flex justify-end gap-2">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 text-sm border border-gray-300 hover:border-black bg-white transition-colors"
//           >
//             Annuler
//           </button>
//           <button
//             onClick={onConfirm}
//             disabled={loading}
//             className="px-4 py-2 text-sm bg-red-600 text-white hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//           >
//             {loading && <Loader2 size={14} className="animate-spin" />}
//             {loading ? 'Suppression...' : 'Supprimer'}
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// // Composant principal
// export default function UsersTable({ users: initialUsers }: { users: User[] }) {
//   const [users, setUsers] = useState<User[]>(initialUsers)
//   const [currentView, setCurrentView] = useState<'liste' | 'grille'>('liste')
//   const [sortField, setSortField] = useState('created_at')
//   const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
//   const [selectedUsers, setSelectedUsers] = useState<string[]>([])
//   const [hoveredUser, setHoveredUser] = useState<string | null>(null)
//   const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})
//   const [loading, setLoading] = useState(false)
//   const [initialLoading, setInitialLoading] = useState(true)
  
//   // Modals
//   const [showAddModal, setShowAddModal] = useState(false)
//   const [showEditModal, setShowEditModal] = useState(false)
//   const [showViewModal, setShowViewModal] = useState(false)
//   const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
//   const [selectedUser, setSelectedUser] = useState<User | null>(null)
  
//   // Filtres
//   const [searchTerm, setSearchTerm] = useState('')
//   const [filterRole, setFilterRole] = useState<string>('')
//   const [showFilters, setShowFilters] = useState(false)
  
//   // Données pour les sélecteurs
//   const [faculties, setFaculties] = useState<Faculty[]>([])
//   const [departments, setDepartments] = useState<Department[]>([])
//   const [filieres, setFilieres] = useState<Filiere[]>([])
//   const [formData, setFormData] = useState({
//     full_name: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     role: 'student' as 'admin' | 'teacher' | 'student',
//     promotion: '',
//     faculty_id: '',
//     department_id: '',
//     filiere_id: '',
//     matricule: ''
//   })
//   const [showPassword, setShowPassword] = useState(false)

//   // Simulation du chargement initial
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setInitialLoading(false)
//     }, 800)
//     return () => clearTimeout(timer)
//   }, [])

//   // Calcul des statistiques
//   const calculateStats = (): Stats => {
//     const aujourdhui = new Date()
//     const debutMois = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), 1)
    
//     const total = users.length
//     const students = users.filter(u => u.role === 'student').length
//     const teachers = users.filter(u => u.role === 'teacher').length
//     const admins = users.filter(u => u.role === 'admin').length
    
//     const newThisMonth = users.filter(u => {
//       const createdAt = new Date(u.created_at)
//       return createdAt >= debutMois
//     }).length
    
//     const activeThisMonth = users.filter(u => {
//       const lastActivity = new Date(u.updated_at || u.created_at)
//       const diffDays = Math.floor((aujourdhui.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24))
//       return diffDays <= 30
//     }).length
    
//     return {
//       total,
//       students,
//       teachers,
//       admins,
//       newThisMonth,
//       activeThisMonth
//     }
//   }

//   const stats = initialLoading ? null : calculateStats()

//   useEffect(() => {
//     refreshUsers()
//     loadFaculties()
//   }, [])

//   const refreshUsers = async () => {
//     const { data } = await supabase
//       .from('users')
//       .select(`
//         *,
//         department:departments(
//           id,
//           name,
//           faculty:faculties(id, name)
//         ),
//         filiere:filieres(
//           id,
//           name,
//           department:departments(
//             id,
//             name,
//             faculty:faculties(id, name)
//           )
//         )
//       `)
//       .order('created_at', { ascending: false })
    
//     if (data) setUsers(data as User[])
//   }

//   const loadFaculties = async () => {
//     const { data } = await supabase.from('faculties').select('*').order('name')
//     if (data) setFaculties(data)
//   }

//   const loadDepartments = async (facultyId: string) => {
//     const { data } = await supabase.from('departments').select('*').eq('faculty_id', facultyId).order('name')
//     if (data) setDepartments(data)
//   }

//   const loadFilieres = async (departmentId: string) => {
//     const { data } = await supabase.from('filieres').select('*').eq('department_id', departmentId).order('name')
//     if (data) setFilieres(data)
//   }

//   const handleFacultyChange = (facultyId: string) => {
//     if (facultyId) {
//       loadDepartments(facultyId)
//     } else {
//       setDepartments([])
//       setFilieres([])
//     }
//   }

//   const handleDepartmentChange = (departmentId: string) => {
//     if (departmentId) {
//       loadFilieres(departmentId)
//     } else {
//       setFilieres([])
//     }
//   }

//   const handleSort = (field: string) => {
//     if (sortField === field) {
//       setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
//     } else {
//       setSortField(field)
//       setSortDirection('desc')
//     }
//   }

//   const handleSelectAll = (checked: boolean) => {
//     if (checked) {
//       setSelectedUsers(filteredUsers.map(u => u.id))
//     } else {
//       setSelectedUsers([])
//     }
//   }

//   const handleSelectUser = (userId: string) => {
//     setSelectedUsers(prev => 
//       prev.includes(userId) 
//         ? prev.filter(id => id !== userId)
//         : [...prev, userId]
//     )
//   }

//   const handleImageError = (userId: string) => {
//     setImageErrors(prev => ({ ...prev, [userId]: true }))
//   }


// // Remplacer handleAddUser par :
// const handleAddUser = async (formData: any) => {
//     if (!formData.full_name || !formData.email || !formData.password) {
//       alert('Le nom, l\'email et le mot de passe sont requis')
//       return
//     }

//     if (formData.password !== formData.confirmPassword) {
//       alert('Les mots de passe ne correspondent pas')
//       return
//     }

//     if (formData.password.length < 6) {
//       alert('Le mot de passe doit contenir au moins 6 caractères')
//       return
//     }

//     setLoading(true)
//     try {
//       const userDataToSend: any = {
//         email: formData.email,
//         full_name: formData.full_name,
//         password: formData.password,
//         role: formData.role,
//         department_id: formData.department_id || null,
//         filiere_id: formData.filiere_id || null
//       }

//       if (formData.role === 'student') {
//         if (formData.matricule) userDataToSend.matricule = formData.matricule
//         if (formData.promotion) userDataToSend.promotion = formData.promotion
//       }

//       const result = await createUserOnly(userDataToSend)

//       if (result.error) {
//         alert(result.error)
//         return
//       }

//       await refreshUsers()
//       setShowAddModal(false)
//       // Reset form
//       setFormData({
//         full_name: '',
//         email: '',
//         password: '',
//         confirmPassword: '',
//         role: 'student',
//         promotion: '',
//         faculty_id: '',
//         department_id: '',
//         filiere_id: '',
//         matricule: ''
//       })
//     } catch (error) {
//       console.error('Erreur création:', error)
//       alert('Erreur lors de la création de l\'utilisateur')
//     } finally {
//       setLoading(false)
//     }
//   }

// // Remplacer handleEditUser par :
// const handleEditUser = async (formData: any) => {
//     setLoading(true)
//     try {
//       const updates: any = {
//         full_name: formData.full_name,
//         email: formData.email,
//         role: formData.role,
//         department_id: formData.department_id || null,
//         filiere_id: formData.filiere_id || null
//       }

//       if (formData.role === 'student') {
//         updates.matricule = formData.matricule || null
//         updates.promotion = formData.promotion || null
//       }

//       if (formData.password) {
//         if (formData.password !== formData.confirmPassword) {
//           alert('Les mots de passe ne correspondent pas')
//           setLoading(false)
//           return
//         }
//         if (formData.password.length < 6) {
//           alert('Le mot de passe doit contenir au moins 6 caractères')
//           setLoading(false)
//           return
//         }
//         const bcrypt = (await import('bcryptjs')).default
//         const salt = await bcrypt.genSalt(10)
//         updates.password_hash = await bcrypt.hash(formData.password, salt)
//       }

//       const { error } = await supabase
//         .from('users')
//         .update(updates)
//         .eq('id', selectedUser!.id)

//       if (error) throw error

//       await refreshUsers()
//       setShowEditModal(false)
//       setSelectedUser(null)
//     } catch (error) {
//       console.error('Erreur modification:', error)
//       alert('Erreur lors de la modification')
//     } finally {
//       setLoading(false)
//     }
//   }
//   const handleDeleteUser = async () => {
//     if (!selectedUser) return

//     setLoading(true)
//     try {
//       const { error } = await supabase
//         .from('users')
//         .delete()
//         .eq('id', selectedUser.id)

//       if (error) throw error

//       await refreshUsers()
//       setShowDeleteConfirm(false)
//       setSelectedUser(null)
//     } catch (error) {
//       console.error('Erreur suppression:', error)
//       alert('Erreur lors de la suppression')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleBulkDelete = async () => {
//     if (selectedUsers.length === 0) return
//     if (!confirm(`Supprimer ${selectedUsers.length} utilisateur(s) ? Cette action est irréversible.`)) return

//     setLoading(true)
//     try {
//       const { error } = await supabase
//         .from('users')
//         .delete()
//         .in('id', selectedUsers)

//       if (error) throw error

//       setSelectedUsers([])
//       await refreshUsers()
//     } catch (error) {
//       console.error('Erreur suppression multiple:', error)
//       alert('Erreur lors de la suppression')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const openEditModal = (user: User) => {
//     setSelectedUser(user)
//     setFormData({
//       full_name: user.full_name || '',
//       email: user.email || '',
//       password: '',
//       confirmPassword: '',
//       role: user.role || 'student',
//       promotion: user.promotion || '',
//       faculty_id: user.department?.faculty?.id || '',
//       department_id: user.department_id || '',
//       filiere_id: user.filiere_id || '',
//       matricule: user.matricule || ''
//     })
//     if (user.department?.faculty?.id) {
//       loadDepartments(user.department.faculty.id)
//     }
//     if (user.department_id) {
//       loadFilieres(user.department_id)
//     }
//     setShowEditModal(true)
//   }

//   const openViewModal = (user: User) => {
//     setSelectedUser(user)
//     setShowViewModal(true)
//   }

//   const openDeleteConfirm = (user: User) => {
//     setSelectedUser(user)
//     setShowDeleteConfirm(true)
//   }

//   // Filtrage
//   const filteredUsers = users.filter(user => {
//     const searchLower = searchTerm.toLowerCase()
//     const matchesSearch = !searchTerm || 
//       (user.full_name || '').toLowerCase().includes(searchLower) ||
//       user.email.toLowerCase().includes(searchLower) ||
//       (user.matricule || '').toLowerCase().includes(searchLower)
//     const matchesRole = !filterRole || user.role === filterRole
//     return matchesSearch && matchesRole
//   })

//   // Tri
//   const sortedUsers = [...filteredUsers].sort((a, b) => {
//     let aValue: any = a[sortField as keyof User]
//     let bValue: any = b[sortField as keyof User]
    
//     if (sortField === 'department') {
//       aValue = a.department?.name || ''
//       bValue = b.department?.name || ''
//     }
    
//     if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
//     if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
//     return 0
//   })

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       {/* Header */}
//       <div className="mb-6">
//         <h1 className="text-2xl font-light tracking-wide">Utilisateurs</h1>
//         <p className="text-sm text-gray-500 mt-0.5">
//           {users.length} utilisateur{users.length > 1 ? 's' : ''} au total
//         </p>
//       </div>

//       {/* Stats */}
//       <EnhancedStatsCards stats={stats} />

//       {/* Barre d'outils */}
//       <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
//         <div className="flex items-center gap-3">
//           <button
//             onClick={() => setShowAddModal(true)}
//             className="flex items-center gap-2 px-4 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors"
//           >
//             <Plus size={16} />
//             Nouvel utilisateur
//           </button>

//           <div className="flex border border-gray-300 overflow-hidden">
//             <button
//               onClick={() => setCurrentView('liste')}
//               className={`flex items-center gap-1 px-3 py-2 text-sm transition-colors ${currentView === 'liste' ? 'bg-black text-white' : 'bg-white hover:bg-gray-50'}`}
//             >
//               <List size={14} />
//               Liste
//             </button>
//             <button
//               onClick={() => setCurrentView('grille')}
//               className={`flex items-center gap-1 px-3 py-2 text-sm transition-colors ${currentView === 'grille' ? 'bg-black text-white' : 'bg-white hover:bg-gray-50'}`}
//             >
//               <LayoutGrid size={14} />
//               Grille
//             </button>
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <div className="relative">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Rechercher un utilisateur..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="pl-9 pr-3 py-2 border border-gray-300 text-sm w-64 focus:outline-none focus:border-black"
//             />
//           </div>

//           <button
//             onClick={() => setShowFilters(!showFilters)}
//             className={`p-2 border transition-colors ${showFilters || filterRole ? 'border-black bg-gray-50' : 'border-gray-300 hover:border-black'}`}
//           >
//             <Filter size={18} />
//           </button>
//         </div>
//       </div>

//       {/* Filtres étendus */}
//       {showFilters && (
//         <div className="mb-6 p-4 border border-gray-200 bg-gray-50 space-y-4">
//           <div className="flex items-center gap-4">
//             <label className="text-sm text-gray-600 min-w-[80px]">Rôle :</label>
//             <div className="flex gap-2 flex-wrap">
//               <button
//                 onClick={() => setFilterRole('')}
//                 className={`px-3 py-1 text-sm border transition-colors ${!filterRole ? 'bg-black text-white border-black' : 'bg-white border-gray-300 hover:border-black'}`}
//               >
//                 Tous
//               </button>
//               {ROLES.map(role => (
//                 <button
//                   key={role.value}
//                   onClick={() => setFilterRole(role.value)}
//                   className={`px-3 py-1 text-sm border transition-colors ${filterRole === role.value ? 'bg-black text-white border-black' : 'bg-white border-gray-300 hover:border-black'}`}
//                 >
//                   {role.label}
//                 </button>
//               ))}
//             </div>
//           </div>
          
//           <div className="flex justify-end">
//             <button
//               onClick={() => setShowFilters(false)}
//               className="text-sm text-gray-500 hover:text-black transition-colors"
//             >
//               Fermer
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Sélection multiple */}
//       {selectedUsers.length > 0 && (
//         <div className="mb-4 p-3 bg-gray-50 border border-gray-200 flex items-center justify-between">
//           <span className="text-sm text-gray-600">
//             {selectedUsers.length} utilisateur{selectedUsers.length > 1 ? 's' : ''} sélectionné{selectedUsers.length > 1 ? 's' : ''}
//           </span>
//           <button
//             onClick={handleBulkDelete}
//             disabled={loading}
//             className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 border border-red-200 transition-colors disabled:opacity-50"
//           >
//             Supprimer la sélection
//           </button>
//         </div>
//       )}

//       {/* Contenu principal */}
//       {currentView === 'grille' ? (
//         <UsersGridView
//           users={sortedUsers}
//           onViewDetails={openViewModal}
//           onEdit={openEditModal}
//           onDelete={openDeleteConfirm}
//           selectedUsers={selectedUsers}
//           onSelectUser={handleSelectUser}
//           hoveredUser={hoveredUser}
//           setHoveredUser={setHoveredUser}
//           imageErrors={imageErrors}
//           onImageError={handleImageError}
//           loading={initialLoading}
//         />
//       ) : (
//         <UsersListView
//           users={sortedUsers}
//           onViewDetails={openViewModal}
//           onEdit={openEditModal}
//           onDelete={openDeleteConfirm}
//           selectedUsers={selectedUsers}
//           onSelectUser={handleSelectUser}
//           onSelectAll={handleSelectAll}
//           hoveredUser={hoveredUser}
//           setHoveredUser={setHoveredUser}
//           imageErrors={imageErrors}
//           onImageError={handleImageError}
//           sortField={sortField}
//           sortDirection={sortDirection}
//           onSort={handleSort}
//           loading={initialLoading}
//         />
//       )}

//       {/* Modals */}
//       <DetailsModal
//         user={selectedUser}
//         onClose={() => {
//           setShowViewModal(false)
//           setSelectedUser(null)
//         }}
//         onEdit={(user) => {
//           setShowViewModal(false)
//           openEditModal(user)
//         }}
//       />

//   // Dans le JSX, remplacer :
// <UserFormModal
//   isOpen={showAddModal}
//   onClose={() => {
//     setShowAddModal(false)
//     setFormData({
//       full_name: '',
//       email: '',
//       password: '',
//       confirmPassword: '',
//       role: 'student',
//       promotion: '',
//       faculty_id: '',
//       department_id: '',
//       filiere_id: '',
//       matricule: ''
//     })
//   }}
//   onSubmit={handleAddUser}
//   user={null}
//   loading={loading}
//   faculties={faculties}
//   departments={departments}
//   filieres={filieres}
//   onFacultyChange={handleFacultyChange}
//   onDepartmentChange={handleDepartmentChange}
//   formData={formData}
//   setFormData={setFormData}
// />

// <UserFormModal
//   isOpen={showEditModal}
//   onClose={() => {
//     setShowEditModal(false)
//     setSelectedUser(null)
//   }}
//   onSubmit={handleEditUser}
//   user={selectedUser}
//   loading={loading}
//   faculties={faculties}
//   departments={departments}
//   filieres={filieres}
//   onFacultyChange={handleFacultyChange}
//   onDepartmentChange={handleDepartmentChange}
//   formData={formData}
//   setFormData={setFormData}
// />
//       <DeleteConfirmModal
//         isOpen={showDeleteConfirm}
//         onClose={() => {
//           setShowDeleteConfirm(false)
//           setSelectedUser(null)
//         }}
//         onConfirm={handleDeleteUser}
//         user={selectedUser}
//         loading={loading}
//       />
//     </div>
//   )
// }

// components/admin/UsersTable.tsx
'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { createUserOnly } from '@/lib/auth-actions'
import { 
  Pencil, 
  Trash2,  
  Eye,
  ChevronUp,
  ChevronDown,
  UserCircle,
  Users,
  UserCog,
  GraduationCap,
  Shield,
  Plus,
  X,
  TrendingUp,
  Search,
  Filter,
  Mail,
  Calendar,
  Building2,
  BookOpen,
  Fingerprint,
  Loader2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  MapPin,
  AlertCircle,
  CheckCircle2
} from 'lucide-react'

// Types
interface User {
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
      faculty?: {
        id: string
        name: string
      }
    }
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

interface Stats {
  total: number
  students: number
  teachers: number
  admins: number
  newThisMonth: number
  activeThisMonth: number
}

const ROLES = [
  { value: 'student', label: 'Étudiant', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '🎓' },
  { value: 'teacher', label: 'Enseignant', color: 'bg-violet-50 text-violet-700 border-violet-200', icon: '📚' },
  { value: 'admin', label: 'Administrateur', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: '🛡️' }
]

const PROMOTIONS = ['L1', 'L2', 'L3', 'L4', 'M1', 'M2']

const MOIS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
]

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50, 100]

// Skeleton pour le chargement
function StatsSkeleton() {
  return (
    <div className="space-y-4 mb-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white border border-gray-200 p-3 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="h-8 w-16 bg-gray-200 rounded" />
              <div className="h-5 w-5 bg-gray-200 rounded" />
            </div>
            <div className="h-3 w-24 bg-gray-200 rounded mt-2" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-50/50 border border-gray-100 p-3 animate-pulse">
            <div className="h-7 w-20 bg-gray-200 rounded" />
            <div className="h-3 w-16 bg-gray-200 rounded mt-2" />
          </div>
        ))}
      </div>
    </div>
  )
}

function TableSkeleton() {
  return (
    <div className="bg-white border border-gray-200 overflow-hidden animate-pulse">
      <div className="p-4 border-b border-gray-200">
        <div className="h-4 w-32 bg-gray-200 rounded" />
      </div>
      <div className="p-4 space-y-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="h-4 w-4 bg-gray-200 rounded" />
            <div className="flex items-center gap-3 flex-1">
              <div className="h-8 w-8 bg-gray-200 rounded-full" />
              <div className="space-y-2 flex-1">
                <div className="h-4 w-32 bg-gray-200 rounded" />
                <div className="h-3 w-48 bg-gray-200 rounded" />
              </div>
            </div>
            <div className="h-6 w-20 bg-gray-200 rounded" />
            <div className="h-6 w-16 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  )
}

function Pagination({ 
  currentPage, 
  totalPages, 
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  startIndex,
  endIndex
}: { 
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
  onPageChange: (page: number) => void
  onItemsPerPageChange: (value: number) => void
  startIndex: number
  endIndex: number
}) {
  const getVisiblePages = (): (number | string)[] => {
    const delta = 2
    const range: number[] = []
    const rangeWithDots: (number | string)[] = []
    let l: number | undefined

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i)
      }
    }

    range.forEach((i: number) => {
      if (l !== undefined) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1)
        } else if (i - l !== 1) {
          rangeWithDots.push('...')
        }
      }
      rangeWithDots.push(i)
      l = i
    })

    return rangeWithDots
  }

  if (totalPages <= 1 && totalItems <= ITEMS_PER_PAGE_OPTIONS[0]) return null

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-3 border-t border-gray-200 bg-white">
      {/* Info gauche */}
      <div className="flex items-center gap-4 text-sm text-gray-500">
        <span>
          {startIndex + 1}-{Math.min(endIndex, totalItems)} sur {totalItems} utilisateur{totalItems > 1 ? 's' : ''}
        </span>
        
        {/* Sélecteur d'éléments par page */}
        <div className="flex items-center gap-2">
          <span className="text-xs">Afficher</span>
          <select
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            className="border border-gray-300 px-2 py-1 text-xs focus:outline-none focus:border-black bg-white"
          >
            {ITEMS_PER_PAGE_OPTIONS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Navigation droite */}
      <div className="flex items-center gap-1">
        {/* Page précédente */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 border border-gray-300 hover:border-black disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Pages numérotées */}
        <div className="flex items-center gap-1">
          {getVisiblePages().map((page, index) => {
            if (page === '...') {
              return (
                <span key={`dots-${index}`} className="w-9 h-9 flex items-center justify-center text-gray-400 text-sm">
                  ...
                </span>
              )
            }

            return (
              <button
                key={`page-${page}`}
                onClick={() => onPageChange(page as number)}
                className={`w-9 h-9 text-sm border transition-colors ${
                  currentPage === page
                    ? 'bg-black text-white border-black'
                    : 'border-gray-300 hover:border-black'
                }`}
              >
                {page}
              </button>
            )
          })}
        </div>

        {/* Page suivante */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 border border-gray-300 hover:border-black disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

// Composant pour les statistiques
function EnhancedStatsCards({ stats }: { stats: Stats | null }) {
  if (!stats) return <StatsSkeleton />

  return (
    <div className="space-y-4 mb-6">
      {/* Première ligne - Cartes principales */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white border border-gray-200 p-3 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light">{stats.total}</div>
            <Users size={20} className="text-gray-400" />
          </div>
          <div className="text-xs text-gray-500 mt-1">Total utilisateurs</div>
        </div>
        
        <div className="bg-emerald-50 border border-emerald-200 p-3">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-emerald-700">{stats.students}</div>
            <GraduationCap size={20} className="text-emerald-400" />
          </div>
          <div className="text-xs text-emerald-600 mt-1">Étudiants</div>
        </div>
        
        <div className="bg-violet-50 border border-violet-200 p-3">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-violet-700">{stats.teachers}</div>
            <UserCog size={20} className="text-violet-400" />
          </div>
          <div className="text-xs text-violet-600 mt-1">Enseignants</div>
        </div>
        
        <div className="bg-amber-50 border border-amber-200 p-3">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-amber-700">{stats.admins}</div>
            <Shield size={20} className="text-amber-400" />
          </div>
          <div className="text-xs text-amber-600 mt-1">Administrateurs</div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 p-3">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-blue-700">{stats.newThisMonth}</div>
            <Calendar size={20} className="text-blue-400" />
          </div>
          <div className="text-xs text-blue-600 mt-1">Nouveaux ce mois</div>
        </div>
        
        <div className="bg-purple-50 border border-purple-200 p-3">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-purple-700">{stats.activeThisMonth}</div>
            <CheckCircle2 size={20} className="text-purple-400" />
          </div>
          <div className="text-xs text-purple-600 mt-1">Actifs ce mois</div>
        </div>
      </div>

      {/* Deuxième ligne - Informations complémentaires */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="bg-indigo-50/50 border border-indigo-100 p-3">
          <div className="text-xl font-light text-indigo-700">
            {stats.total > 0 ? Math.round((stats.students / stats.total) * 100) : 0}%
          </div>
          <div className="text-xs text-indigo-600 flex items-center gap-1">
            <GraduationCap size={12} /> % Étudiants
          </div>
        </div>
        <div className="bg-orange-50/50 border border-orange-100 p-3">
          <div className="text-xl font-light text-orange-700">
            {stats.total > 0 ? Math.round((stats.teachers / stats.total) * 100) : 0}%
          </div>
          <div className="text-xs text-orange-600 flex items-center gap-1">
            <UserCog size={12} /> % Enseignants
          </div>
        </div>
        <div className="bg-gray-50/50 border border-gray-100 p-3">
          <div className="text-xl font-light text-gray-700">
            {stats.total > 0 ? Math.round((stats.admins / stats.total) * 100) : 0}%
          </div>
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Shield size={12} /> % Admins
          </div>
        </div>
      </div>
    </div>
  )
}

// Composant pour la vue en liste
function UsersListView({ 
  users, 
  onViewDetails,
  onEdit,
  onDelete,
  selectedUsers,
  onSelectUser,
  onSelectAll,
  hoveredUser,
  setHoveredUser,
  imageErrors,
  onImageError,
  sortField,
  sortDirection,
  onSort,
  loading,
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  startIndex,
  endIndex
}: { 
  users: User[]
  onViewDetails: (user: User) => void
  onEdit: (user: User) => void
  onDelete: (user: User) => void
  selectedUsers: string[]
  onSelectUser: (userId: string) => void
  onSelectAll: (checked: boolean) => void
  hoveredUser: string | null
  setHoveredUser: (id: string | null) => void
  imageErrors: Record<string, boolean>
  onImageError: (userId: string) => void
  sortField: string
  sortDirection: 'asc' | 'desc'
  onSort: (field: string) => void
  loading?: boolean
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
  onPageChange: (page: number) => void
  onItemsPerPageChange: (value: number) => void
  startIndex: number
  endIndex: number
}) {
  const getInitials = (name: string | null) => {
    if (!name) return '?'
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return '—'
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const getRoleInfo = (role: string) => {
    return ROLES.find(r => r.value === role) || ROLES[0]
  }

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return null
    return sortDirection === 'asc' ? 
      <ChevronUp size={14} /> : 
      <ChevronDown size={14} />
  }

  if (loading) return <TableSkeleton />

  if (users.length === 0) {
    return (
      <div className="border border-gray-200 py-16 text-center bg-white">
        <Users size={48} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-400">Aucun utilisateur trouvé</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/50">
              <th className="px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedUsers.length === users.length && users.length > 0}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
                />
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
                onClick={() => onSort('full_name')}
              >
                <div className="flex items-center gap-1">
                  Utilisateur
                  <SortIcon field="full_name" />
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
                onClick={() => onSort('role')}
              >
                <div className="flex items-center gap-1">
                  Rôle
                  <SortIcon field="role" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                Email
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                Département / Faculté
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                Filière
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
                onClick={() => onSort('created_at')}
              >
                <div className="flex items-center gap-1">
                  Inscription
                  <SortIcon field="created_at" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 w-20">
                
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const isHovered = hoveredUser === user.id
              const initials = getInitials(user.full_name)
              const hasImageError = imageErrors[user.id]
              const roleInfo = getRoleInfo(user.role)
              
              return (
                <tr 
                  key={user.id} 
                  className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                  onMouseEnter={() => setHoveredUser(user.id)}
                  onMouseLeave={() => setHoveredUser(null)}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => onSelectUser(user.id)}
                      className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {user.profile_image && !hasImageError ? (
                        <img
                          className="w-8 h-8 rounded-full object-cover border border-gray-200"
                          src={user.profile_image}
                          alt=""
                          onError={() => onImageError(user.id)}
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-600">
                            {initials}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {user.full_name || 'Sans nom'}
                        </p>
                        {user.role === 'student' && user.matricule && (
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <Fingerprint size={10} />
                            {user.matricule}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs border ${roleInfo.color}`}>
                      <span>{roleInfo.icon}</span>
                      {roleInfo.label}
                    </span>
                    {user.role === 'student' && user.promotion && (
                      <p className="text-xs text-gray-500 mt-1">{user.promotion}</p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-600 truncate max-w-[200px]">
                      {user.email}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-600">
                      {user.department?.name || '—'}
                    </p>
                    {user.department?.faculty?.name && (
                      <p className="text-xs text-gray-400">
                        {user.department.faculty.name}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-600">
                      {user.filiere?.name || '—'}
                    </p>
                    {user.filiere?.department?.name && (
                      <p className="text-xs text-gray-400">
                        {user.filiere.department.name}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-500">
                      {formatDate(user.created_at)}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <div className={`flex items-center gap-0.5 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                      <button 
                        onClick={() => onViewDetails(user)}
                        className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                        title="Voir détails"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => onEdit(user)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="Modifier"
                      >
                        <Pencil size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete(user)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={onPageChange}
        onItemsPerPageChange={onItemsPerPageChange}
        startIndex={startIndex}
        endIndex={endIndex}
      />
    </div>
  )
}

// Composant pour la vue en cartes
function UsersGridView({ 
  users, 
  onViewDetails,
  onEdit,
  onDelete,
  selectedUsers,
  onSelectUser,
  hoveredUser,
  setHoveredUser,
  imageErrors,
  onImageError,
  loading,
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  startIndex,
  endIndex
}: { 
  users: User[]
  onViewDetails: (user: User) => void
  onEdit: (user: User) => void
  onDelete: (user: User) => void
  selectedUsers: string[]
  onSelectUser: (userId: string) => void
  hoveredUser: string | null
  setHoveredUser: (id: string | null) => void
  imageErrors: Record<string, boolean>
  onImageError: (userId: string) => void
  loading?: boolean
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
  onPageChange: (page: number) => void
  onItemsPerPageChange: (value: number) => void
  startIndex: number
  endIndex: number
}) {
  const getInitials = (name: string | null) => {
    if (!name) return '?'
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
  }

  const getRoleInfo = (role: string) => {
    return ROLES.find(r => r.value === role) || ROLES[0]
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 animate-pulse">
            <div className="flex items-start gap-3">
              <div className="h-12 w-12 bg-gray-200 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 bg-gray-200 rounded" />
                <div className="h-3 w-48 bg-gray-200 rounded" />
              </div>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between">
                <div className="h-5 w-20 bg-gray-200 rounded" />
                <div className="h-5 w-16 bg-gray-200 rounded" />
              </div>
              <div className="h-3 w-24 bg-gray-200 rounded" />
              <div className="h-3 w-36 bg-gray-200 rounded" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="border border-gray-200 py-16 text-center bg-white">
        <Users size={48} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-400">Aucun utilisateur trouvé</p>
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {users.map((user) => {
          const initials = getInitials(user.full_name)
          const hasImageError = imageErrors[user.id]
          const roleInfo = getRoleInfo(user.role)
          const isSelected = selectedUsers.includes(user.id)
          const isHovered = hoveredUser === user.id
          
          return (
            <div
              key={user.id}
              className={`bg-white border rounded-lg overflow-hidden transition-all duration-200 hover:shadow-md
                ${isSelected ? 'border-black ring-1 ring-black' : 'border-gray-200'}`}
              onMouseEnter={() => setHoveredUser(user.id)}
              onMouseLeave={() => setHoveredUser(null)}
            >
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onSelectUser(user.id)}
                      className="absolute -top-1 -left-1 w-4 h-4 rounded border-gray-300 text-black focus:ring-black z-10"
                    />
                    {user.profile_image && !hasImageError ? (
                      <img
                        className="w-12 h-12 rounded-full object-cover border-2 border-gray-100"
                        src={user.profile_image}
                        alt=""
                        onError={() => onImageError(user.id)}
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gray-100 border-2 border-gray-100 flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {initials}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">
                      {user.full_name || 'Sans nom'}
                    </h3>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {user.email}
                    </p>
                  </div>
                </div>
                
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs border ${roleInfo.color}`}>
                      <span>{roleInfo.icon}</span>
                      {roleInfo.label}
                    </span>
                  </div>
                  
                  {user.role === 'student' && user.matricule && (
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Fingerprint size={10} />
                      {user.matricule}
                      {user.promotion && <span className="ml-2">• {user.promotion}</span>}
                    </p>
                  )}
                  
                  {user.department?.name && (
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Building2 size={10} />
                      {user.department.name}
                      {user.department.faculty?.name && (
                        <span className="text-gray-400">({user.department.faculty.name})</span>
                      )}
                    </p>
                  )}
                  
                  {user.filiere?.name && (
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <BookOpen size={10} />
                      {user.filiere.name}
                    </p>
                  )}
                </div>
              </div>
              
              <div className={`border-t border-gray-100 bg-gray-50/30 px-4 py-2 flex items-center justify-end gap-1 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                <button 
                  onClick={() => onViewDetails(user)}
                  className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
                  title="Voir détails"
                >
                  <Eye size={14} />
                </button>
                <button 
                  onClick={() => onEdit(user)}
                  className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                  title="Modifier"
                >
                  <Pencil size={14} />
                </button>
                <button 
                  onClick={() => onDelete(user)}
                  className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                  title="Supprimer"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={onPageChange}
        onItemsPerPageChange={onItemsPerPageChange}
        startIndex={startIndex}
        endIndex={endIndex}
      />
    </div>
  )
}

// Modal de détails
function DetailsModal({ user, onClose, onEdit }: { user: User | null, onClose: () => void, onEdit: (user: User) => void }) {
  if (!user) return null

  const roleInfo = ROLES.find(r => r.value === user.role) || ROLES[0]
  const initials = user.full_name?.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?'

  const formatDate = (dateString: string) => {
    if (!dateString) return '—'
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h3 className="text-lg font-light">Détails de l'utilisateur</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
              {user.profile_image ? (
                <img
                  src={user.profile_image}
                  alt=""
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-xl font-medium text-gray-600">{initials}</span>
              )}
            </div>
            <div>
              <h2 className="text-xl font-medium">{user.full_name || 'Sans nom'}</h2>
              <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs border mt-1 ${roleInfo.color}`}>
                <span>{roleInfo.icon}</span>
                {roleInfo.label}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-gray-400" />
              <div>
                <div className="text-xs text-gray-500">Email</div>
                <div className="text-sm">{user.email}</div>
              </div>
            </div>
          </div>

          {user.role === 'student' && (
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3">
                <Fingerprint size={18} className="text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Matricule</div>
                  <div className="text-sm">{user.matricule || '—'}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap size={18} className="text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Promotion</div>
                  <div className="text-sm">{user.promotion || '—'}</div>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-3">
              <Building2 size={18} className="text-gray-400" />
              <div>
                <div className="text-xs text-gray-500">Département</div>
                <div className="text-sm">{user.department?.name || '—'}</div>
                {user.department?.faculty?.name && (
                  <div className="text-xs text-gray-400">{user.department.faculty.name}</div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <BookOpen size={18} className="text-gray-400" />
              <div>
                <div className="text-xs text-gray-500">Filière</div>
                <div className="text-sm">{user.filiere?.name || '—'}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar size={18} className="text-gray-400" />
              <div>
                <div className="text-xs text-gray-500">Inscription</div>
                <div className="text-sm">{formatDate(user.created_at)}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
          <button
            onClick={() => {
              onClose()
              onEdit(user)
            }}
            className="px-4 py-2 text-sm border border-gray-300 hover:border-black transition-colors"
          >
            Modifier
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  )
}

// Dans le composant UserFormModal, remplacer par cette version corrigée :

function UserFormModal({ 
  isOpen, 
  onClose, 
  onSubmit, 
  user, 
  loading,
  faculties,
  departments,
  filieres,
  onFacultyChange,
  onDepartmentChange,
  formData,
  setFormData
}: { 
  isOpen: boolean
  onClose: () => void
  onSubmit: (formData: any) => void
  user: User | null
  loading: boolean
  faculties: Faculty[]
  departments: Department[]
  filieres: Filiere[]
  onFacultyChange: (facultyId: string) => void
  onDepartmentChange: (departmentId: string) => void
  formData: any
  setFormData: (data: any) => void
}) {
  const [showPassword, setShowPassword] = useState(false)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h3 className="text-lg font-light">
            {user ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Nom complet</label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
                placeholder="john@example.com"
              />
            </div>

            {!user && (
              <>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Mot de passe</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black pr-16"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? 'Masquer' : 'Afficher'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-1">Confirmer le mot de passe</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="••••••••"
                  />
                </div>
              </>
            )}

            {user && (
              <div className="bg-amber-50 border border-amber-200 p-3">
                <p className="text-xs text-amber-700 flex items-center gap-1">
                  <AlertCircle size={12} />
                  Laissez le mot de passe vide pour le conserver inchangé
                </p>
                <div className="relative mt-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black pr-16"
                    placeholder="Nouveau mot de passe (optionnel)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? 'Masquer' : 'Afficher'}
                  </button>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs text-gray-500 mb-1">Rôle</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as 'admin' | 'teacher' | 'student' })}
                className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
              >
                <option value="student">Étudiant</option>
                <option value="teacher">Enseignant</option>
                <option value="admin">Administrateur</option>
              </select>
            </div>

            {formData.role === 'student' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Promotion</label>
                  <select
                    value={formData.promotion}
                    onChange={(e) => setFormData({ ...formData, promotion: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
                  >
                    <option value="">Sélectionner</option>
                    {PROMOTIONS.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Matricule</label>
                  <input
                    type="text"
                    value={formData.matricule}
                    onChange={(e) => setFormData({ ...formData, matricule: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
                    placeholder="Ex: 2024001"
                  />
                </div>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Faculté</label>
                <select
                  value={formData.faculty_id}
                  onChange={(e) => {
                    setFormData({ ...formData, faculty_id: e.target.value, department_id: '', filiere_id: '' })
                    onFacultyChange(e.target.value)
                  }}
                  className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
                >
                  <option value="">Sélectionner une faculté</option>
                  {faculties.map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1">Département</label>
                <select
                  value={formData.department_id}
                  onChange={(e) => {
                    setFormData({ ...formData, department_id: e.target.value, filiere_id: '' })
                    onDepartmentChange(e.target.value)
                  }}
                  disabled={!formData.faculty_id}
                  className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white disabled:bg-gray-100 disabled:text-gray-400"
                >
                  <option value="">Sélectionner un département</option>
                  {departments.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1">Filière</label>
                <select
                  value={formData.filiere_id}
                  onChange={(e) => setFormData({ ...formData, filiere_id: e.target.value })}
                  disabled={!formData.department_id}
                  className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white disabled:bg-gray-100 disabled:text-gray-400"
                >
                  <option value="">Sélectionner une filière</option>
                  {filieres.map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border border-gray-300 hover:border-black transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={() => onSubmit(formData)}
            disabled={loading}
            className="px-4 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {loading ? 'Enregistrement...' : (user ? 'Enregistrer' : 'Créer')}
          </button>
        </div>
      </div>
    </div>
  )
}

// Modal de confirmation de suppression
function DeleteConfirmModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  user, 
  loading,
  count 
}: { 
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  user: User | null
  loading: boolean
  count?: number
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-md shadow-xl">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
              <AlertCircle size={20} className="text-red-600" />
            </div>
            <h3 className="text-lg font-light">Confirmer la suppression</h3>
          </div>
          
          <p className="text-sm text-gray-600">
            {count && count > 1 ? (
              <>Êtes-vous sûr de vouloir supprimer <span className="font-medium text-gray-900">{count} utilisateurs</span> ?</>
            ) : (
              <>Êtes-vous sûr de vouloir supprimer <span className="font-medium text-gray-900">{user?.full_name || user?.email}</span> ?</>
            )}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Cette action est irréversible.
          </p>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50/50 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border border-gray-300 hover:border-black bg-white transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-4 py-2 text-sm bg-red-600 text-white hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {loading ? 'Suppression...' : 'Supprimer'}
          </button>
        </div>
      </div>
    </div>
  )
}

// Composant principal
export default function UsersTable({ users: initialUsers }: { users: User[] }) {
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [currentView, setCurrentView] = useState<'liste' | 'grille'>('liste')
  const [sortField, setSortField] = useState('created_at')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [hoveredUser, setHoveredUser] = useState<string | null>(null)
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  
  // Modals
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  
  // Filtres
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState<string>('')
  const [showFilters, setShowFilters] = useState(false)
  
  // Données pour les sélecteurs
  const [faculties, setFaculties] = useState<Faculty[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [filieres, setFilieres] = useState<Filiere[]>([])
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student' as 'admin' | 'teacher' | 'student',
    promotion: '',
    faculty_id: '',
    department_id: '',
    filiere_id: '',
    matricule: ''
  })
  const [showPassword, setShowPassword] = useState(false)

  // Simulation du chargement initial
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  // Reset de la page quand les filtres changent
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, filterRole])

  // Calcul des statistiques
  const calculateStats = (): Stats => {
    const aujourdhui = new Date()
    const debutMois = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), 1)
    
    const total = users.length
    const students = users.filter(u => u.role === 'student').length
    const teachers = users.filter(u => u.role === 'teacher').length
    const admins = users.filter(u => u.role === 'admin').length
    
    const newThisMonth = users.filter(u => {
      const createdAt = new Date(u.created_at)
      return createdAt >= debutMois
    }).length
    
    const activeThisMonth = users.filter(u => {
      const lastActivity = new Date(u.updated_at || u.created_at)
      const diffDays = Math.floor((aujourdhui.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24))
      return diffDays <= 30
    }).length
    
    return {
      total,
      students,
      teachers,
      admins,
      newThisMonth,
      activeThisMonth
    }
  }

  const stats = initialLoading ? null : calculateStats()

  useEffect(() => {
    refreshUsers()
    loadFaculties()
  }, [])

  const refreshUsers = async () => {
    const { data } = await supabase
      .from('users')
      .select(`
        *,
        department:departments(
          id,
          name,
          faculty:faculties(id, name)
        ),
        filiere:filieres(
          id,
          name,
          department:departments(
            id,
            name,
            faculty:faculties(id, name)
          )
        )
      `)
      .order('created_at', { ascending: false })
    
    if (data) setUsers(data as User[])
  }

  const loadFaculties = async () => {
    const { data } = await supabase.from('faculties').select('*').order('name')
    if (data) setFaculties(data)
  }

  const loadDepartments = async (facultyId: string) => {
    const { data } = await supabase.from('departments').select('*').eq('faculty_id', facultyId).order('name')
    if (data) setDepartments(data)
  }

  const loadFilieres = async (departmentId: string) => {
    const { data } = await supabase.from('filieres').select('*').eq('department_id', departmentId).order('name')
    if (data) setFilieres(data)
  }

  const handleFacultyChange = (facultyId: string) => {
    if (facultyId) {
      loadDepartments(facultyId)
    } else {
      setDepartments([])
      setFilieres([])
    }
  }

  const handleDepartmentChange = (departmentId: string) => {
    if (departmentId) {
      loadFilieres(departmentId)
    } else {
      setFilieres([])
    }
  }

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(paginatedUsers.map(u => u.id))
    } else {
      setSelectedUsers([])
    }
  }

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const handleImageError = (userId: string) => {
    setImageErrors(prev => ({ ...prev, [userId]: true }))
  }

  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

// Remplacer handleAddUser par :
const handleAddUser = async (formData: any) => {
    if (!formData.full_name || !formData.email || !formData.password) {
      alert('Le nom, l\'email et le mot de passe sont requis')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas')
      return
    }

    if (formData.password.length < 6) {
      alert('Le mot de passe doit contenir au moins 6 caractères')
      return
    }

    setLoading(true)
    try {
      const userDataToSend: any = {
        email: formData.email,
        full_name: formData.full_name,
        password: formData.password,
        role: formData.role,
        department_id: formData.department_id || null,
        filiere_id: formData.filiere_id || null
      }

      if (formData.role === 'student') {
        if (formData.matricule) userDataToSend.matricule = formData.matricule
        if (formData.promotion) userDataToSend.promotion = formData.promotion
      }

      const result = await createUserOnly(userDataToSend)

      if (result.error) {
        alert(result.error)
        return
      }

      await refreshUsers()
      setShowAddModal(false)
      // Reset form
      setFormData({
        full_name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student',
        promotion: '',
        faculty_id: '',
        department_id: '',
        filiere_id: '',
        matricule: ''
      })
    } catch (error) {
      console.error('Erreur création:', error)
      alert('Erreur lors de la création de l\'utilisateur')
    } finally {
      setLoading(false)
    }
  }

// Remplacer handleEditUser par :
const handleEditUser = async (formData: any) => {
    setLoading(true)
    try {
      const updates: any = {
        full_name: formData.full_name,
        email: formData.email,
        role: formData.role,
        department_id: formData.department_id || null,
        filiere_id: formData.filiere_id || null
      }

      if (formData.role === 'student') {
        updates.matricule = formData.matricule || null
        updates.promotion = formData.promotion || null
      }

      if (formData.password) {
        if (formData.password !== formData.confirmPassword) {
          alert('Les mots de passe ne correspondent pas')
          setLoading(false)
          return
        }
        if (formData.password.length < 6) {
          alert('Le mot de passe doit contenir au moins 6 caractères')
          setLoading(false)
          return
        }
        const bcrypt = (await import('bcryptjs')).default
        const salt = await bcrypt.genSalt(10)
        updates.password_hash = await bcrypt.hash(formData.password, salt)
      }

      const { error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', selectedUser!.id)

      if (error) throw error

      await refreshUsers()
      setShowEditModal(false)
      setSelectedUser(null)
    } catch (error) {
      console.error('Erreur modification:', error)
      alert('Erreur lors de la modification')
    } finally {
      setLoading(false)
    }
  }
  const handleDeleteUser = async () => {
    if (!selectedUser) return

    setLoading(true)
    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', selectedUser.id)

      if (error) throw error

      await refreshUsers()
      setShowDeleteConfirm(false)
      setSelectedUser(null)
    } catch (error) {
      console.error('Erreur suppression:', error)
      alert('Erreur lors de la suppression')
    } finally {
      setLoading(false)
    }
  }

  const handleBulkDelete = async () => {
    if (selectedUsers.length === 0) return
    if (!confirm(`Supprimer ${selectedUsers.length} utilisateur(s) ? Cette action est irréversible.`)) return

    setLoading(true)
    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .in('id', selectedUsers)

      if (error) throw error

      setSelectedUsers([])
      await refreshUsers()
    } catch (error) {
      console.error('Erreur suppression multiple:', error)
      alert('Erreur lors de la suppression')
    } finally {
      setLoading(false)
    }
  }

  const openEditModal = (user: User) => {
    setSelectedUser(user)
    setFormData({
      full_name: user.full_name || '',
      email: user.email || '',
      password: '',
      confirmPassword: '',
      role: user.role || 'student',
      promotion: user.promotion || '',
      faculty_id: user.department?.faculty?.id || '',
      department_id: user.department_id || '',
      filiere_id: user.filiere_id || '',
      matricule: user.matricule || ''
    })
    if (user.department?.faculty?.id) {
      loadDepartments(user.department.faculty.id)
    }
    if (user.department_id) {
      loadFilieres(user.department_id)
    }
    setShowEditModal(true)
  }

  const openViewModal = (user: User) => {
    setSelectedUser(user)
    setShowViewModal(true)
  }

  const openDeleteConfirm = (user: User) => {
    setSelectedUser(user)
    setShowDeleteConfirm(true)
  }

  // Filtrage
  const filteredUsers = users.filter(user => {
    const searchLower = searchTerm.toLowerCase()
    const matchesSearch = !searchTerm || 
      (user.full_name || '').toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower) ||
      (user.matricule || '').toLowerCase().includes(searchLower)
    const matchesRole = !filterRole || user.role === filterRole
    return matchesSearch && matchesRole
  })

  // Tri
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aValue: any = a[sortField as keyof User]
    let bValue: any = b[sortField as keyof User]
    
    if (sortField === 'department') {
      aValue = a.department?.name || ''
      bValue = b.department?.name || ''
    }
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
    return 0
  })

  // Pagination
  const totalItems = sortedUsers.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems)
  const paginatedUsers = sortedUsers.slice(startIndex, endIndex)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-light tracking-wide">Utilisateurs</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          {users.length} utilisateur{users.length > 1 ? 's' : ''} au total
        </p>
      </div>

      {/* Stats */}
      <EnhancedStatsCards stats={stats} />

      {/* Barre d'outils */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-black text-white hover:bg-gray-800 transition-colors"
          >
            <Plus size={16} />
            Nouvel utilisateur
          </button>

          <div className="flex border border-gray-300 overflow-hidden">
            <button
              onClick={() => setCurrentView('liste')}
              className={`flex items-center gap-1 px-3 py-2 text-sm transition-colors ${currentView === 'liste' ? 'bg-black text-white' : 'bg-white hover:bg-gray-50'}`}
            >
              <List size={14} />
              Liste
            </button>
            <button
              onClick={() => setCurrentView('grille')}
              className={`flex items-center gap-1 px-3 py-2 text-sm transition-colors ${currentView === 'grille' ? 'bg-black text-white' : 'bg-white hover:bg-gray-50'}`}
            >
              <LayoutGrid size={14} />
              Grille
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un utilisateur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-2 border border-gray-300 text-sm w-64 focus:outline-none focus:border-black"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 border transition-colors ${showFilters || filterRole ? 'border-black bg-gray-50' : 'border-gray-300 hover:border-black'}`}
          >
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Filtres étendus */}
      {showFilters && (
        <div className="mb-6 p-4 border border-gray-200 bg-gray-50 space-y-4">
          <div className="flex items-center gap-4">
            <label className="text-sm text-gray-600 min-w-[80px]">Rôle :</label>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilterRole('')}
                className={`px-3 py-1 text-sm border transition-colors ${!filterRole ? 'bg-black text-white border-black' : 'bg-white border-gray-300 hover:border-black'}`}
              >
                Tous
              </button>
              {ROLES.map(role => (
                <button
                  key={role.value}
                  onClick={() => setFilterRole(role.value)}
                  className={`px-3 py-1 text-sm border transition-colors ${filterRole === role.value ? 'bg-black text-white border-black' : 'bg-white border-gray-300 hover:border-black'}`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex justify-end">
            <button
              onClick={() => setShowFilters(false)}
              className="text-sm text-gray-500 hover:text-black transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {/* Sélection multiple */}
      {selectedUsers.length > 0 && (
        <div className="mb-4 p-3 bg-gray-50 border border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">
            {selectedUsers.length} utilisateur{selectedUsers.length > 1 ? 's' : ''} sélectionné{selectedUsers.length > 1 ? 's' : ''}
          </span>
          <button
            onClick={handleBulkDelete}
            disabled={loading}
            className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 border border-red-200 transition-colors disabled:opacity-50"
          >
            Supprimer la sélection
          </button>
        </div>
      )}

      {/* Contenu principal */}
      {currentView === 'grille' ? (
        <UsersGridView
          users={paginatedUsers}
          onViewDetails={openViewModal}
          onEdit={openEditModal}
          onDelete={openDeleteConfirm}
          selectedUsers={selectedUsers}
          onSelectUser={handleSelectUser}
          hoveredUser={hoveredUser}
          setHoveredUser={setHoveredUser}
          imageErrors={imageErrors}
          onImageError={handleImageError}
          loading={initialLoading}
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
          startIndex={startIndex}
          endIndex={endIndex}
        />
      ) : (
        <UsersListView
          users={paginatedUsers}
          onViewDetails={openViewModal}
          onEdit={openEditModal}
          onDelete={openDeleteConfirm}
          selectedUsers={selectedUsers}
          onSelectUser={handleSelectUser}
          onSelectAll={handleSelectAll}
          hoveredUser={hoveredUser}
          setHoveredUser={setHoveredUser}
          imageErrors={imageErrors}
          onImageError={handleImageError}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
          loading={initialLoading}
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
          startIndex={startIndex}
          endIndex={endIndex}
        />
      )}

      {/* Modals */}
      <DetailsModal
        user={selectedUser}
        onClose={() => {
          setShowViewModal(false)
          setSelectedUser(null)
        }}
        onEdit={(user) => {
          setShowViewModal(false)
          openEditModal(user)
        }}
      />

      <UserFormModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          setFormData({
            full_name: '',
            email: '',
            password: '',
            confirmPassword: '',
            role: 'student',
            promotion: '',
            faculty_id: '',
            department_id: '',
            filiere_id: '',
            matricule: ''
          })
        }}
        onSubmit={handleAddUser}
        user={null}
        loading={loading}
        faculties={faculties}
        departments={departments}
        filieres={filieres}
        onFacultyChange={handleFacultyChange}
        onDepartmentChange={handleDepartmentChange}
        formData={formData}
        setFormData={setFormData}
      />

      <UserFormModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setSelectedUser(null)
        }}
        onSubmit={handleEditUser}
        user={selectedUser}
        loading={loading}
        faculties={faculties}
        departments={departments}
        filieres={filieres}
        onFacultyChange={handleFacultyChange}
        onDepartmentChange={handleDepartmentChange}
        formData={formData}
        setFormData={setFormData}
      />
      
      <DeleteConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false)
          setSelectedUser(null)
        }}
        onConfirm={handleDeleteUser}
        user={selectedUser}
        loading={loading}
      />
    </div>
  )
}