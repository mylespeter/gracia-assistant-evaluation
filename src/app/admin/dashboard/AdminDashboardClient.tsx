
// // // app/admin/dashboard/AdminDashboardClient.tsx
// // 'use client'

// // import { useState } from 'react'
// // import AdminNav from '@/components/admin/AdminNav'
// // import { 
// //   Users,
// //   GraduationCap,
// //   UserCog,
// //   Building2,
// //   BookOpen,
// //   TrendingUp,
// //   TrendingDown,
// //   Calendar,
// //   CreditCard,
// //   Activity,
// //   Mail,Coins,
// //   Shield,
// //   ChevronRight,
// //   FileText,
// //   Database,
// //   Layers,
// //   CheckCircle2
// // } from 'lucide-react'
// // import Link from 'next/link'
// // import { 
// //   BarChart, 
// //   Bar, 
// //   XAxis, 
// //   YAxis, 
// //   CartesianGrid, 
// //   Tooltip, 
// //   ResponsiveContainer,
// //   PieChart,
// //   Pie,
// //   Cell,
// //   Legend,
// //   AreaChart,
// //   Area
// // } from 'recharts'

// // // Types
// // interface User {
// //   id: string
// //   full_name: string | null
// //   email: string
// //   role: 'admin' | 'teacher' | 'student'
// //   promotion: string | null
// //   matricule: string | null
// //   credit: number
// //   profile_image: string | null
// //   created_at: string
// //   updated_at: string
// //   department_id: string | null
// //   filiere_id: string | null
// //   department?: {
// //     id: string
// //     name: string
// //     faculty?: {
// //       id: string
// //       name: string
// //     }
// //   } | null
// // }

// // interface Faculty {
// //   id: string
// //   name: string
// // }

// // interface Department {
// //   id: string
// //   name: string
// //   faculty_id: string
// // }

// // interface Cours {
// //   id: string
// //   titre: string
// //   description: string | null
// //   promotion: string | null
// //   created_at: string
// //   updated_at: string
// //   type_cours: string | null
// //   model_preference: string | null
// //   faculty_id: string | null
// //   department_id: string | null
// //   filiere_id: string | null
// //   user_id: string
// // }

// // interface Document {
// //   id: string
// //   cours_id: string
// //   file_name: string
// //   file_path: string
// //   file_type: string | null
// //   size: number | null
// //   created_at: string
// // }

// // interface DocumentChunk {
// //   id: string
// //   doc_id: string
// //   cours_id: string
// //   content_chunk: string
// //   chunk_index: number
// //   created_at: string
// // }

// // interface DashboardStats {
// //   // Utilisateurs
// //   totalUsers: number
// //   studentsCount: number
// //   teachersCount: number
// //   adminsCount: number
// //   newUsersThisMonth: number
// //   activeUsersThisMonth: number
// //   totalCredits: number
// //   averageCredit: number
  
// //   // Cours
// //   totalCours: number
// //   coursThisMonth: number
// //   coursByType: Record<string, number>
  
// //   // Documents
// //   totalDocuments: number
// //   documentsThisMonth: number
// //   totalDocumentSize: number
  
// //   // Chunks
// //   totalChunks: number
// //   averageChunksPerDocument: number
// // }

// // // Composant pour les cartes de statistiques - Style mis à jour
// // function StatCard({ 
// //   title, 
// //   value, 
// //   icon: Icon, 
// //   trend, 
// //   trendUp = true,
// //   color = 'blue',
// //   subtitle 
// // }: { 
// //   title: string
// //   value: number | string
// //   icon: any
// //   trend?: string
// //   trendUp?: boolean
// //   color?: 'blue' | 'green' | 'purple' | 'orange' | 'indigo' | 'emerald' | 'amber' | 'gray' | 'slate'
// //   subtitle?: string
// // }) {
// //   const colorClasses = {
// //     blue: { bg: 'bg-blue-50', text: 'text-blue-700', icon: 'text-blue-400', border: 'border-blue-200' },
// //     green: { bg: 'bg-green-50', text: 'text-green-700', icon: 'text-green-400', border: 'border-green-200' },
// //     purple: { bg: 'bg-purple-50', text: 'text-purple-700', icon: 'text-purple-400', border: 'border-purple-200' },
// //     orange: { bg: 'bg-orange-50', text: 'text-orange-700', icon: 'text-orange-400', border: 'border-orange-200' },
// //     indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', icon: 'text-indigo-400', border: 'border-indigo-200' },
// //     emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: 'text-emerald-400', border: 'border-emerald-200' },
// //     amber: { bg: 'bg-amber-50', text: 'text-amber-700', icon: 'text-amber-400', border: 'border-amber-200' },
// //     gray: { bg: 'bg-gray-50', text: 'text-gray-700', icon: 'text-gray-400', border: 'border-gray-200' },
// //     slate: { bg: 'bg-slate-50', text: 'text-slate-700', icon: 'text-slate-400', border: 'border-slate-200' }
// //   }

// //   const classes = colorClasses[color]

// //   return (
// //     <div className={`${classes.bg} border ${classes.border} p-3 hover:shadow-sm transition-shadow`}>
// //       <div className="flex items-center justify-between">
// //         <div className="text-2xl font-light ${classes.text}">{value}</div>
// //         <Icon size={20} className={classes.icon} />
// //       </div>
// //       <div className="text-xs text-gray-500 mt-1">{title}</div>
// //       {trend && (
// //         <div className={`text-xs flex items-center gap-0.5 mt-1 ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
// //           {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
// //           {trend}
// //         </div>
// //       )}
// //       {subtitle && (
// //         <div className="text-xs text-gray-400 mt-0.5">{subtitle}</div>
// //       )}
// //     </div>
// //   )
// // }

// // // Composant pour les stats complémentaires
// // function StatsRow({ label, value, icon: Icon, color = 'gray' }: { label: string; value: string | number; icon: any; color?: string }) {
// //   const colorMap: Record<string, string> = {
// //     gray: 'bg-gray-50/50 border-gray-100 text-gray-700',
// //     green: 'bg-green-50/50 border-green-100 text-green-700',
// //     blue: 'bg-blue-50/50 border-blue-100 text-blue-700',
// //     purple: 'bg-purple-50/50 border-purple-100 text-purple-700',
// //     orange: 'bg-orange-50/50 border-orange-100 text-orange-700'
// //   }
  
// //   return (
// //     <div className={`border p-3 ${colorMap[color]}`}>
// //       <div className="text-xl font-light">{value}</div>
// //       <div className="text-xs text-gray-500 flex items-center gap-1">
// //         <Icon size={12} /> {label}
// //       </div>
// //     </div>
// //   )
// // }

// // // Composant pour le graphique de distribution des rôles
// // function RoleDistributionChart({ data }: { data: { name: string; value: number; color: string }[] }) {
// //   const total = data.reduce((sum, item) => sum + item.value, 0)
  
// //   return (
// //     <div className="bg-white border border-gray-200">
// //       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
// //         <h3 className="text-sm font-medium text-gray-700">Distribution par rôle</h3>
// //         <p className="text-xs text-gray-400 mt-0.5">Répartition des utilisateurs</p>
// //       </div>
// //       <div className="p-4">
// //         <div className="h-64">
// //           <ResponsiveContainer width="100%" height="100%">
// //             <PieChart>
// //               <Pie
// //                 data={data}
// //                 cx="50%"
// //                 cy="50%"
// //                 innerRadius={60}
// //                 outerRadius={80}
// //                 paddingAngle={2}
// //                 dataKey="value"
// //               >
// //                 {data.map((entry, index) => (
// //                   <Cell key={`cell-${index}`} fill={entry.color} />
// //                 ))}
// //               </Pie>
// //               <Tooltip 
// //                 contentStyle={{ 
// //                   backgroundColor: 'white', 
// //                   border: '1px solid #e5e7eb',
// //                   borderRadius: '0',
// //                   fontSize: '12px'
// //                 }}
// //               />
// //             </PieChart>
// //           </ResponsiveContainer>
// //         </div>
// //         <div className="flex justify-center gap-6 mt-4">
// //           {data.map((item, index) => {
// //             const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0
// //             return (
// //               <div key={index} className="flex items-center gap-2">
// //                 <div className="w-3 h-3" style={{ backgroundColor: item.color }} />
// //                 <span className="text-xs text-gray-600">{item.name}</span>
// //                 <span className="text-xs font-medium text-gray-900">{percentage}%</span>
// //               </div>
// //             )
// //           })}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // Composant pour le graphique d'évolution des inscriptions
// // function RegistrationTrendChart({ data }: { data: { month: string; count: number }[] }) {
// //   return (
// //     <div className="bg-white border border-gray-200">
// //       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
// //         <h3 className="text-sm font-medium text-gray-700">Évolution des inscriptions</h3>
// //         <p className="text-xs text-gray-400 mt-0.5">6 derniers mois</p>
// //       </div>
// //       <div className="p-4">
// //         <div className="h-64">
// //           <ResponsiveContainer width="100%" height="100%">
// //             <AreaChart data={data}>
// //               <defs>
// //                 <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
// //                   <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
// //                   <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
// //                 </linearGradient>
// //               </defs>
// //               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
// //               <XAxis 
// //                 dataKey="month" 
// //                 tick={{ fontSize: 11, fill: '#6b7280' }}
// //                 axisLine={{ stroke: '#e5e7eb' }}
// //                 tickLine={false}
// //               />
// //               <YAxis 
// //                 tick={{ fontSize: 11, fill: '#6b7280' }}
// //                 axisLine={{ stroke: '#e5e7eb' }}
// //                 tickLine={false}
// //               />
// //               <Tooltip 
// //                 contentStyle={{ 
// //                   backgroundColor: 'white', 
// //                   border: '1px solid #e5e7eb',
// //                   borderRadius: '0',
// //                   fontSize: '12px'
// //                 }}
// //               />
// //               <Area 
// //                 type="monotone" 
// //                 dataKey="count" 
// //                 stroke="#000000" 
// //                 strokeWidth={2}
// //                 fill="url(#colorCount)" 
// //               />
// //             </AreaChart>
// //           </ResponsiveContainer>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // Composant pour le graphique de répartition par faculté
// // function FacultyDistributionChart({ data }: { data: { name: string; students: number; teachers: number }[] }) {
// //   return (
// //     <div className="bg-white border border-gray-200">
// //       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
// //         <h3 className="text-sm font-medium text-gray-700">Répartition par faculté</h3>
// //         <p className="text-xs text-gray-400 mt-0.5">Étudiants et enseignants</p>
// //       </div>
// //       <div className="p-4">
// //         <div className="h-64">
// //           <ResponsiveContainer width="100%" height="100%">
// //             <BarChart data={data} barSize={32}>
// //               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
// //               <XAxis 
// //                 dataKey="name" 
// //                 tick={{ fontSize: 11, fill: '#6b7280' }}
// //                 axisLine={{ stroke: '#e5e7eb' }}
// //                 tickLine={false}
// //               />
// //               <YAxis 
// //                 tick={{ fontSize: 11, fill: '#6b7280' }}
// //                 axisLine={{ stroke: '#e5e7eb' }}
// //                 tickLine={false}
// //               />
// //               <Tooltip 
// //                 contentStyle={{ 
// //                   backgroundColor: 'white', 
// //                   border: '1px solid #e5e7eb',
// //                   borderRadius: '0',
// //                   fontSize: '12px'
// //                 }}
// //               />
// //               <Legend 
// //                 wrapperStyle={{ fontSize: '11px', paddingTop: '16px' }}
// //                 iconType="square"
// //               />
// //               <Bar dataKey="students" name="Étudiants" fill="#10b981" radius={[2, 2, 0, 0]} />
// //               <Bar dataKey="teachers" name="Enseignants" fill="#8b5cf6" radius={[2, 2, 0, 0]} />
// //             </BarChart>
// //           </ResponsiveContainer>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // Composant pour le graphique des types de cours
// // function CoursTypeDistributionChart({ data }: { data: { name: string; value: number; color: string }[] }) {
// //   const total = data.reduce((sum, item) => sum + item.value, 0)
  
