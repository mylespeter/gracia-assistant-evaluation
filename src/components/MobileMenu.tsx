
// 'use client'

// import { useState, useEffect, useRef } from 'react'
// import Link from 'next/link'
// import { X, BotIcon, Activity } from 'lucide-react'

// import { 
//   Home, 
//   Upload,File,
//   Search, 
//   Users, 
//   Calendar, 
//   Briefcase, 
//   Network 
// } from 'lucide-react'
// import { RoleIcon } from './RoleIcon'
// import ThemeSwitch from './ThemeSwitch'
// import { motion, AnimatePresence, Variants } from 'framer-motion'
// import { LogoutButton } from './LogoutBouton'
// import Loader from './Loader'
// import { ArrowLongRightIcon } from '@heroicons/react/24/outline'
// import UserNotifications from './UserNotifications'

// const iconMap = {
//   home: Home,
//   upload: Upload,
//   file: File,
//   search: Search,
//   users: Users,
//   activity:Activity,
//   calendar: Calendar,
//   briefcase: Briefcase,
//   network: Network,
//   bot: BotIcon
// } as const

// const getInitials = (name: string) =>
//   name
//     .split(' ')
//     .map(part => part.charAt(0).toUpperCase())
//     .join('')
//     .slice(0, 2)

// interface MobileMenuProps {
//   navigationLinks: Array<{
//     href: string
//     iconName: keyof typeof iconMap
//     label: string
//   }>
//   user: {
//     name: string
//     email: string
//     profil_url?: string | null
//     role: string
//   }
//   styles: {
//     bg: string
//     text: string
//     border: string
//     dark: {
//       bg: string
//       text: string
//       border: string
//     }
//   }
//   currentRole: {
//     label: string
//     color: string
//   }
// }

// export function MobileMenu({ 
//   navigationLinks, 
//   user, 
//   styles, 
//   currentRole
// }: MobileMenuProps) {
//   const [isOpen, setIsOpen] = useState(false)
//   const [isMounted, setIsMounted] = useState(false)
//   const menuRef = useRef<HTMLDivElement>(null)

//   // S'assurer que le composant est monté avant les animations
//   useEffect(() => {
//     setIsMounted(true)
//   }, [])

//   // Empêcher le scroll du body quand le menu est ouvert
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = 'hidden'
//       // Forcer un reflow pour éviter les animations glitch
//       if (menuRef.current) {
//         menuRef.current.getBoundingClientRect()
//       }
//     } else {
//       document.body.style.overflow = 'unset'
//     }

//     return () => {
//       document.body.style.overflow = 'unset'
//     }
//   }, [isOpen])

//   const menuVariants: Variants = {
//     closed: {
//       x: '100%',
//       transition: {
//         type: 'spring',
//         stiffness: 400,
//         damping: 40
//       }
//     },
//     open: {
//       x: 0,
//       transition: {
//         type: 'spring',
//         stiffness: 400,
//         damping: 40,
//         staggerChildren: 0.05,
//         delayChildren: 0.1
//       }
//     }
//   }

//   const itemVariants: Variants = {
//     closed: {
//       x: 30,
//       opacity: 0,
//       transition: {
//         duration: 0.2
//       }
//     },
//     open: {
//       x: 0,
//       opacity: 1,
//       transition: {
//         type: 'spring',
//         stiffness: 500,
//         damping: 30
//       }
//     }
//   }

//   const overlayVariants: Variants = {
//     closed: {
//       opacity: 0,
//       transition: {
//         duration: 0.3
//       }
//     },
//     open: {
//       opacity: 1,
//       transition: {
//         duration: 0.3
//       }
//     }
//   }

