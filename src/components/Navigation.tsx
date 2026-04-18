
// components/Navigation.tsx

import Link from 'next/link'
import { DocumentIcon } from '@heroicons/react/24/solid'
import { LogOut, Home,Headset,Folder,BookmarkCheck, Upload,Activity, File, BotIcon, Search, Users, Calendar, Briefcase, Network } from 'lucide-react'
import { requireAuth } from '@/utils/session'
import { NavLinks } from './NavLinks'
import { MobileMenu } from './MobileMenu'
import { RoleIcon } from './RoleIcon'
import { LogoutButton } from './LogoutBouton'
import ThemeSwitch from './ThemeSwitch'
import UserNotifications from './UserNotifications'
import { head } from 'lodash'
import { FaThumbtack } from 'react-icons/fa'
// Mappage des icônes par nom pour éviter de passer des composants
const iconMap = {
  home: Home,
  activity: Activity,
  thumbtack: BookmarkCheck,
  upload: Upload,
  headset: Headset,
  folder: Folder,
  search: Search,
  file: File,
  users: Users,
  calendar: Calendar,
  briefcase: Briefcase,
  network: Network,
  bot: BotIcon 
} as const

// Déplacer la fonction getInitials ici (elle sera utilisée uniquement côté serveur)
const getInitials = (name: string) =>
  name
    .split(' ')
    .map(part => part.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2)