// //   const typeLabels: Record<string, string> = {
// //     'theorique': 'Théorique',
// //     'mathematique': 'Mathématique',
// //     'pratique': 'Pratique',
// //     'methodologique': 'Méthodologique',
// //     'applique': 'Appliqué'
// //   }
  
// //   return (
// //     <div className="bg-white border border-gray-200">
// //       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
// //         <h3 className="text-sm font-medium text-gray-700">Types de cours</h3>
// //         <p className="text-xs text-gray-400 mt-0.5">Répartition par catégorie</p>
// //       </div>
// //       <div className="p-4">
// //         <div className="h-64">
// //           <ResponsiveContainer width="100%" height="100%">
// //             <PieChart>
// //               <Pie
// //                 data={data}
// //                 cx="50%"
// //                 cy="50%"
// //                 innerRadius={50}
// //                 outerRadius={75}
// //                 paddingAngle={2}
// //                 dataKey="value"
// //               >
// //                 {data.map((entry, index) => (
// //                   <Cell key={`cell-${index}`} fill={entry.color} />
// //                 ))}
// //               </Pie>
// //               <Tooltip 
// //                 contentStyle={{ 
// //                   backgroundColor: 'white', 
// //                   border: '1px solid #e5e7eb',
// //                   borderRadius: '0',
// //                   fontSize: '12px'
// //                 }}
// //                 formatter={(value, name) => [`${value} cours`, typeLabels[name] || name]}
// //               />
// //             </PieChart>
// //           </ResponsiveContainer>
// //         </div>
// //         <div className="flex flex-wrap justify-center gap-4 mt-4">
// //           {data.slice(0, 5).map((item, index) => {
// //             const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0
// //             return (
// //               <div key={index} className="flex items-center gap-2">
// //                 <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
// //                 <span className="text-xs text-gray-600">{typeLabels[item.name] || item.name}</span>
// //                 <span className="text-xs font-medium text-gray-900">{percentage}%</span>
// //               </div>
// //             )
// //           })}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // Composant pour l'activité récente
// // function RecentActivity({ users }: { users: User[] }) {
// //   const getInitials = (name: string | null) => {
// //     if (!name) return '?'
// //     return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
// //   }

// //   const getRoleInfo = (role: string) => {
// //     const roles = {
// //       admin: { label: 'Admin', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: '🛡️' },
// //       teacher: { label: 'Enseignant', color: 'bg-violet-50 text-violet-700 border-violet-200', icon: '📚' },
// //       student: { label: 'Étudiant', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '🎓' }
// //     }
// //     return roles[role as keyof typeof roles] || roles.student
// //   }

// //   const formatDate = (dateString: string) => {
// //     const date = new Date(dateString)
// //     const now = new Date()
// //     const diffTime = Math.abs(now.getTime() - date.getTime())
// //     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
// //     if (diffDays === 0) return "Aujourd'hui"
// //     if (diffDays === 1) return "Hier"
// //     if (diffDays < 7) return `Il y a ${diffDays} jour${diffDays > 1 ? 's' : ''}`
// //     return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
// //   }

// //   return (
// //     <div className="bg-white border border-gray-200">
// //       <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
// //         <div>
// //           <h3 className="text-sm font-medium text-gray-700">Activité récente</h3>
// //           <p className="text-xs text-gray-400 mt-0.5">Dernières inscriptions</p>
// //         </div>
// //         <Link 
// //           href="/admin/utilisateurs" 
// //           className="text-xs text-gray-500 hover:text-black flex items-center gap-1 transition-colors"
// //         >
// //           Voir tout
// //           <ChevronRight size={14} />
// //         </Link>
// //       </div>
// //       <div className="divide-y divide-gray-100">
// //         {users?.map((user) => {
// //           const roleInfo = getRoleInfo(user.role)
// //           const initials = getInitials(user.full_name)
          
// //           return (
// //             <div key={user.id} className="p-4 hover:bg-gray-50/50 transition-colors">
// //               <div className="flex items-center gap-3">
// //                 <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0">
// //                   <span className="text-sm font-medium text-gray-600">{initials}</span>
// //                 </div>
// //                 <div className="flex-1 min-w-0">
// //                   <div className="flex items-center gap-2">
// //                     <p className="text-sm font-medium text-gray-900 truncate">
// //                       {user.full_name || 'Sans nom'}
// //                     </p>
// //                     <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 text-xs border ${roleInfo.color}`}>
// //                       <span className="text-[10px]">{roleInfo.icon}</span>
// //                       {roleInfo.label}
// //                     </span>
// //                   </div>
// //                   <p className="text-xs text-gray-500 truncate mt-0.5 flex items-center gap-1">
// //                     <Mail size={10} />
// //                     {user.email}
// //                   </p>
// //                   {user.role === 'student' && user.matricule && (
// //                     <p className="text-xs text-gray-400 mt-0.5">{user.matricule}</p>
// //                   )}
// //                 </div>
// //                 <div className="text-right">
// //                   <p className="text-xs text-gray-400">{formatDate(user.created_at)}</p>
// //                   {user.credit > 0 && (
// //                     <p className="text-xs font-medium text-emerald-600 mt-0.5">
// //                       {user.credit.toFixed(2)} <Coins className="inline size-4"/>
// //                     </p>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //           )
// //         })}
// //       </div>
// //     </div>
// //   )
// // }

// // // Composant pour les actions rapides
// // function QuickActions() {
// //   const actions = [
// //     { label: 'Nouvel utilisateur', href: '/admin/utilisateurs', icon: Users, color: 'bg-blue-50 text-blue-600 border-blue-200' },
// //     { label: 'Nouvelle faculté', href: '/admin/facultes', icon: Building2, color: 'bg-purple-50 text-purple-600 border-purple-200' },
// //     { label: 'Nouveau département', href: '/admin/departements', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
// //     { label: 'Gérer les crédits', href: '/admin/credits', icon: CreditCard, color: 'bg-amber-50 text-amber-600 border-amber-200' },
// //   ]