//   // Ne pas render l'animation avant que le composant soit monté
//   if (!isMounted) {
//     return (
//       <>
//         <div>
//           <Link href="/chat">
//             <img src='/generative.png' className='dark:invert w-6' alt="Chat"/>
//           </Link>
//         </div>
//         <div>
//           <Link href="/recherche">
//             <img src='/search2.png' className='dark:invert w-4' alt="Recherche"/>
//           </Link>
//         </div>
//         <div>
//           <UserNotifications/>
//         </div>
//         <button className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-300 dark:hover:bg-gray-800">
//           <div className="hidden md:flex items-start flex-col text-right">
//             <span className="text-xs font-medium text-gray-900 dark:text-white truncate max-w-[100px]">
//               {user.name}
//             </span>
//             <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[100px]">
//               {user.email}
//             </span>
//           </div>
//           <div className="relative">
//             {user.profil_url ? (
//               <img 
//                 src={user.profil_url} 
//                 alt="Photo de profil"
//                 className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600 transition-colors duration-300"
//               />
//             ) : (
//               <div className={`
//                 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300
//                 ${styles.bg} dark:${styles.dark.bg}
//               `}>
//                 <span className="text-white font-semibold text-sm">
//                   {getInitials(user.name)}
//                 </span>
//               </div>
//             )}
//             <div className={`
//               absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800
//               flex items-center justify-center transition-colors duration-300
//               ${styles.bg} dark:${styles.dark.bg}
//             `}>
//               <RoleIcon role={user.role} className="h-2 w-2 text-white" />
//             </div>
//           </div>
//         </button>
//       </>
//     )
//   }

//   return (
//     <>
//       <div>
//         <Link href="/chat">
//           <img src='/generative.png' className='dark:invert w-6' alt="Chat"/>
//         </Link>
//       </div>
//       <div>
//         <Link href="/recherche">
//           <img src='/search2.png' className='dark:invert w-4' alt="Recherche"/>
//         </Link>
//       </div>
//       <div>
//         <UserNotifications/>
//       </div>
      
//       {/* Bouton déclencheur - Avatar OU Initials */}
//       <button 
//         className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-300 dark:hover:bg-gray-800"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         {/* Nom d'utilisateur - caché sur mobile */}
//         <div className="hidden md:flex items-start flex-col text-right">
//           <span className="text-xs font-medium text-gray-900 dark:text-white truncate max-w-[100px]">
//             {user.name}
//           </span>
//           <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[100px]">
//             {user.email}
//           </span>
//         </div>
        
//         {/* Avatar OU Initials avec badge de rôle */}
//         <div className="relative">
//           {user.profil_url ? (
//             <img 
//               src={user.profil_url} 
//               alt="Photo de profil"
//               className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600 transition-colors duration-300"
//             />
//           ) : (
//             <div className={`
//               w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300
//               ${styles.bg} dark:${styles.dark.bg}
//             `}>
//               <span className="text-white font-semibold text-sm">
//                 {getInitials(user.name)}
//               </span>
//             </div>
//           )}
//           {/* Badge de rôle */}
//           <div className={`
//             absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800
//             flex items-center justify-center transition-colors duration-300
//             ${styles.bg} dark:${styles.dark.bg}
//           `}>
//             <RoleIcon role={user.role} className="h-2 w-2 text-white" />
//           </div>
//         </div>
//       </button>

//       {/* Menu mobile overlay avec Framer Motion */}
//       <AnimatePresence mode="wait">
//         {isOpen && (
//           <>
//             {/* Overlay */}
//             <motion.div
//               key="overlay"
//               variants={overlayVariants}
//               initial="closed"
//               animate="open"
//               exit="closed"
//               className="fixed z-50 inset-0 bg-black bg-opacity-50 h-screen lg:hidden dark:bg-opacity-70"
//               onClick={() => setIsOpen(false)}
//             />
            
