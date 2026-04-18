'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { logout } from '@/lib/auth-actions'
import { 
  User,
  ChevronDown,
  LogOut,
  Settings,
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Users,
  Building2,
  UserPlus,
  Sparkles,
  Calendar,
  Shield,
  Mail,
  CreditCard,
  Menu,
  Coins,
  X
} from 'lucide-react'

interface User {
  id: string
  full_name: string | null
  email: string
  role: 'admin' | 'teacher' | 'student'
  profile_image: string | null
  created_at: string
  credit?: number
}

export default function Navbar({ user }: { user: User | null }) {
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const handleLogout = async () => {
        await logout()
        router.push('/login')
        router.refresh()
    }

    const getDashboardPath = () => {
        switch(user?.role) {
            case 'admin': return '/admin/dashboard'
            case 'teacher': return '/teacher/dashboard'
            case 'student': return '/student/dashboard'
            default: return '/login'
        }
    }

    const getRoleInfo = () => {
        switch(user?.role) {
            case 'admin': 
                return { 
                    label: 'Administrateur', 
                    icon: Shield, 
                    color: 'bg-amber-50 text-amber-700 border-amber-200' 
                }
            case 'teacher': 
                return { 
                    label: 'Enseignant', 
                    icon: GraduationCap, 
                    color: 'bg-violet-50 text-violet-700 border-violet-200' 
                }
            case 'student': 
                return { 
                    label: 'Étudiant', 
                    icon: User, 
                    color: 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                }
            default: 
                return { 
                    label: 'Utilisateur', 
                    icon: User, 
                    color: 'bg-gray-50 text-gray-700 border-gray-200' 
                }
        }
    }

    const getInitials = (name: string | null) => {
        if (!name) return '?'
        return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
    }

    // Menu links based on role
    const getMenuLinks = () => {
        switch(user?.role) {
            case 'student':
                return [
                    { href: '/student/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
                    { href: '/student/assistant', label: 'Assistant IA', icon: Sparkles },
                    { href: '/student/cours', label: 'Mes cours', icon: BookOpen },
                    { href: '/student/calendrier', label: 'Calendrier', icon: Calendar }
                ]
            case 'teacher':
                return [
                    { href: '/teacher/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
                    { href: '/teacher/cours', label: 'Mes cours', icon: BookOpen },
                    { href: '/teacher/etudiants', label: 'Étudiants', icon: Users },
                    { href: '/teacher/calendrier', label: 'Calendrier', icon: Calendar }
                ]
            case 'admin':
                return [
                    { href: '/admin/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
                    { href: '/admin/utilisateurs', label: 'Utilisateurs', icon: Users },
                    { href: '/admin/facultes', label: 'Facultés', icon: Building2 },
                    { href: '/admin/departements', label: 'Départements', icon: BookOpen }
                ]
            default:
                return []
        }
    }

    const menuLinks = getMenuLinks()
    const roleInfo = user ? getRoleInfo() : null
    const RoleIcon = roleInfo?.icon || User

    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between h-16">
                    {/* Logo et navigation principale */}
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-3 group">
                            <img 
                                src="/logo.png" 
                                className="w-12 h-12 object-contain" 
                                alt="Logo" 
                            />
                            <span className="text-gray-900 font-light tracking-wide">
                                UDBL - IA Tutor
                            </span>
                        </Link>

                        {/* Navigation Desktop */}
                        {user && (
                            <div className="hidden lg:flex items-center space-x-1">
                                {menuLinks.map((link) => {
                                    const Icon = link.icon
                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="flex items-center gap-2 px-3 py-2 text-sm  text-gray-800 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                                        >
                                            <Icon size={16} className="text-gray-400" />
                                            <span>{link.label}</span>
                                        </Link>
                                    )
                                })}
                            </div>
                        )}
                    </div>

                    {/* Actions utilisateur */}
                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                {/* Crédits (étudiant uniquement) */}
                                {user.role === 'student' && user.credit !== undefined && (
                                    <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200">
                                        <CreditCard size={14} className="text-gray-500" />
                                        <span className="text-sm font-light text-gray-700">
                                            {user.credit.toFixed(2)} <Coins className="inline size-4"/>
                                        </span>
                                    </div>
                                )}

                                {/* Menu mobile */}
                                <button
                                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                    className="lg:hidden p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                                >
                                    {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                                </button>

                                {/* Profil dropdown */}
                                <div className="hidden lg:block relative">
                                    <button
                                        onClick={() => setIsOpen(!isOpen)}
                                        className="flex items-center gap-3 px-2 py-1.5 hover:bg-gray-50 transition-colors group"
                                    >
                                        <div className="text-right">
                                            <p className="text-sm font-light text-gray-900">
                                                {user.full_name || 'Utilisateur'}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {roleInfo?.label}
                                            </p>
                                        </div>
                                        
                                        <div className="relative">
                                            {user.profile_image ? (
                                                <img
                                                    className="w-10 h-10 rounded-full object-cover border border-gray-200"
                                                    src={user.profile_image}
                                                    alt={user.full_name || ''}
                                                />
                                            ) : (
                                                <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
                                                    <span className="text-sm font-medium text-gray-600">
                                                        {getInitials(user.full_name)}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        
                                        <ChevronDown 
                                            size={16} 
                                            className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
                                        />
                                    </button>

                                    {/* Dropdown menu */}
                                    {isOpen && (
                                        <>
                                            <div 
                                                className="fixed inset-0 z-40" 
                                                onClick={() => setIsOpen(false)} 
                                            />
                                            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 shadow-lg z-50">
                                                {/* En-tête */}
                                                <div className="p-4 border-b border-gray-100">
                                                    <div className="flex items-center gap-3">
                                                        {user.profile_image ? (
                                                            <img
                                                                className="w-12 h-12 rounded-full object-cover border border-gray-200"
                                                                src={user.profile_image}
                                                                alt={user.full_name || ''}
                                                            />
                                                        ) : (
                                                            <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
                                                                <span className="text-base font-medium text-gray-600">
                                                                    {getInitials(user.full_name)}
                                                                </span>
                                                            </div>
                                                        )}
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-sm font-medium text-gray-900 truncate">
                                                                {user.full_name}
                                                            </p>
                                                            <p className="text-xs text-gray-500 truncate flex items-center gap-1">
                                                                <Mail size={10} />
                                                                {user.email}
                                                            </p>
                                                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs border mt-1.5 ${roleInfo?.color}`}>
                                                                <RoleIcon size={10} />
                                                                {roleInfo?.label}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Menu */}
                                                <div className="py-1">
                                                    <Link
                                                        href={getDashboardPath()}
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        <LayoutDashboard size={16} className="text-gray-400" />
                                                        <span>Tableau de bord</span>
                                                    </Link>
                                                    
                                                    <Link
                                                        href="/profile"
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        <Settings size={16} className="text-gray-400" />
                                                        <span>Paramètres du profil</span>
                                                    </Link>
                                                </div>

                                                {/* Séparateur */}
                                                <div className="border-t border-gray-100" />

                                                {/* Déconnexion */}
                                                <div className="py-1">
                                                    <button
                                                        onClick={handleLogout}
                                                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                                    >
                                                        <LogOut size={16} />
                                                        <span>Déconnexion</span>
                                                    </button>
                                                </div>

                                                {/* Pied */}
                                                <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
                                                    <p className="text-xs text-gray-500">
                                                        Membre depuis {new Date(user.created_at).toLocaleDateString('fr-FR', {
                                                            month: 'long',
                                                            year: 'numeric'
                                                        })}
                                                    </p>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/login"
                                    className="px-4 py-2 text-sm font-light text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    Connexion
                                </Link>
                                <Link
                                    href="/register"
                                    className="px-4 py-2 text-sm font-light text-white bg-black hover:bg-gray-800 transition-colors"
                                >
                                    Inscription
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Menu mobile */}
                {isMobileMenuOpen && user && (
                    <div className="lg:hidden py-4 border-t border-gray-100">
                        <div className="space-y-1">
                            {menuLinks.map((link) => {
                                const Icon = link.icon
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <Icon size={18} className="text-gray-400" />
                                        <span>{link.label}</span>
                                    </Link>
                                )
                            })}
                            
                            <div className="pt-2 mt-2 border-t border-gray-100">
                                <Link
                                    href="/profile"
                                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <Settings size={18} className="text-gray-400" />
                                    <span>Paramètres</span>
                                </Link>
                                
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                >
                                    <LogOut size={18} />
                                    <span>Déconnexion</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}