// //   return (
// //     <div className="bg-white border border-gray-200">
// //       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
// //         <h3 className="text-sm font-medium text-gray-700">Actions rapides</h3>
// //         <p className="text-xs text-gray-400 mt-0.5">Accès directs</p>
// //       </div>
// //       <div className="p-4">
// //         <div className="grid grid-cols-2 gap-2">
// //           {actions.map((action, index) => (
// //             <Link
// //               key={index}
// //               href={action.href}
// //               className={`flex items-center gap-2 p-3 border ${action.color} hover:opacity-80 transition-opacity`}
// //             >
// //               <action.icon size={16} />
// //               <span className="text-xs font-medium">{action.label}</span>
// //             </Link>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // Composant pour les indicateurs clés
// // function KeyMetrics({ data }: { data: { totalCredits: number; activeUsers: number; newThisMonth: number; totalCours: number; totalDocuments: number } }) {
// //   return (
// //     <div className="bg-white border border-gray-200">
// //       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
// //         <h3 className="text-sm font-medium text-gray-700">Indicateurs clés</h3>
// //         <p className="text-xs text-gray-400 mt-0.5">Ce mois-ci</p>
// //       </div>
// //       <div className="p-4 space-y-4">
// //         <div>
// //           <div className="flex justify-between text-xs mb-1">
// //             <span className="text-gray-500">Total crédits</span>
// //             <span className="font-medium text-gray-900">{data.totalCredits.toFixed(2)} <Coins className="inline size-4"/></span>
// //           </div>
// //           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
// //             <div className="h-full bg-emerald-500 rounded-full" style={{ width: '75%' }} />
// //           </div>
// //         </div>
// //         <div>
// //           <div className="flex justify-between text-xs mb-1">
// //             <span className="text-gray-500">Utilisateurs actifs</span>
// //             <span className="font-medium text-gray-900">{data.activeUsers}</span>
// //           </div>
// //           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
// //             <div className="h-full bg-blue-500 rounded-full" style={{ width: '60%' }} />
// //           </div>
// //         </div>
// //         <div>
// //           <div className="flex justify-between text-xs mb-1">
// //             <span className="text-gray-500">Nouveaux ce mois</span>
// //             <span className="font-medium text-gray-900">{data.newThisMonth}</span>
// //           </div>
// //           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
// //             <div className="h-full bg-purple-500 rounded-full" style={{ width: '40%' }} />
// //           </div>
// //         </div>
// //         <div>
// //           <div className="flex justify-between text-xs mb-1">
// //             <span className="text-gray-500">Total cours</span>
// //             <span className="font-medium text-gray-900">{data.totalCours}</span>
// //           </div>
// //           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
// //             <div className="h-full bg-orange-500 rounded-full" style={{ width: '50%' }} />
// //           </div>
// //         </div>
// //         <div>
// //           <div className="flex justify-between text-xs mb-1">
// //             <span className="text-gray-500">Documents</span>
// //             <span className="font-medium text-gray-900">{data.totalDocuments}</span>
// //           </div>
// //           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
// //             <div className="h-full bg-indigo-500 rounded-full" style={{ width: '45%' }} />
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // Composant client principal
// // export default function AdminDashboardClient({ 
// //   initialUsers, 
// //   initialFaculties, 
// //   initialDepartments,
// //   initialCours,
// //   initialDocuments,
// //   initialChunks
// // }: { 
// //   initialUsers: User[]
// //   initialFaculties: Faculty[]
// //   initialDepartments: Department[]
// //   initialCours: Cours[]
// //   initialDocuments: Document[]
// //   initialChunks: DocumentChunk[]
// // }) {
// //   const [users] = useState<User[]>(initialUsers)
// //   const [faculties] = useState<Faculty[]>(initialFaculties)
// //   const [departments] = useState<Department[]>(initialDepartments)
// //   const [cours] = useState<Cours[]>(initialCours)
// //   const [documents] = useState<Document[]>(initialDocuments)
// //   const [chunks] = useState<DocumentChunk[]>(initialChunks)

// //   // Calcul des statistiques utilisateurs
// //   const totalUsers = users?.length || 0
// //   const studentsCount = users?.filter(u => u.role === 'student').length || 0
// //   const teachersCount = users?.filter(u => u.role === 'teacher').length || 0
// //   const adminsCount = users?.filter(u => u.role === 'admin').length || 0
  
// //   const totalCredits = users?.reduce((sum, u) => sum + (u.credit || 0), 0) || 0
// //   const averageCredit = totalUsers > 0 ? totalCredits / totalUsers : 0
  
// //   const aujourdhui = new Date()
// //   const debutMois = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), 1)
// //   const newUsersThisMonth = users?.filter(u => new Date(u.created_at) >= debutMois).length || 0
  
// //   const activeUsers = users?.filter(u => {
// //     const lastActivity = new Date(u.updated_at || u.created_at)
// //     const diffDays = Math.floor((aujourdhui.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24))
// //     return diffDays <= 30
// //   }).length || 0

// //   // Statistiques des cours
// //   const totalCours = cours?.length || 0
// //   const coursThisMonth = cours?.filter(c => new Date(c.created_at) >= debutMois).length || 0
  
// //   // Cours par type
// //   const coursByType: Record<string, number> = {}
// //   cours?.forEach(c => {
// //     const type = c.type_cours || 'theorique'
// //     coursByType[type] = (coursByType[type] || 0) + 1
// //   })

// //   // Statistiques des documents
// //   const totalDocuments = documents?.length || 0
// //   const documentsThisMonth = documents?.filter(d => new Date(d.created_at) >= debutMois).length || 0
// //   const totalDocumentSize = documents?.reduce((sum, d) => sum + (d.size || 0), 0) || 0
  
// //   // Statistiques des chunks
// //   const totalChunks = chunks?.length || 0
// //   const averageChunksPerDocument = totalDocuments > 0 ? totalChunks / totalDocuments : 0

// //   // Données pour le graphique de distribution des rôles
// //   const roleDistributionData = [
// //     { name: 'Étudiants', value: studentsCount, color: '#10b981' },
// //     { name: 'Enseignants', value: teachersCount, color: '#8b5cf6' },
// //     { name: 'Administrateurs', value: adminsCount, color: '#f59e0b' }
// //   ]

// //   // Données pour le graphique d'évolution
// //   const mois = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin']
// //   const registrationTrendData = mois.map((month, index) => {
// //     const monthDate = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth() - 5 + index, 1)
// //     const count = users?.filter(u => {
// //       const created = new Date(u.created_at)
// //       return created.getMonth() === monthDate.getMonth() && 
// //              created.getFullYear() === monthDate.getFullYear()
// //     }).length || 0
// //     return { month, count }
// //   })

// //   // Données pour le graphique par faculté
// //   const facultyDistributionData = faculties?.slice(0, 5).map(faculty => {
// //     const facultyUsers = users?.filter(u => u.department?.faculty?.id === faculty.id) || []
// //     return {
// //       name: faculty.name.length > 10 ? faculty.name.substring(0, 10) + '...' : faculty.name,
// //       students: facultyUsers.filter(u => u.role === 'student').length,
// //       teachers: facultyUsers.filter(u => u.role === 'teacher').length
// //     }
// //   }) || []

// //   // Données pour le graphique des types de cours
// //   const coursTypeColors: Record<string, string> = {
// //     'theorique': '#3b82f6',
// //     'mathematique': '#8b5cf6',
// //     'pratique': '#10b981',
// //     'methodologique': '#f59e0b',
// //     'applique': '#ef4444'
// //   }
  
// //   const coursTypeData = Object.entries(coursByType).map(([type, count]) => ({
// //     name: type,
// //     value: count,
// //     color: coursTypeColors[type] || '#6b7280'
// //   }))

// //   // Derniers utilisateurs
// //   const recentUsers = users
// //     ?.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
// //     .slice(0, 5) || []

// //   // Formatage de la taille des documents
// //   const formatFileSize = (bytes: number): string => {
// //     if (bytes === 0) return '0 B'
// //     const k = 1024
// //     const sizes = ['B', 'KB', 'MB', 'GB']
// //     const i = Math.floor(Math.log(bytes) / Math.log(k))
// //     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-50/50">
// //       <AdminNav activeTab="dashboard" />
      
// //       <div className="p-6 max-w-7xl mx-auto">
// //         {/* En-tête */}
// //         <div className="mb-6">
// //           <h1 className="text-2xl font-light tracking-wide">Tableau de bord</h1>
// //           <p className="text-sm text-gray-500 mt-0.5">
// //             Aperçu général du système
// //           </p>
// //         </div>

// //         {/* Statistiques principales - Première ligne */}
// //         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
// //           <StatCard
// //             title="Total utilisateurs"
// //             value={totalUsers}
// //             icon={Users}
// //             trend={`+${newUsersThisMonth}`}
// //             trendUp={true}
// //             color="blue"
// //           />
// //           <StatCard
// //             title="Étudiants"
// //             value={studentsCount}
// //             icon={GraduationCap}
// //             color="emerald"
// //           />
// //           <StatCard
// //             title="Enseignants"
// //             value={teachersCount}
// //             icon={UserCog}
// //             color="purple"
// //           />
// //           <StatCard
// //             title="Total cours"
// //             value={totalCours}
// //             icon={BookOpen}
// //             trend={`+${coursThisMonth}`}
// //             trendUp={true}
// //             color="orange"
// //           />
// //           <StatCard
// //             title="Documents"
// //             value={totalDocuments}
// //             icon={FileText}
// //             trend={`+${documentsThisMonth}`}
// //             trendUp={true}
// //             color="indigo"
// //           />
// //           <StatCard
// //             title="Chunks vectoriels"
// //             value={totalChunks}
// //             icon={Layers}
// //             color="slate"
// //           />
// //         </div>

// //         {/* Statistiques complémentaires - Deuxième ligne */}
// //         <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
// //           <StatsRow
// //             label="Crédits totaux"
// //             value={`${totalCredits.toFixed(2)} Coins`}
// //             icon={CreditCard}
// //             color="green"
// //           />
// //           <StatsRow
// //             label="Crédit moyen"
// //             value={`${averageCredit.toFixed(2)} Coins`}
// //             icon={CreditCard}
// //             color="blue"
// //           />
// //           <StatsRow
// //             label="Actifs ce mois"
// //             value={activeUsers}
// //             icon={CheckCircle2}
// //             color="purple"
// //           />
// //           <StatsRow
// //             label="Taille documents"
// //             value={formatFileSize(totalDocumentSize)}
// //             icon={Database}
// //             color="orange"
// //           />
// //           <StatsRow
// //             label="Moy. chunks/doc"
// //             value={averageChunksPerDocument.toFixed(1)}
// //             icon={Layers}
// //             color="gray"
// //           />
// //         </div>