//             {/* Menu panel - hauteur fixe sans animation de hauteur */}
//             <motion.div
//               key="menu"
//               ref={menuRef}
//               variants={menuVariants}
//               initial="closed"
//               animate="open"
//               exit="closed"
//               className="fixed z-50 right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-xl lg:hidden dark:bg-gray-900 dark:border-l dark:border-gray-700"
//               onClick={(e) => e.stopPropagation()}
//               style={{ 
//                 height: '100vh', // Hauteur fixe
//                 overflow: 'hidden' // Empêche tout débordement pendant l'animation
//               }}
//             >
//               <div className="h-full flex flex-col bg-white dark:bg-slate-800">
//                 {/* En-tête du menu avec logo et fermeture */}
//                 <motion.div 
//                   className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0"
//                   variants={itemVariants}
//                 >
//                   <Link href="/" onClick={() => setIsOpen(false)} className="flex-shrink-0">
//                     <img 
//                       src="/logo.png" 
//                       className='w-[80px] dark:filter dark:brightness-0 dark:invert transition-all duration-300' 
//                       alt="cx" 
//                     />
//                   </Link>
//                   <div className="flex items-center gap-3">
//                     <ThemeSwitch />
//                     <button 
//                       onClick={() => setIsOpen(false)}
//                       className="p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300"
//                     >
//                       <X size={20} className="text-gray-600 dark:text-gray-400" />
//                     </button>
//                   </div>
//                 </motion.div>

//                 {/* Section utilisateur */}
//                 <Link 
//                   href="/profile"
//                   className="block w-full flex-shrink-0"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   <motion.div 
//                     className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50"
//                     variants={itemVariants}
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className="relative">
//                         {user.profil_url ? (
//                           <img 
//                             src={user.profil_url} 
//                             alt="Photo de profil"
//                             className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
//                           />
//                         ) : (
//                           <div className={`
//                             w-12 h-12 rounded-full flex items-center justify-center
//                             ${styles.bg} dark:${styles.dark.bg}
//                           `}>
//                             <span className="text-white font-semibold text-sm">
//                               {getInitials(user.name)}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <div className="font-medium text-gray-900 dark:text-white truncate">{user.name}</div>
//                         <div className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</div>
//                         <div className="text-xs text-gray-700 dark:text-gray-500 truncate flex items-center gap-1">
//                           <ArrowLongRightIcon className='w-4 h-4'/>
//                           Modifier le profil
//                         </div>
//                       </div>
//                     </div>
//                   </motion.div>
//                 </Link>

//                 {/* Navigation mobile avec scroll */}
//                 <motion.div 
//                   className="flex-1 overflow-hidden"
//                   variants={itemVariants}
//                 >
//                   <div className="h-full overflow-y-auto hide-scrollbar p-4">
//                     <div className="grid grid-cols-2 gap-3">
//                       {navigationLinks.map((link, index) => {
//                         const IconComponent = iconMap[link.iconName]
//                         return (
//                           <motion.div
//                             key={link.href}
//                             variants={itemVariants}
//                             custom={index}
//                           >
//                             <Link
//                               href={link.href}
//                               className="flex flex-col items-center p-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50"
//                               onClick={() => setIsOpen(false)}
//                             >
//                               <IconComponent 
//                                 size={24} 
//                                 className="mb-2 text-gray-600 dark:text-gray-400 flex-shrink-0" 
//                               />
//                               <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
//                                 {link.label}
//                               </span>
//                             </Link>
//                           </motion.div>
//                         )
//                       })}
//                     </div>

//                     {/* Actions utilisateur */}
//                     <motion.div 
//                       className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700"
//                       variants={itemVariants}
//                     >
//                       <div className='grid place-content-center p-4 rounded-xl bg-gray-100/90 dark:bg-gray-700/50'>
//                         <LogoutButton />
//                       </div>
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>

//       <style jsx global>{`
//         .hide-scrollbar {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//         .hide-scrollbar::-webkit-scrollbar {
//           display: none;
//         }
//       `}</style>
//     </>
//   )
// }
'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { X, BotIcon, Activity, Headset, BookmarkCheck } from 'lucide-react'

import { 
  Home, 
  Upload,
  File,
  Search, 
Folder,
  Users, 
  Calendar, 
  Briefcase, 
  Network 
} from 'lucide-react'
import { FaThumbtack } from 'react-icons/fa'

import { RoleIcon } from './RoleIcon'
import ThemeSwitch from './ThemeSwitch'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import { LogoutButton } from './LogoutBouton'
import Loader from './Loader'
import { ArrowLongRightIcon } from '@heroicons/react/24/outline'
import UserNotifications from './UserNotifications'
import { head } from 'lodash'

