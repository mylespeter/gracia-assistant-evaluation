// 'use client'

// import { usePathname } from 'next/navigation'
// import Link from 'next/link'
// import { 
//   ChartBarIcon,
//   UserGroupIcon,
//   BuildingLibraryIcon,
//   AcademicCapIcon,
//   PlusCircleIcon
// } from '@heroicons/react/24/outline'

// export default function AdminNav({ activeTab = 'dashboard' }) {
//     const pathname = usePathname()
    
//     const tabs = [
//         { id: 'dashboard', name: 'Dashboard', icon: ChartBarIcon, href: '/admin/dashboard' },
//         { id: 'users', name: 'Utilisateurs', icon: UserGroupIcon, href: '/admin/users' },
//         { id: 'faculties', name: 'Facultés', icon: BuildingLibraryIcon, href: '/admin/faculties' },
//     ]

//     return (
//         <div className="border-b border-gray-200 bg-white">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="flex space-x-8">
//                     {tabs.map((tab) => {
//                         const Icon = tab.icon
//                         const isActive = pathname === tab.href || 
//                                        (tab.id === 'dashboard' && pathname === '/admin')
                        
//                         return (
//                             <Link
//                                 key={tab.id}
//                                 href={tab.href}
//                                 className={`flex items-center py-4 px-1 border-b-2 text-sm font-medium transition-colors
//                                     ${isActive 
//                                         ? 'border-blue-600 text-blue-600' 
//                                         : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                                     }`}
//                             >
//                                 <Icon className="h-5 w-5 mr-2" />
//                                 {tab.name}
//                             </Link>
//                         )
//                     })}
//                 </div>
//             </div>
//         </div>
//     )
// }


'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { 
  LayoutDashboard,
  Users,
  Building2,
  BookOpen,
  GraduationCap,
  CreditCard,
  Settings,
  ChevronRight
} from 'lucide-react'

interface AdminNavProps {
  activeTab?: string
}

export default function AdminNav({ activeTab = 'dashboard' }: AdminNavProps) {
    const pathname = usePathname()
    
    const mainTabs = [
        { 
          id: 'dashboard', 
          name: 'Tableau de bord', 
          icon: LayoutDashboard, 
          href: '/admin/dashboard' 
        },
        { 
          id: 'users', 
          name: 'Utilisateurs', 
          icon: Users, 
          href: '/admin/utilisateurs',
          badge: null
        },
        { 
          id: 'faculties', 
          name: 'Facultés', 
          icon: Building2, 
          href: '/admin/facultes' 
        },
       
    ]

    const secondaryTabs = [
        {
          id: 'credits',
          name: 'Crédits',
          icon: CreditCard,
          href: '/admin/credits'
        },
        {
          id: 'settings',
          name: 'Paramètres',
          icon: Settings,
          href: '/admin/parametres'
        }
    ]

    const isActive = (href: string, id: string) => {
      if (pathname === href) return true
      if (id === 'dashboard' && pathname === '/admin') return true
      if (pathname?.startsWith(href + '/')) return true
      return false
    }

    return (
        <div className="border-b border-gray-200 ">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between">
                    {/* Navigation principale */}
                    <nav className="flex items-center space-x-1">
                        {mainTabs.map((tab) => {
                            const Icon = tab.icon
                            const active = isActive(tab.href, tab.id)
                            
                            return (
                                <Link
                                    key={tab.id}
                                    href={tab.href}
                                    className={`
                                        relative flex items-center gap-2 px-4 py-3 text-sm font-light
                                        transition-all duration-200
                                        ${active 
                                            ? 'text-black border-b-2 border-black -mb-px' 
                                            : 'text-gray-500 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-300'
                                        }
                                    `}
                                >
                                    <Icon size={16} className={active ? 'text-black' : 'text-gray-400'} />
                                    <span>{tab.name}</span>
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Navigation secondaire */}
                    <nav className="flex items-center space-x-1">
                        {secondaryTabs.map((tab) => {
                            const Icon = tab.icon
                            const active = isActive(tab.href, tab.id)
                            
                            return (
                                <Link
                                    key={tab.id}
                                    href={tab.href}
                                    className={`
                                        flex items-center gap-2 px-3 py-3 text-sm font-light
                                        transition-all duration-200
                                        ${active 
                                            ? 'text-black' 
                                            : 'text-gray-400 hover:text-gray-700'
                                        }
                                    `}
                                    title={tab.name}
                                >
                                    <Icon size={16} />
                                    <span className="hidden lg:inline">{tab.name}</span>
                                </Link>
                            )
                        })}
                    </nav>
                </div>
            </div>

            {/* Fil d'Ariane optionnel - s'affiche sur les sous-pages */}
           
        </div>
    )
}