// //         {/* Graphiques - Première ligne */}
// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
// //           <div className="lg:col-span-2">
// //             <RegistrationTrendChart data={registrationTrendData} />
// //           </div>
// //           <div>
// //             <RoleDistributionChart data={roleDistributionData} />
// //           </div>
// //         </div>

// //         {/* Graphiques - Deuxième ligne */}
// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
// //           <div className="lg:col-span-2">
// //             <FacultyDistributionChart data={facultyDistributionData} />
// //           </div>
// //           <div>
// //             <KeyMetrics data={{ 
// //               totalCredits, 
// //               activeUsers, 
// //               newThisMonth: newUsersThisMonth,
// //               totalCours,
// //               totalDocuments
// //             }} />
// //           </div>
// //         </div>

// //         {/* Troisième ligne - Types de cours et Activité */}
// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
// //           <div>
// //             <CoursTypeDistributionChart data={coursTypeData} />
// //           </div>
// //           <div className="lg:col-span-2">
// //             <RecentActivity users={recentUsers} />
// //           </div>
// //         </div>

// //         {/* Dernière ligne - Actions rapides */}
// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
// //           <div className="lg:col-start-3">
// //             <QuickActions />
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // app/admin/dashboard/AdminDashboardClient.tsx
// 'use client'

// import { useState } from 'react'
// import AdminNav from '@/components/admin/AdminNav'
// import { 
//   Users,
//   GraduationCap,
//   UserCog,
//   Building2,
//   BookOpen,
//   TrendingUp,
//   TrendingDown,
//   Calendar,
//   Activity,
//   Mail,
//   Shield,
//   ChevronRight,
//   FileText,
//   Database,
//   Layers,
//   CheckCircle2
// } from 'lucide-react'
// import Link from 'next/link'
// import { 
//   BarChart, 
//   Bar, 
//   XAxis, 
//   YAxis, 
//   CartesianGrid, 
//   Tooltip, 
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
//   AreaChart,
//   Area
// } from 'recharts'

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

// interface Cours {
//   id: string
//   titre: string
//   description: string | null
//   promotion: string | null
//   created_at: string
//   updated_at: string
//   type_cours: string | null
//   model_preference: string | null
//   faculty_id: string | null
//   department_id: string | null
//   filiere_id: string | null
//   user_id: string
// }

// interface Document {
//   id: string
//   cours_id: string
//   file_name: string
//   file_path: string
//   file_type: string | null
//   size: number | null
//   created_at: string
// }

// interface DocumentChunk {
//   id: string
//   doc_id: string
//   cours_id: string
//   content_chunk: string
//   chunk_index: number
//   created_at: string
// }

// interface DashboardStats {
//   // Utilisateurs
//   totalUsers: number
//   studentsCount: number
//   teachersCount: number
//   adminsCount: number
//   newUsersThisMonth: number
//   activeUsersThisMonth: number
  
//   // Cours
//   totalCours: number
//   coursThisMonth: number
//   coursByType: Record<string, number>
  
//   // Documents
//   totalDocuments: number
//   documentsThisMonth: number
//   totalDocumentSize: number
  
//   // Chunks
//   totalChunks: number
//   averageChunksPerDocument: number
// }

// // Composant pour les cartes de statistiques - Style mis à jour
// function StatCard({ 
//   title, 
//   value, 
//   icon: Icon, 
//   trend, 
//   trendUp = true,
//   color = 'blue',
//   subtitle 
// }: { 
//   title: string
//   value: number | string
//   icon: any
//   trend?: string
//   trendUp?: boolean
//   color?: 'blue' | 'green' | 'purple' | 'orange' | 'indigo' | 'emerald' | 'amber' | 'gray' | 'slate'
//   subtitle?: string
// }) {
//   const colorClasses = {
//     blue: { bg: 'bg-blue-50', text: 'text-blue-700', icon: 'text-blue-400', border: 'border-blue-200' },
//     green: { bg: 'bg-green-50', text: 'text-green-700', icon: 'text-green-400', border: 'border-green-200' },
//     purple: { bg: 'bg-purple-50', text: 'text-purple-700', icon: 'text-purple-400', border: 'border-purple-200' },
//     orange: { bg: 'bg-orange-50', text: 'text-orange-700', icon: 'text-orange-400', border: 'border-orange-200' },
//     indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', icon: 'text-indigo-400', border: 'border-indigo-200' },
//     emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: 'text-emerald-400', border: 'border-emerald-200' },
//     amber: { bg: 'bg-amber-50', text: 'text-amber-700', icon: 'text-amber-400', border: 'border-amber-200' },
//     gray: { bg: 'bg-gray-50', text: 'text-gray-700', icon: 'text-gray-400', border: 'border-gray-200' },
//     slate: { bg: 'bg-slate-50', text: 'text-slate-700', icon: 'text-slate-400', border: 'border-slate-200' }
//   }

//   const classes = colorClasses[color]

//   return (
//     <div className={`${classes.bg} border ${classes.border} p-3 hover:shadow-sm transition-shadow`}>
//       <div className="flex items-center justify-between">
//         <div className="text-2xl font-light ${classes.text}">{value}</div>
//         <Icon size={20} className={classes.icon} />
//       </div>
//       <div className="text-xs text-gray-500 mt-1">{title}</div>
//       {trend && (
//         <div className={`text-xs flex items-center gap-0.5 mt-1 ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
//           {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
//           {trend}
//         </div>
//       )}
//       {subtitle && (
//         <div className="text-xs text-gray-400 mt-0.5">{subtitle}</div>
//       )}
//     </div>
//   )
// }

// // Composant pour les stats complémentaires
// function StatsRow({ label, value, icon: Icon, color = 'gray' }: { label: string; value: string | number; icon: any; color?: string }) {
//   const colorMap: Record<string, string> = {
//     gray: 'bg-gray-50/50 border-gray-100 text-gray-700',
//     green: 'bg-green-50/50 border-green-100 text-green-700',
//     blue: 'bg-blue-50/50 border-blue-100 text-blue-700',
//     purple: 'bg-purple-50/50 border-purple-100 text-purple-700',
//     orange: 'bg-orange-50/50 border-orange-100 text-orange-700'
//   }
  
//   return (
//     <div className={`border p-3 ${colorMap[color]}`}>
//       <div className="text-xl font-light">{value}</div>
//       <div className="text-xs text-gray-500 flex items-center gap-1">
//         <Icon size={12} /> {label}
//       </div>
//     </div>
//   )
// }

// // Composant pour le graphique de distribution des rôles
// function RoleDistributionChart({ data }: { data: { name: string; value: number; color: string }[] }) {
//   const total = data.reduce((sum, item) => sum + item.value, 0)
  
//   return (
//     <div className="bg-white border border-gray-200">
//       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
//         <h3 className="text-sm font-medium text-gray-700">Distribution par rôle</h3>
//         <p className="text-xs text-gray-400 mt-0.5">Répartition des utilisateurs</p>
//       </div>
//       <div className="p-4">
//         <div className="h-64">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={data}
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={60}
//                 outerRadius={80}
//                 paddingAngle={2}
//                 dataKey="value"
//               >
//                 {data.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.color} />
//                 ))}
//               </Pie>
//               <Tooltip 
//                 contentStyle={{ 
//                   backgroundColor: 'white', 
//                   border: '1px solid #e5e7eb',
//                   borderRadius: '0',
//                   fontSize: '12px'
//                 }}
//               />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
//         <div className="flex justify-center gap-6 mt-4">
//           {data.map((item, index) => {
//             const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0
//             return (
//               <div key={index} className="flex items-center gap-2">
//                 <div className="w-3 h-3" style={{ backgroundColor: item.color }} />
//                 <span className="text-xs text-gray-600">{item.name}</span>
//                 <span className="text-xs font-medium text-gray-900">{percentage}%</span>
//               </div>
//             )
//           })}
//         </div>
//       </div>
//     </div>
//   )
// }

// // Composant pour le graphique d'évolution des inscriptions
// function RegistrationTrendChart({ data }: { data: { month: string; count: number }[] }) {
//   return (
//     <div className="bg-white border border-gray-200">
//       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
//         <h3 className="text-sm font-medium text-gray-700">Évolution des inscriptions</h3>
//         <p className="text-xs text-gray-400 mt-0.5">6 derniers mois</p>
//       </div>
//       <div className="p-4">
//         <div className="h-64">
//           <ResponsiveContainer width="100%" height="100%">
//             <AreaChart data={data}>
//               <defs>
//                 <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
//                   <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
//                 </linearGradient>
//               </defs>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//               <XAxis 
//                 dataKey="month" 
//                 tick={{ fontSize: 11, fill: '#6b7280' }}
//                 axisLine={{ stroke: '#e5e7eb' }}
//                 tickLine={false}
//               />
//               <YAxis 
//                 tick={{ fontSize: 11, fill: '#6b7280' }}
//                 axisLine={{ stroke: '#e5e7eb' }}
//                 tickLine={false}
//               />
//               <Tooltip 
//                 contentStyle={{ 
//                   backgroundColor: 'white', 
//                   border: '1px solid #e5e7eb',
//                   borderRadius: '0',
//                   fontSize: '12px'
//                 }}
//               />
//               <Area 
//                 type="monotone" 
//                 dataKey="count" 
//                 stroke="#000000" 
//                 strokeWidth={2}
//                 fill="url(#colorCount)" 
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   )
// }