const iconMap = {
  home: Home,
  thumbtack: BookmarkCheck,
  upload: Upload,
  file: File,
  folder: Folder,
  search: Search,
  headset: Headset,
  users: Users,
  activity: Activity,
  calendar: Calendar,
  briefcase: Briefcase,
  network: Network,
  bot: BotIcon
} as const

const getInitials = (name: string) =>
  name
    .split(' ')
    .map(part => part.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2)

interface MobileMenuProps {
  navigationLinks: Array<{
    href: string
    iconName: keyof typeof iconMap
    label: string
  }>
  user: {
    name: string
    email: string
    profil_url?: string | null
    role: string
  }
  styles: {
    bg: string
    text: string
    border: string
    dark: {
      bg: string
      text: string
      border: string
    }
  }
  currentRole: {
    label: string
    color: string
  }
}

export function MobileMenu({ 
  navigationLinks, 
  user, 
  styles, 
  currentRole
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // S'assurer que le composant est monté avant les animations
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Empêcher le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.position = 'fixed'
      document.body.style.width = '100%'
    } else {
      document.body.style.overflow = 'unset'
      document.body.style.position = 'unset'
      document.body.style.width = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
      document.body.style.position = 'unset'
      document.body.style.width = 'unset'
    }
  }, [isOpen])

  const menuVariants: Variants = {
    closed: {
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        duration: 0.3
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants: Variants = {
    closed: {
      x: 30,
      opacity: 0,
      transition: {
        duration: 0.2
      }
    },
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 500,
        damping: 30
      }
    }
  }

  const overlayVariants: Variants = {
    closed: {
      opacity: 0,
      transition: {
        duration: 0.2
      }
    },
    open: {
      opacity: 1,
      transition: {
        duration: 0.2
      }
    }
  }

  // Ne pas render l'animation avant que le composant soit monté
  if (!isMounted) {
    return (
      <>
        <div>
          <Link href="/chat">
            <img src='/generative.png' className='dark:invert w-6' alt="Chat"/>
          </Link>
        </div>
        {/* <div>
          <Link href="/recherche">
            <img src='/search2.png' className='dark:invert w-4' alt="Recherche"/>
          </Link>
        </div> */}
        <div>
          <UserNotifications/>
        </div>
        <button className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-300 dark:hover:bg-gray-800">
          <div className="hidden md:flex items-start flex-col text-right">
            <span className="text-xs font-medium text-gray-900 dark:text-white truncate max-w-[100px]">
              {user.name}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[100px]">
              {user.email}
            </span>
          </div>
          <div className="relative">
            
            {user.profil_url ? (
              <img 
                src={user.profil_url} 
                alt="Photo de profil"
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600 transition-colors duration-300"
              />
            ) : (
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300
                ${styles.bg} dark:${styles.dark.bg}
              `}>
                <span className="text-white font-semibold text-sm">
                  {getInitials(user.name)}
                </span>
              </div>
            )}
            <div className={`
              absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800
              flex items-center justify-center transition-colors duration-300
              ${styles.bg} dark:${styles.dark.bg}
            `}>
              <RoleIcon role={user.role} className="h-2 w-2 text-white" />
            </div>
          </div>
        </button>
      </>
    )
  }

  return (
    <>
      <div>
        <Link href="/chat">
          <img src='/generative.png' className='dark:invert w-6' alt="Chat"/>
        </Link>
      </div>
      {/* <div>
        <Link href="/recherche">
          <img src='/search2.png' className='dark:invert w-4' alt="Recherche"/>
        </Link>
      </div> */}
      <div>
        <UserNotifications/>
      </div>
      
      {/* Bouton déclencheur - Avatar OU Initials */}
      <button 
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-300 dark:hover:bg-gray-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* Nom d'utilisateur - caché sur mobile */}
        <div className="hidden md:flex items-start flex-col text-right">
          <span className="text-xs font-medium text-gray-900 dark:text-white truncate max-w-[100px]">
            {user.name}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[100px]">
            {user.email}
          </span>
        </div>
        
        {/* Avatar OU Initials avec badge de rôle */}
        <div className="relative">
          {user.profil_url ? (
            <img 
              src={user.profil_url} 
              alt="Photo de profil"
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600 transition-colors duration-300"
            />
          ) : (
            <div className={`
              w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300
              ${styles.bg} dark:${styles.dark.bg}
            `}>
              <span className="text-white font-semibold text-sm">
                {getInitials(user.name)}
              </span>
            </div>
          )}
          {/* Badge de rôle */}
          <div className={`
            absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800
            flex items-center justify-center transition-colors duration-300
            ${styles.bg} dark:${styles.dark.bg}
          `}>
            <RoleIcon role={user.role} className="h-2 w-2 text-white" />
          </div>
        </div>
      </button>

      {/* Menu mobile overlay avec Framer Motion */}
      <AnimatePresence mode="sync">
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed z-50 inset-0 bg lg:hidden dark:bg-opacity-70"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Menu panel - hauteur fixe sans animation de hauteur */}
            <motion.div
              key="menu"
              ref={menuRef}
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed z-50 right-0 top-0 h-screen w-4/5 max-w-sm bg-white shadow-xl lg:hidden dark:bg-gray-900 dark:border-l dark:border-gray-700"
              onClick={(e) => e.stopPropagation()}
              style={{ 
                height: '100vh',
                overflow: 'hidden'
              }}
            >
              <div className="h-full flex flex-col bg-white dark:bg-slate-800">
                {/* En-tête du menu avec logo et fermeture */}
                <motion.div 
                  className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0"
                  variants={itemVariants}
                >
                  <Link href="/" onClick={() => setIsOpen(false)} className="flex-shrink-0">
                    <img 
                      src="/logo.png" 
                      className='w-[80px] dark:filter dark:brightness-0 dark:invert transition-all duration-300' 
                      alt="cx" 
                    />
                  </Link>
                  <div className="flex items-center gap-3">
                    <ThemeSwitch />
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300"
                    >
                      <X size={20} className="text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                </motion.div>

                {/* Section utilisateur */}
                <Link 
                  href="/profile"
                  className="block w-full flex-shrink-0"
                  onClick={() => setIsOpen(false)}
                >
                  <motion.div 
                    className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50"
                    variants={itemVariants}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        {user.profil_url ? (
                          <img 
                            src={user.profil_url} 
                            alt="Photo de profil"
                            className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
                          />
                        ) : (
                          <div className={`
                            w-12 h-12 rounded-full flex items-center justify-center
                            ${styles.bg} dark:${styles.dark.bg}
                          `}>
                            <span className="text-white font-semibold text-sm">
                              {getInitials(user.name)}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 dark:text-white truncate">{user.name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</div>
                        <div className="text-xs text-gray-700 dark:text-gray-500 truncate flex items-center gap-1">
                          <ArrowLongRightIcon className='w-4 h-4'/>
                          Modifier le profil
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>

                {/* Navigation mobile avec scroll */}
                <motion.div 
                  className="flex-1 overflow-hidden"
                  variants={itemVariants}
                >
                  <div className="h-full overflow-y-auto hide-scrollbar">
                    <div className="p-4">
                      <div className="grid grid-cols-2 gap-3">
                        {navigationLinks.map((link, index) => {
                          const IconComponent = iconMap[link.iconName]
                          return (
                            <motion.div
                              key={link.href}
                              variants={itemVariants}
                              custom={index}
                            >
                              <Link
                                href={link.href}
                                className="flex flex-col items-center p-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                                onClick={() => setIsOpen(false)}
                              >
                                <IconComponent 
                                  size={24} 
                                  className="mb-2 text-gray-600 dark:text-gray-400 flex-shrink-0" 
                                />
                                <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
                                  {link.label}
                                </span>
                              </Link>
                            </motion.div>
                          )
                        })}
                      </div>

                      {/* Actions utilisateur */}
                      <motion.div 
                        className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700"
                        variants={itemVariants}
                      >
                        <div className='grid place-content-center p-4 rounded-xl bg-gray-100/90 dark:bg-gray-700/50'>
                          <LogoutButton />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        /* Empêcher le scroll sur le body quand le menu est ouvert */
        body.no-scroll {
          overflow: hidden;
          position: fixed;
          width: 100%;
        }
      `}</style>
    </>
  )
}