export default async function Navigation() {
  const user = await requireAuth()

  // Configuration des rôles avec typage strict
  type RoleKey = 'admin' | 'check_in_admin' | 'teacher' | 'student' | 'alumni'
  
  const roleConfig = {
    admin: {
      label: 'Administrateur' as const,
      color: 'purple' as const,
    },
    check_in_admin: {
      label: 'Admin Check-in' as const,
      color: 'red' as const,
    },
    teacher: {
      label: 'Enseignant' as const,
      color: 'blue' as const,
    },
    student: {
      label: 'Étudiant' as const,
      color: 'green' as const,
    },
    alumni: {
      label: 'Ancien élève' as const,
      color: 'orange' as const,
    }
  }

  const currentRole = roleConfig[user.role as RoleKey] || {
    label: 'Utilisateur' as const,
    color: 'gray' as const,
  }

  // Typage strict pour les couleurs
  type ColorKey = 'purple' | 'red' | 'blue' | 'green' | 'orange' | 'gray'
  
  const colorStyles: Record<ColorKey, { 
    border: string; 
    bg: string; 
    text: string;
    dark: {
      border: string;
      bg: string;
      text: string;
    }
  }> = {
    purple: { 
      border: 'border-purple-500', 
      bg: 'bg-purple-500', 
      text: 'text-purple-600',
      dark: {
        border: 'border-purple-400',
        bg: 'bg-purple-400',
        text: 'text-purple-300'
      }
    },
    red: { 
      border: 'border-red-500', 
      bg: 'bg-red-500', 
      text: 'text-red-600',
      dark: {
        border: 'border-red-400',
        bg: 'bg-red-400',
        text: 'text-red-300'
      }
    },
    blue: { 
      border: 'border-blue-500', 
      bg: 'bg-blue-500', 
      text: 'text-blue-600',
      dark: {
        border: 'border-blue-400',
        bg: 'bg-blue-400',
        text: 'text-blue-300'
      }
    },
    green: { 
      border: 'border-green-500', 
      bg: 'bg-green-500', 
      text: 'text-green-600',
      dark: {
        border: 'border-green-400',
        bg: 'bg-green-400',
        text: 'text-green-300'
      }
    },
    orange: { 
      border: 'border-orange-500', 
      bg: 'bg-orange-500', 
      text: 'text-orange-600',
      dark: {
        border: 'border-orange-400',
        bg: 'bg-orange-400',
        text: 'text-orange-300'
      }
    },
    gray: { 
      border: 'border-gray-500', 
      bg: 'bg-gray-500', 
      text: 'text-gray-600',
      dark: {
        border: 'border-gray-400',
        bg: 'bg-gray-400',
        text: 'text-gray-300'
      }
    }
  }

  const styles = colorStyles[currentRole.color]

  // Configuration des liens par rôle
  const linkConfig = {
    admin: [
      { href: '/admin/users', iconName: 'users' as const, label: 'Users' },
      // { href: '/admin/tfc', iconName: 'search' as const, label: 'Admin' },
      { href: '/tfc', iconName: 'file' as const, label: 'List' },
      { href: '/chat', iconName: 'bot' as const, label: 'Chat' },
      { href: '/admin/activity', iconName: 'activity' as const, label: 'Activity' }
        ,{ href: '/favorites', iconName: 'thumbtack' as const, label: 'Favorites' }
    ],
    check_in_admin: [
      { href: '/admin/', iconName: 'calendar' as const, label: 'Check-in' },
      { href: '/check-in', iconName: 'search' as const, label: 'Recherche' }
      ,{ href: '/support', iconName: 'headset' as const, label: 'Support' }
    ],
    teacher: [
      { href: '/tfc/', iconName: 'file' as const, label: 'TFCs' },
      { href: '/students', iconName: 'users' as const, label: 'Étudiants' },
      { href: '/tfc/explorer', iconName: 'folder' as const, label: 'TFC' }
              ,{ href: '/favorites', iconName: 'thumbtack' as const, label: 'Favorites' }

        ,{ href: '/support', iconName: 'headset' as const, label: 'Support' }
    ],
    student: [
      // { href: '/student/', iconName: 'upload' as const, label: 'Mes Cours' },
       { href: '/chat', iconName: 'bot' as const, label: 'Chat' },
      { href: '/tfc/', iconName: 'file' as const, label: 'TFCs' }
              ,{ href: '/favorites', iconName: 'thumbtack' as const, label: 'Favorites' }

        ,{ href: '/support', iconName: 'headset' as const, label: 'Support' }
    ],
    alumni: [
      { href: '/alumni/', iconName: 'network' as const, label: 'Réseau' },
      { href: '/tfc', iconName: 'briefcase' as const, label: 'Offres' }
        ,{ href: '/support', iconName: 'headset' as const, label: 'Support' }
    ]
  }

  const roleLinks = linkConfig[user.role as RoleKey] || []
  const navigationLinks = [
    { href: '/', iconName: 'home' as const, label: 'Accueil' },
    ...roleLinks
  ]

  return (
    <nav className="bg-white/30 dark:bg-gray-900 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto ">
        {/* Version desktop */}
        <div className="hidden lg:flex items-center h-16 gap-6">
          {/* Logo */}
          <Link href="/" className="flex-none">
            <div className=''>
              <img 
                src="/logo.png" 
                className='w-[80px] dark:filter dark:brightness-0 dark:invert transition-all duration-300' 
                alt="cx" 
              />
            </div>
          </Link>
          
          <div className='hidden  items-center gap-1 md:flex'>

          {/* Theme Switch */}
          <ThemeSwitch/>
          <UserNotifications/>
          <div>
                    <Link href="/recherche">
                      <img src='/search2.png' className='dark:invert w-4' alt="Recherche"/>
                    </Link>
                  </div>
          </div>

          <div className="flex items-center gap-1 flex-1 justify-center">
            <NavLinks links={navigationLinks} styles={styles} />
          </div>

          {/* Section utilisateur */}
          <div className="flex items-center gap-3">
            {/* Avatar utilisateur */}
            <div className="relative group">
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300 cursor-pointer">
                <div className="flex flex-col text-right">
                  <span className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[120px]">
                    {user.name}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[80px]">
                    {user.email}
                  </span>
                </div>
                
                {/* Photo de profil ou initiales */}
                {user.profil_url ? (
                  <div className="relative">
                    <img 
                      src={user.profil_url} 
                      alt="Photo de profil"
                      className="w-10 h-10 rounded-full object-cover border-4 border-gray-300 dark:border-gray-600 transition-colors duration-300"
                    />
                    <div className={`
                      absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-200 dark:border-gray-700 
                      flex items-center justify-center transition-colors duration-300
                      ${styles.bg} dark:${styles.dark.bg}
                    `}>
                      <RoleIcon role={user.role} className="h-2 w-2 text-white" />
                    </div>
                  </div>
                ) : (
                  <div className={`
                    relative w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300
                    ${styles.bg} dark:${styles.dark.bg}
                  `}>
                    <span className="text-white font-semibold text-sm">
                      {getInitials(user.name)}
                    </span>
                    <div className={`
                      absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800
                      flex items-center justify-center transition-colors duration-300
                      ${styles.bg} dark:${styles.dark.bg}
                    `}>
                      <RoleIcon role={user.role} className="h-2 w-2 text-white" />
                    </div>
                  </div>
                )}
              </div>

              {/* Tooltip */}
              <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg py-2 px-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href='/profile'>
                  <p className='underline text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200 mb-2'>
                    Edit profile
                  </p>
                </Link>
                <div className="font-medium text-gray-900 dark:text-white">{user.name}</div>
                <div className="text-gray-500 dark:text-gray-400 text-sm">{user.email}</div>
                <div className={`
                  mt-1 text-sm font-medium transition-colors duration-300
                  ${styles.text} dark:${styles.dark.text}
                `}>
                  {currentRole.label}
                </div>
                
                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <LogoutButton /> 
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Version mobile */}
        <div className="lg:hidden flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex-none">
              <img 
                src="/logo.png" 
                className='w-[70px] dark:filter dark:brightness-0 dark:invert transition-all duration-300' 
                alt="cx" 
              />
            </Link>
          </div>

          {/* Avatar et menu mobile */}
          <div className="flex items-center gap-3">
          
            <MobileMenu 
              navigationLinks={navigationLinks}
              user={{
                ...user,
                role: user.role
              }}
              styles={styles}
              currentRole={currentRole}
            />
          </div>
        </div>
      </div>

      {/* Barre de statut privilégiée */}
      {user.privileged && (
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-t border-yellow-100 dark:border-yellow-800/50 transition-colors duration-300">
          <div className=" mx-auto px-4 py-1">
            <div className="flex items-center justify-center gap-2 text-amber-700 dark:text-amber-300 text-xs font-medium">
              <RoleIcon role="admin" className="h-3 w-3" />
              <span>Accès privilégié </span>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}