// // Composant pour le graphique de répartition par faculté
// function FacultyDistributionChart({ data }: { data: { name: string; students: number; teachers: number }[] }) {
//   return (
//     <div className="bg-white border border-gray-200">
//       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
//         <h3 className="text-sm font-medium text-gray-700">Répartition par faculté</h3>
//         <p className="text-xs text-gray-400 mt-0.5">Étudiants et enseignants</p>
//       </div>
//       <div className="p-4">
//         <div className="h-64">
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={data} barSize={32}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//               <XAxis 
//                 dataKey="name" 
//                 tick={{ fontSize: 11, fill: '#6b7280' }}
//                 axisLine={{ stroke: '#e5e7eb' }}
//                 tickLine={false}
//               />
//               <YAxis 
//                 tick={{ fontSize: 11, fill: '#6b7280' }}
//                 axisLine={{ stroke: '#e5e7eb' }}
//                 tickLine={false}
//               />
//               <Tooltip 
//                 contentStyle={{ 
//                   backgroundColor: 'white', 
//                   border: '1px solid #e5e7eb',
//                   borderRadius: '0',
//                   fontSize: '12px'
//                 }}
//               />
//               <Legend 
//                 wrapperStyle={{ fontSize: '11px', paddingTop: '16px' }}
//                 iconType="square"
//               />
//               <Bar dataKey="students" name="Étudiants" fill="#10b981" radius={[2, 2, 0, 0]} />
//               <Bar dataKey="teachers" name="Enseignants" fill="#8b5cf6" radius={[2, 2, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   )
// }

// // Composant pour le graphique des types de cours
// function CoursTypeDistributionChart({ data }: { data: { name: string; value: number; color: string }[] }) {
//   const total = data.reduce((sum, item) => sum + item.value, 0)
  
//   const typeLabels: Record<string, string> = {
//     'theorique': 'Théorique',
//     'mathematique': 'Mathématique',
//     'pratique': 'Pratique',
//     'methodologique': 'Méthodologique',
//     'applique': 'Appliqué'
//   }
  
//   return (
//     <div className="bg-white border border-gray-200">
//       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
//         <h3 className="text-sm font-medium text-gray-700">Types de cours</h3>
//         <p className="text-xs text-gray-400 mt-0.5">Répartition par catégorie</p>
//       </div>
//       <div className="p-4">
//         <div className="h-64">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={data}
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={50}
//                 outerRadius={75}
//                 paddingAngle={2}
//                 dataKey="value"
//               >
//                 {data.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.color} />
//                 ))}
//               </Pie>
//               <Tooltip 
//                 contentStyle={{ 
//                   backgroundColor: 'white', 
//                   border: '1px solid #e5e7eb',
//                   borderRadius: '0',
//                   fontSize: '12px'
//                 }}
//                 formatter={(value, name) => [`${value} cours`, typeLabels[name] || name]}
//               />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
//         <div className="flex flex-wrap justify-center gap-4 mt-4">
//           {data.slice(0, 5).map((item, index) => {
//             const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0
//             return (
//               <div key={index} className="flex items-center gap-2">
//                 <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
//                 <span className="text-xs text-gray-600">{typeLabels[item.name] || item.name}</span>
//                 <span className="text-xs font-medium text-gray-900">{percentage}%</span>
//               </div>
//             )
//           })}
//         </div>
//       </div>
//     </div>
//   )
// }

// // Composant pour l'activité récente
// function RecentActivity({ users }: { users: User[] }) {
//   const getInitials = (name: string | null) => {
//     if (!name) return '?'
//     return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
//   }

//   const getRoleInfo = (role: string) => {
//     const roles = {
//       admin: { label: 'Admin', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: '🛡️' },
//       teacher: { label: 'Enseignant', color: 'bg-violet-50 text-violet-700 border-violet-200', icon: '📚' },
//       student: { label: 'Étudiant', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '🎓' }
//     }
//     return roles[role as keyof typeof roles] || roles.student
//   }

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString)
//     const now = new Date()
//     const diffTime = Math.abs(now.getTime() - date.getTime())
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
//     if (diffDays === 0) return "Aujourd'hui"
//     if (diffDays === 1) return "Hier"
//     if (diffDays < 7) return `Il y a ${diffDays} jour${diffDays > 1 ? 's' : ''}`
//     return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
//   }

//   return (
//     <div className="bg-white border border-gray-200">
//       <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
//         <div>
//           <h3 className="text-sm font-medium text-gray-700">Activité récente</h3>
//           <p className="text-xs text-gray-400 mt-0.5">Dernières inscriptions</p>
//         </div>
//         <Link 
//           href="/admin/utilisateurs" 
//           className="text-xs text-gray-500 hover:text-black flex items-center gap-1 transition-colors"
//         >
//           Voir tout
//           <ChevronRight size={14} />
//         </Link>
//       </div>
//       <div className="divide-y divide-gray-100">
//         {users?.map((user) => {
//           const roleInfo = getRoleInfo(user.role)
//           const initials = getInitials(user.full_name)
          
//           return (
//             <div key={user.id} className="p-4 hover:bg-gray-50/50 transition-colors">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0">
//                   <span className="text-sm font-medium text-gray-600">{initials}</span>
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2">
//                     <p className="text-sm font-medium text-gray-900 truncate">
//                       {user.full_name || 'Sans nom'}
//                     </p>
//                     <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 text-xs border ${roleInfo.color}`}>
//                       <span className="text-[10px]">{roleInfo.icon}</span>
//                       {roleInfo.label}
//                     </span>
//                   </div>
//                   <p className="text-xs text-gray-500 truncate mt-0.5 flex items-center gap-1">
//                     <Mail size={10} />
//                     {user.email}
//                   </p>
//                   {user.role === 'student' && user.matricule && (
//                     <p className="text-xs text-gray-400 mt-0.5">{user.matricule}</p>
//                   )}
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-gray-400">{formatDate(user.created_at)}</p>
//                 </div>
//               </div>
//             </div>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// // Composant pour les actions rapides
// function QuickActions() {
//   const actions = [
//     { label: 'Nouvel utilisateur', href: '/admin/utilisateurs', icon: Users, color: 'bg-blue-50 text-blue-600 border-blue-200' },
//     { label: 'Nouvelle faculté', href: '/admin/facultes', icon: Building2, color: 'bg-purple-50 text-purple-600 border-purple-200' },
//     { label: 'Nouveau département', href: '/admin/departements', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
//     { label: 'Nouveau cours', href: '/admin/cours', icon: FileText, color: 'bg-amber-50 text-amber-600 border-amber-200' },
//   ]

//   return (
//     <div className="bg-white border border-gray-200">
//       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
//         <h3 className="text-sm font-medium text-gray-700">Actions rapides</h3>
//         <p className="text-xs text-gray-400 mt-0.5">Accès directs</p>
//       </div>
//       <div className="p-4">
//         <div className="grid grid-cols-2 gap-2">
//           {actions.map((action, index) => (
//             <Link
//               key={index}
//               href={action.href}
//               className={`flex items-center gap-2 p-3 border ${action.color} hover:opacity-80 transition-opacity`}
//             >
//               <action.icon size={16} />
//               <span className="text-xs font-medium">{action.label}</span>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }

// // Composant pour les indicateurs clés
// function KeyMetrics({ data }: { data: { activeUsers: number; newThisMonth: number; totalCours: number; totalDocuments: number } }) {
//   return (
//     <div className="bg-white border border-gray-200">
//       <div className="p-4 border-b border-gray-200 bg-gray-50/50">
//         <h3 className="text-sm font-medium text-gray-700">Indicateurs clés</h3>
//         <p className="text-xs text-gray-400 mt-0.5">Ce mois-ci</p>
//       </div>
//       <div className="p-4 space-y-4">
//         <div>
//           <div className="flex justify-between text-xs mb-1">
//             <span className="text-gray-500">Utilisateurs actifs</span>
//             <span className="font-medium text-gray-900">{data.activeUsers}</span>
//           </div>
//           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
//             <div className="h-full bg-blue-500 rounded-full" style={{ width: '60%' }} />
//           </div>
//         </div>
//         <div>
//           <div className="flex justify-between text-xs mb-1">
//             <span className="text-gray-500">Nouveaux ce mois</span>
//             <span className="font-medium text-gray-900">{data.newThisMonth}</span>
//           </div>
//           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
//             <div className="h-full bg-purple-500 rounded-full" style={{ width: '40%' }} />
//           </div>
//         </div>
//         <div>
//           <div className="flex justify-between text-xs mb-1">
//             <span className="text-gray-500">Total cours</span>
//             <span className="font-medium text-gray-900">{data.totalCours}</span>
//           </div>
//           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
//             <div className="h-full bg-orange-500 rounded-full" style={{ width: '50%' }} />
//           </div>
//         </div>
//         <div>
//           <div className="flex justify-between text-xs mb-1">
//             <span className="text-gray-500">Documents</span>
//             <span className="font-medium text-gray-900">{data.totalDocuments}</span>
//           </div>
//           <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
//             <div className="h-full bg-indigo-500 rounded-full" style={{ width: '45%' }} />
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// // Composant client principal
// export default function AdminDashboardClient({ 
//   initialUsers, 
//   initialFaculties, 
//   initialDepartments,
//   initialCours,
//   initialDocuments,
//   initialChunks
// }: { 
//   initialUsers: User[]
//   initialFaculties: Faculty[]
//   initialDepartments: Department[]
//   initialCours: Cours[]
//   initialDocuments: Document[]
//   initialChunks: DocumentChunk[]
// }) {
//   const [users] = useState<User[]>(initialUsers)
//   const [faculties] = useState<Faculty[]>(initialFaculties)
//   const [departments] = useState<Department[]>(initialDepartments)
//   const [cours] = useState<Cours[]>(initialCours)
//   const [documents] = useState<Document[]>(initialDocuments)
//   const [chunks] = useState<DocumentChunk[]>(initialChunks)

//   // Calcul des statistiques utilisateurs
//   const totalUsers = users?.length || 0
//   const studentsCount = users?.filter(u => u.role === 'student').length || 0
//   const teachersCount = users?.filter(u => u.role === 'teacher').length || 0
//   const adminsCount = users?.filter(u => u.role === 'admin').length || 0
  
//   const aujourdhui = new Date()
//   const debutMois = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), 1)
//   const newUsersThisMonth = users?.filter(u => new Date(u.created_at) >= debutMois).length || 0
  
//   const activeUsers = users?.filter(u => {
//     const lastActivity = new Date(u.updated_at || u.created_at)
//     const diffDays = Math.floor((aujourdhui.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24))
//     return diffDays <= 30
//   }).length || 0

//   // Statistiques des cours
//   const totalCours = cours?.length || 0
//   const coursThisMonth = cours?.filter(c => new Date(c.created_at) >= debutMois).length || 0
  
//   // Cours par type
//   const coursByType: Record<string, number> = {}
//   cours?.forEach(c => {
//     const type = c.type_cours || 'theorique'
//     coursByType[type] = (coursByType[type] || 0) + 1
//   })

//   // Statistiques des documents
//   const totalDocuments = documents?.length || 0
//   const documentsThisMonth = documents?.filter(d => new Date(d.created_at) >= debutMois).length || 0
//   const totalDocumentSize = documents?.reduce((sum, d) => sum + (d.size || 0), 0) || 0
  
//   // Statistiques des chunks
//   const totalChunks = chunks?.length || 0
//   const averageChunksPerDocument = totalDocuments > 0 ? totalChunks / totalDocuments : 0

//   // Données pour le graphique de distribution des rôles
//   const roleDistributionData = [
//     { name: 'Étudiants', value: studentsCount, color: '#10b981' },
//     { name: 'Enseignants', value: teachersCount, color: '#8b5cf6' },
//     { name: 'Administrateurs', value: adminsCount, color: '#f59e0b' }
//   ]

//   // Données pour le graphique d'évolution
//   const mois = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin']
//   const registrationTrendData = mois.map((month, index) => {
//     const monthDate = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth() - 5 + index, 1)
//     const count = users?.filter(u => {
//       const created = new Date(u.created_at)
//       return created.getMonth() === monthDate.getMonth() && 
//              created.getFullYear() === monthDate.getFullYear()
//     }).length || 0
//     return { month, count }
//   })

//   // Données pour le graphique par faculté
//   const facultyDistributionData = faculties?.slice(0, 5).map(faculty => {
//     const facultyUsers = users?.filter(u => u.department?.faculty?.id === faculty.id) || []
//     return {
//       name: faculty.name.length > 10 ? faculty.name.substring(0, 10) + '...' : faculty.name,
//       students: facultyUsers.filter(u => u.role === 'student').length,
//       teachers: facultyUsers.filter(u => u.role === 'teacher').length
//     }
//   }) || []

//   // Données pour le graphique des types de cours
//   const coursTypeColors: Record<string, string> = {
//     'theorique': '#3b82f6',
//     'mathematique': '#8b5cf6',
//     'pratique': '#10b981',
//     'methodologique': '#f59e0b',
//     'applique': '#ef4444'
//   }
  
//   const coursTypeData = Object.entries(coursByType).map(([type, count]) => ({
//     name: type,
//     value: count,
//     color: coursTypeColors[type] || '#6b7280'
//   }))

//   // Derniers utilisateurs
//   const recentUsers = users
//     ?.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
//     .slice(0, 5) || []

//   // Formatage de la taille des documents
//   const formatFileSize = (bytes: number): string => {
//     if (bytes === 0) return '0 B'
//     const k = 1024
//     const sizes = ['B', 'KB', 'MB', 'GB']
//     const i = Math.floor(Math.log(bytes) / Math.log(k))
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
//   }

//   return (
//     <div className="min-h-screen bg-gray-50/50">
//       <AdminNav activeTab="dashboard" />
      
//       <div className="p-6 max-w-7xl mx-auto">
//         {/* En-tête */}
//         <div className="mb-6">
//           <h1 className="text-2xl font-light tracking-wide">Tableau de bord</h1>
//           <p className="text-sm text-gray-500 mt-0.5">
//             Aperçu général du système
//           </p>
//         </div>

//         {/* Statistiques principales - Première ligne */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
//           <StatCard
//             title="Total utilisateurs"
//             value={totalUsers}
//             icon={Users}
//             trend={`+${newUsersThisMonth}`}
//             trendUp={true}
//             color="blue"
//           />
//           <StatCard
//             title="Étudiants"
//             value={studentsCount}
//             icon={GraduationCap}
//             color="emerald"
//           />
//           <StatCard
//             title="Enseignants"
//             value={teachersCount}
//             icon={UserCog}
//             color="purple"
//           />
//           <StatCard
//             title="Total cours"
//             value={totalCours}
//             icon={BookOpen}
//             trend={`+${coursThisMonth}`}
//             trendUp={true}
//             color="orange"
//           />
//           <StatCard
//             title="Documents"
//             value={totalDocuments}
//             icon={FileText}
//             trend={`+${documentsThisMonth}`}
//             trendUp={true}
//             color="indigo"
//           />
//           <StatCard
//             title="Chunks vectoriels"
//             value={totalChunks}
//             icon={Layers}
//             color="slate"
//           />
//         </div>

//         {/* Statistiques complémentaires - Deuxième ligne */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
//           <StatsRow
//             label="Actifs ce mois"
//             value={activeUsers}
//             icon={CheckCircle2}
//             color="purple"
//           />
//           <StatsRow
//             label="Taille documents"
//             value={formatFileSize(totalDocumentSize)}
//             icon={Database}
//             color="orange"
//           />
//           <StatsRow
//             label="Moy. chunks/doc"
//             value={averageChunksPerDocument.toFixed(1)}
//             icon={Layers}
//             color="gray"
//           />
//           <StatsRow
//             label="Nouveaux utilisateurs"
//             value={newUsersThisMonth}
//             icon={Users}
//             color="blue"
//           />
//         </div>

//         {/* Graphiques - Première ligne */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//           <div className="lg:col-span-2">
//             <RegistrationTrendChart data={registrationTrendData} />
//           </div>
//           <div>
//             <RoleDistributionChart data={roleDistributionData} />
//           </div>
//         </div>

//         {/* Graphiques - Deuxième ligne */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//           <div className="lg:col-span-2">
//             <FacultyDistributionChart data={facultyDistributionData} />
//           </div>
//           <div>
//             <KeyMetrics data={{ 
//               activeUsers, 
//               newThisMonth: newUsersThisMonth,
//               totalCours,
//               totalDocuments
//             }} />
//           </div>
//         </div>

//         {/* Troisième ligne - Types de cours et Activité */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//           <div>
//             <CoursTypeDistributionChart data={coursTypeData} />
//           </div>
//           <div className="lg:col-span-2">
//             <RecentActivity users={recentUsers} />
//           </div>
//         </div>

//         {/* Dernière ligne - Actions rapides */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-start-3">
//             <QuickActions />
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

'use client'

import { useState } from 'react'
import AdminNav from '@/components/admin/AdminNav'
import { 
  Users,
  GraduationCap,
  UserCog,
  Building2,
  BookOpen,
  TrendingUp,
  TrendingDown,
  Calendar,
  Activity,
  Mail,
  Shield,
  ChevronRight,
  FileText,
  Database,
  Layers,
  CheckCircle2
} from 'lucide-react'
import Link from 'next/link'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area
} from 'recharts'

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
}

interface Document {
  id: string
  cours_id: string
  file_name: string
  file_path: string
  file_type: string | null
  size: number | null
  created_at: string
}

interface DocumentChunk {
  id: string
  doc_id: string
  cours_id: string
  content_chunk: string
  chunk_index: number
  created_at: string
}

interface DashboardStats {
  // Utilisateurs
  totalUsers: number
  studentsCount: number
  teachersCount: number
  adminsCount: number
  newUsersThisMonth: number
  activeUsersThisMonth: number
  
  // Cours
  totalCours: number
  coursThisMonth: number
  coursByType: Record<string, number>
  
  // Documents
  totalDocuments: number
  documentsThisMonth: number
  totalDocumentSize: number
  
  // Chunks
  totalChunks: number
  averageChunksPerDocument: number
}

// Composant Skeleton pour le chargement
function StatCardSkeleton() {
  return (
    <div className="border border-gray-200 p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="animate-pulse bg-gray-200 rounded h-8 w-16" />
        <div className="animate-pulse bg-gray-200 rounded-full h-5 w-5" />
      </div>
      <div className="animate-pulse bg-gray-200 rounded h-3 w-24" />
      <div className="animate-pulse bg-gray-200 rounded h-3 w-16 mt-1" />
    </div>
  )
}

function ChartSkeleton({ large = false }: { large?: boolean }) {
  return (
    <div className={`bg-white border border-gray-200 ${large ? 'lg:col-span-2' : ''}`}>
      <div className="p-4 border-b border-gray-200">
        <div className="animate-pulse bg-gray-200 rounded h-4 w-48 mb-1" />
        <div className="animate-pulse bg-gray-200 rounded h-3 w-32" />
      </div>
      <div className="p-4">
        <div className="animate-pulse bg-gray-200 rounded h-64 w-full" />
      </div>
    </div>
  )
}

function ActivitySkeleton() {
  return (
    <div className="lg:col-span-2 bg-white border border-gray-200">
      <div className="p-4 border-b border-gray-200 flex justify-between">
        <div>
          <div className="animate-pulse bg-gray-200 rounded h-4 w-32 mb-1" />
          <div className="animate-pulse bg-gray-200 rounded h-3 w-24" />
        </div>
        <div className="animate-pulse bg-gray-200 rounded h-4 w-16" />
      </div>
      <div className="divide-y divide-gray-100">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="p-4 flex items-center gap-3">
            <div className="animate-pulse bg-gray-200 rounded-full w-10 h-10 flex-shrink-0" />
            <div className="flex-1">
              <div className="animate-pulse bg-gray-200 rounded h-4 w-32 mb-1" />
              <div className="animate-pulse bg-gray-200 rounded h-3 w-48" />
            </div>
            <div className="animate-pulse bg-gray-200 rounded h-3 w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}

// Composant pour les cartes de statistiques - Style mis à jour
function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendUp = true,
  color = 'blue',
  subtitle 
}: { 
  title: string
  value: number | string
  icon: any
  trend?: string
  trendUp?: boolean
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'indigo' | 'emerald' | 'amber' | 'gray' | 'slate'
  subtitle?: string
}) {
  const colorClasses = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-700', icon: 'text-blue-400', border: 'border-blue-200' },
    green: { bg: 'bg-green-50', text: 'text-green-700', icon: 'text-green-400', border: 'border-green-200' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-700', icon: 'text-purple-400', border: 'border-purple-200' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-700', icon: 'text-orange-400', border: 'border-orange-200' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', icon: 'text-indigo-400', border: 'border-indigo-200' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: 'text-emerald-400', border: 'border-emerald-200' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-700', icon: 'text-amber-400', border: 'border-amber-200' },
    gray: { bg: 'bg-gray-50', text: 'text-gray-700', icon: 'text-gray-400', border: 'border-gray-200' },
    slate: { bg: 'bg-slate-50', text: 'text-slate-700', icon: 'text-slate-400', border: 'border-slate-200' }
  }

  const classes = colorClasses[color]

  return (
    <div className={`${classes.bg} border ${classes.border} p-3 hover:shadow-sm transition-shadow`}>
      <div className="flex items-center justify-between">
        <div className={`text-2xl font-light ${classes.text}`}>{value}</div>
        <Icon size={20} className={classes.icon} />
      </div>
      <div className="text-xs text-gray-500 mt-1">{title}</div>
      {trend && (
        <div className={`text-xs flex items-center gap-0.5 mt-1 ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
          {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trend}
        </div>
      )}
      {subtitle && (
        <div className="text-xs text-gray-400 mt-0.5">{subtitle}</div>
      )}
    </div>
  )
}

// Composant pour les stats complémentaires
function StatsRow({ label, value, icon: Icon, color = 'gray' }: { label: string; value: string | number; icon: any; color?: string }) {
  const colorMap: Record<string, string> = {
    gray: 'bg-gray-50/50 border-gray-100 text-gray-700',
    green: 'bg-green-50/50 border-green-100 text-green-700',
    blue: 'bg-blue-50/50 border-blue-100 text-blue-700',
    purple: 'bg-purple-50/50 border-purple-100 text-purple-700',
    orange: 'bg-orange-50/50 border-orange-100 text-orange-700'
  }
  
  return (
    <div className={`border p-3 ${colorMap[color]}`}>
      <div className="text-xl font-light">{value}</div>
      <div className="text-xs text-gray-500 flex items-center gap-1">
        <Icon size={12} /> {label}
      </div>
    </div>
  )
}

// Composant pour le graphique de distribution des rôles
function RoleDistributionChart({ data }: { data: { name: string; value: number; color: string }[] }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  
  return (
    <div className="bg-white border border-gray-200">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-sm font-medium text-gray-700">Distribution par rôle</h3>
        <p className="text-xs text-gray-400 mt-0.5">Répartition des utilisateurs</p>
      </div>
      <div className="p-4">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '0',
                  fontSize: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-6 mt-4">
          {data.map((item, index) => {
            const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0
            return (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-gray-600">{item.name}</span>
                <span className="text-xs font-medium text-gray-900">{percentage}%</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Composant pour le graphique d'évolution des inscriptions
function RegistrationTrendChart({ data }: { data: { month: string; count: number }[] }) {
  return (
    <div className="bg-white border border-gray-200">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-sm font-medium text-gray-700">Évolution des inscriptions</h3>
        <p className="text-xs text-gray-400 mt-0.5">6 derniers mois</p>
      </div>
      <div className="p-4">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '0',
                  fontSize: '12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="count" 
                stroke="#000000" 
                strokeWidth={2}
                fill="url(#colorCount)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

// Composant pour le graphique de répartition par faculté
function FacultyDistributionChart({ data }: { data: { name: string; students: number; teachers: number }[] }) {
  return (
    <div className="bg-white border border-gray-200">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-sm font-medium text-gray-700">Répartition par faculté</h3>
        <p className="text-xs text-gray-400 mt-0.5">Étudiants et enseignants</p>
      </div>
      <div className="p-4">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '0',
                  fontSize: '12px'
                }}
              />
              <Legend 
                wrapperStyle={{ fontSize: '11px', paddingTop: '16px' }}
                iconType="square"
              />
              <Bar dataKey="students" name="Étudiants" fill="#10b981" radius={[2, 2, 0, 0]} />
              <Bar dataKey="teachers" name="Enseignants" fill="#8b5cf6" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

// Composant pour le graphique des types de cours
function CoursTypeDistributionChart({ data }: { data: { name: string; value: number; color: string }[] }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  
  const typeLabels: Record<string, string> = {
    'theorique': 'Théorique',
    'mathematique': 'Mathématique',
    'pratique': 'Pratique',
    'methodologique': 'Méthodologique',
    'applique': 'Appliqué'
  }
  
  return (
    <div className="bg-white border border-gray-200">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-sm font-medium text-gray-700">Types de cours</h3>
        <p className="text-xs text-gray-400 mt-0.5">Répartition par catégorie</p>
      </div>
      <div className="p-4">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '0',
                  fontSize: '12px'
                }}
                formatter={(value, name) => [`${value} cours`, typeLabels[name] || name]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {data.slice(0, 5).map((item, index) => {
            const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0
            return (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-gray-600">{typeLabels[item.name] || item.name}</span>
                <span className="text-xs font-medium text-gray-900">{percentage}%</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Composant pour l'activité récente
function RecentActivity({ users }: { users: User[] }) {
  const getInitials = (name: string | null) => {
    if (!name) return '?'
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
  }

  const getRoleInfo = (role: string) => {
    const roles = {
      admin: { label: 'Admin', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: '🛡️' },
      teacher: { label: 'Enseignant', color: 'bg-violet-50 text-violet-700 border-violet-200', icon: '📚' },
      student: { label: 'Étudiant', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '🎓' }
    }
    return roles[role as keyof typeof roles] || roles.student
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return "Aujourd'hui"
    if (diffDays === 1) return "Hier"
    if (diffDays < 7) return `Il y a ${diffDays} jour${diffDays > 1 ? 's' : ''}`
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
  }

  return (
    <div className="bg-white border border-gray-200">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-700">Activité récente</h3>
          <p className="text-xs text-gray-400 mt-0.5">Dernières inscriptions</p>
        </div>
        <Link 
          href="/admin/utilisateurs" 
          className="text-xs text-gray-500 hover:text-black flex items-center gap-1 transition-colors"
        >
          Voir tout
          <ChevronRight size={14} />
        </Link>
      </div>
      <div className="divide-y divide-gray-100">
        {users?.map((user) => {
          const roleInfo = getRoleInfo(user.role)
          const initials = getInitials(user.full_name)
          
          return (
            <div key={user.id} className="p-4 hover:bg-gray-50/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-gray-600">{initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {user.full_name || 'Sans nom'}
                    </p>
                    <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 text-xs border ${roleInfo.color}`}>
                      <span className="text-[10px]">{roleInfo.icon}</span>
                      {roleInfo.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate mt-0.5 flex items-center gap-1">
                    <Mail size={10} />
                    {user.email}
                  </p>
                  {user.role === 'student' && user.matricule && (
                    <p className="text-xs text-gray-400 mt-0.5">{user.matricule}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{formatDate(user.created_at)}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Composant pour les actions rapides
function QuickActions() {
  const actions = [
    { label: 'Nouvel utilisateur', href: '/admin/utilisateurs', icon: Users, color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { label: 'Nouvelle faculté', href: '/admin/facultes', icon: Building2, color: 'bg-purple-50 text-purple-600 border-purple-200' },
    { label: 'Nouveau département', href: '/admin/departements', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
    { label: 'Nouveau cours', href: '/admin/cours', icon: FileText, color: 'bg-amber-50 text-amber-600 border-amber-200' },
  ]

  return (
    <div className="bg-white border border-gray-200">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-sm font-medium text-gray-700">Actions rapides</h3>
        <p className="text-xs text-gray-400 mt-0.5">Accès directs</p>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-2 gap-2">
          {actions.map((action, index) => (
            <Link
              key={index}
              href={action.href}
              className={`flex items-center gap-2 p-3 border ${action.color} hover:opacity-80 transition-opacity`}
            >
              <action.icon size={16} />
              <span className="text-xs font-medium">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

// Composant pour les indicateurs clés
function KeyMetrics({ data }: { data: { activeUsers: number; newThisMonth: number; totalCours: number; totalDocuments: number } }) {
  return (
    <div className="bg-white border border-gray-200">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-sm font-medium text-gray-700">Indicateurs clés</h3>
        <p className="text-xs text-gray-400 mt-0.5">Ce mois-ci</p>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500">Utilisateurs actifs</span>
            <span className="font-medium text-gray-900">{data.activeUsers}</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: '60%' }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500">Nouveaux ce mois</span>
            <span className="font-medium text-gray-900">{data.newThisMonth}</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full" style={{ width: '40%' }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500">Total cours</span>
            <span className="font-medium text-gray-900">{data.totalCours}</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 rounded-full" style={{ width: '50%' }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500">Documents</span>
            <span className="font-medium text-gray-900">{data.totalDocuments}</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full" style={{ width: '45%' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Composant client principal
export default function AdminDashboardClient({ 
  initialUsers, 
  initialFaculties, 
  initialDepartments,
  initialCours,
  initialDocuments,
  initialChunks
}: { 
  initialUsers: User[]
  initialFaculties: Faculty[]
  initialDepartments: Department[]
  initialCours: Cours[]
  initialDocuments: Document[]
  initialChunks: DocumentChunk[]
}) {
  const [loading, setLoading] = useState(true)
  const [users] = useState<User[]>(initialUsers)
  const [faculties] = useState<Faculty[]>(initialFaculties)
  const [departments] = useState<Department[]>(initialDepartments)
  const [cours] = useState<Cours[]>(initialCours)
  const [documents] = useState<Document[]>(initialDocuments)
  const [chunks] = useState<DocumentChunk[]>(initialChunks)

  // Simuler un chargement pour montrer le skeleton
  useState(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  })

  // Afficher le skeleton pendant le chargement
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        
        <div className="p-6 max-w-7xl mx-auto">
          {/* En-tête */}
          <div className="mb-6">
            <div className="animate-pulse bg-gray-200 rounded h-8 w-64 mb-2" />
            <div className="animate-pulse bg-gray-200 rounded h-4 w-48" />
          </div>

          {/* Statistiques principales - Première ligne */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
            {[...Array(6)].map((_, i) => (
              <StatCardSkeleton key={i} />
            ))}
          </div>

          {/* Statistiques complémentaires - Deuxième ligne */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="border border-gray-100 p-3">
                <div className="animate-pulse bg-gray-200 rounded h-7 w-12 mb-2" />
                <div className="animate-pulse bg-gray-200 rounded h-3 w-20" />
              </div>
            ))}
          </div>

          {/* Graphiques - Première ligne */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <ChartSkeleton large />
            <ChartSkeleton />
          </div>

          {/* Graphiques - Deuxième ligne */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <ChartSkeleton large />
            <div className="bg-white border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <div className="animate-pulse bg-gray-200 rounded h-4 w-32 mb-1" />
                <div className="animate-pulse bg-gray-200 rounded h-3 w-24" />
              </div>
              <div className="p-4 space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1">
                      <div className="animate-pulse bg-gray-200 rounded h-3 w-24" />
                      <div className="animate-pulse bg-gray-200 rounded h-3 w-8" />
                    </div>
                    <div className="animate-pulse bg-gray-200 rounded-full h-1.5 w-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Troisième ligne - Types de cours et Activité */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <ChartSkeleton />
            <ActivitySkeleton />
          </div>

          {/* Dernière ligne - Actions rapides */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-start-3">
              <div className="bg-white border border-gray-200">
                <div className="p-4 border-b border-gray-200">
                  <div className="animate-pulse bg-gray-200 rounded h-4 w-32 mb-1" />
                  <div className="animate-pulse bg-gray-200 rounded h-3 w-24" />
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="flex items-center gap-2 p-3 border border-gray-200">
                        <div className="animate-pulse bg-gray-200 rounded h-4 w-4" />
                        <div className="animate-pulse bg-gray-200 rounded h-3 w-20" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Calcul des statistiques utilisateurs
  const totalUsers = users?.length || 0
  const studentsCount = users?.filter(u => u.role === 'student').length || 0
  const teachersCount = users?.filter(u => u.role === 'teacher').length || 0
  const adminsCount = users?.filter(u => u.role === 'admin').length || 0
  
  const aujourdhui = new Date()
  const debutMois = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), 1)
  const newUsersThisMonth = users?.filter(u => new Date(u.created_at) >= debutMois).length || 0
  
  const activeUsers = users?.filter(u => {
    const lastActivity = new Date(u.updated_at || u.created_at)
    const diffDays = Math.floor((aujourdhui.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24))
    return diffDays <= 30
  }).length || 0

  // Statistiques des cours
  const totalCours = cours?.length || 0
  const coursThisMonth = cours?.filter(c => new Date(c.created_at) >= debutMois).length || 0
  
  // Cours par type
  const coursByType: Record<string, number> = {}
  cours?.forEach(c => {
    const type = c.type_cours || 'theorique'
    coursByType[type] = (coursByType[type] || 0) + 1
  })

  // Statistiques des documents
  const totalDocuments = documents?.length || 0
  const documentsThisMonth = documents?.filter(d => new Date(d.created_at) >= debutMois).length || 0
  const totalDocumentSize = documents?.reduce((sum, d) => sum + (d.size || 0), 0) || 0
  
  // Statistiques des chunks
  const totalChunks = chunks?.length || 0
  const averageChunksPerDocument = totalDocuments > 0 ? totalChunks / totalDocuments : 0

  // Données pour le graphique de distribution des rôles
  const roleDistributionData = [
    { name: 'Étudiants', value: studentsCount, color: '#10b981' },
    { name: 'Enseignants', value: teachersCount, color: '#8b5cf6' },
    { name: 'Administrateurs', value: adminsCount, color: '#f59e0b' }
  ]

  // Données pour le graphique d'évolution
  const mois = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin']
  const registrationTrendData = mois.map((month, index) => {
    const monthDate = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth() - 5 + index, 1)
    const count = users?.filter(u => {
      const created = new Date(u.created_at)
      return created.getMonth() === monthDate.getMonth() && 
             created.getFullYear() === monthDate.getFullYear()
    }).length || 0
    return { month, count }
  })

  // Données pour le graphique par faculté
  const facultyDistributionData = faculties?.slice(0, 5).map(faculty => {
    const facultyUsers = users?.filter(u => u.department?.faculty?.id === faculty.id) || []
    return {
      name: faculty.name.length > 10 ? faculty.name.substring(0, 10) + '...' : faculty.name,
      students: facultyUsers.filter(u => u.role === 'student').length,
      teachers: facultyUsers.filter(u => u.role === 'teacher').length
    }
  }) || []

  // Données pour le graphique des types de cours
  const coursTypeColors: Record<string, string> = {
    'theorique': '#3b82f6',
    'mathematique': '#8b5cf6',
    'pratique': '#10b981',
    'methodologique': '#f59e0b',
    'applique': '#ef4444'
  }
  
  const coursTypeData = Object.entries(coursByType).map(([type, count]) => ({
    name: type,
    value: count,
    color: coursTypeColors[type] || '#6b7280'
  }))

  // Derniers utilisateurs
  const recentUsers = users
    ?.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5) || []

  // Formatage de la taille des documents
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <AdminNav activeTab="dashboard" />
      
      <div className="p-6 max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6">
          <h1 className="text-2xl font-light tracking-wide">Tableau de bord</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Aperçu général du système
          </p>
        </div>

        {/* Statistiques principales - Première ligne */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
          <StatCard
            title="Total utilisateurs"
            value={totalUsers}
            icon={Users}
            trend={`+${newUsersThisMonth}`}
            trendUp={true}
            color="blue"
          />
          <StatCard
            title="Étudiants"
            value={studentsCount}
            icon={GraduationCap}
            color="emerald"
          />
          <StatCard
            title="Enseignants"
            value={teachersCount}
            icon={UserCog}
            color="purple"
          />
          <StatCard
            title="Total cours"
            value={totalCours}
            icon={BookOpen}
            trend={`+${coursThisMonth}`}
            trendUp={true}
            color="orange"
          />
          <StatCard
            title="Documents"
            value={totalDocuments}
            icon={FileText}
            trend={`+${documentsThisMonth}`}
            trendUp={true}
            color="indigo"
          />
          <StatCard
            title="Chunks vectoriels"
            value={totalChunks}
            icon={Layers}
            color="slate"
          />
        </div>

        {/* Statistiques complémentaires - Deuxième ligne */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <StatsRow
            label="Actifs ce mois"
            value={activeUsers}
            icon={CheckCircle2}
            color="purple"
          />
          <StatsRow
            label="Taille documents"
            value={formatFileSize(totalDocumentSize)}
            icon={Database}
            color="orange"
          />
          <StatsRow
            label="Moy. chunks/doc"
            value={averageChunksPerDocument.toFixed(1)}
            icon={Layers}
            color="gray"
          />
          <StatsRow
            label="Nouveaux utilisateurs"
            value={newUsersThisMonth}
            icon={Users}
            color="blue"
          />
        </div>

        {/* Graphiques - Première ligne */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <RegistrationTrendChart data={registrationTrendData} />
          </div>
          <div>
            <RoleDistributionChart data={roleDistributionData} />
          </div>
        </div>

        {/* Graphiques - Deuxième ligne */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <FacultyDistributionChart data={facultyDistributionData} />
          </div>
          <div>
            <KeyMetrics data={{ 
              activeUsers, 
              newThisMonth: newUsersThisMonth,
              totalCours,
              totalDocuments
            }} />
          </div>
        </div>

        {/* Troisième ligne - Types de cours et Activité */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div>
            <CoursTypeDistributionChart data={coursTypeData} />
          </div>
          <div className="lg:col-span-2">
            <RecentActivity users={recentUsers} />
          </div>
        </div>

        {/* Dernière ligne - Actions rapides */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-start-3">
            <QuickActions />
          </div>
        </div>
      </div>
    </div>
  )
}