// app/admin/credits/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { 
  Search, 
  Filter, 
  ChevronLeft,
  Plus,
  Minus,
  History,
  TrendingUp,
  TrendingDown,
  CreditCard,
  User,Coins,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  X,
  Loader2,
  Mail,
  GraduationCap,
  UserCog,
  Shield,
  ChevronUp,
  ChevronDown,
  List,
  LayoutGrid
} from 'lucide-react'

// Types
interface User {
  id: string
  full_name: string | null
  email: string
  role: 'admin' | 'teacher' | 'student'
  credit: number
  profile_image: string | null
  promotion: string | null
}

interface CreditTransaction {
  id: string
  user_id: string
  amount: number
  reason: string
  created_at: string
  user?: {
    full_name: string | null
    email: string
  }
}

interface Stats {
  totalUsers: number
  totalCredits: number
  averageCredits: number
  usersWithCredit: number
  usersWithoutCredit: number
  totalTransactions: number
  creditsAddedToday: number
  creditsConsumedToday: number
}

const ROLES = [
  { value: 'student', label: 'Étudiant', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '🎓' },
  { value: 'teacher', label: 'Enseignant', color: 'bg-violet-50 text-violet-700 border-violet-200', icon: '📚' },
  { value: 'admin', label: 'Administrateur', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: '🛡️' }
]

// Composant pour les statistiques
function CreditStats({ stats }: { stats: Stats | null }) {
  if (!stats) return null

  return (
    <div className="space-y-4 mb-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light">{stats.totalCredits.toFixed(2)}  <Coins className="inline size-4"/></div>
            <CreditCard size={20} className="text-gray-400" />
          </div>
          <div className="text-xs text-gray-500 mt-1">Total des crédits</div>
        </div>
        
        <div className="bg-emerald-50 border border-emerald-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-emerald-700">{stats.averageCredits.toFixed(2)}  <Coins className="inline size-4"/></div>
            <TrendingUp size={20} className="text-emerald-400" />
          </div>
          <div className="text-xs text-emerald-600 mt-1">Moyenne par utilisateur</div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-blue-700">{stats.usersWithCredit}</div>
            <CheckCircle2 size={20} className="text-blue-400" />
          </div>
          <div className="text-xs text-blue-600 mt-1">Utilisateurs avec crédit</div>
        </div>
        
        <div className="bg-purple-50 border border-purple-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light text-purple-700">{stats.totalTransactions}</div>
            <History size={20} className="text-purple-400" />
          </div>
          <div className="text-xs text-purple-600 mt-1">Transactions totales</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-green-50/50 border border-green-100 p-3">
          <div className="flex items-center gap-2">
            <ArrowUpRight size={16} className="text-green-600" />
            <span className="text-lg font-light text-green-700">{stats.creditsAddedToday.toFixed(2)}  <Coins className="inline size-4"/></span>
          </div>
          <div className="text-xs text-green-600 mt-1">Ajoutés aujourd'hui</div>
        </div>
        
        <div className="bg-red-50/50 border border-red-100 p-3">
          <div className="flex items-center gap-2">
            <ArrowDownRight size={16} className="text-red-600" />
            <span className="text-lg font-light text-red-700">{stats.creditsConsumedToday.toFixed(2)}  <Coins className="inline size-4"/></span>
          </div>
          <div className="text-xs text-red-600 mt-1">Consommés aujourd'hui</div>
        </div>
        
        <div className="bg-gray-50/50 border border-gray-100 p-3">
          <div className="text-lg font-light text-gray-700">{stats.totalUsers}</div>
          <div className="text-xs text-gray-500">Utilisateurs totaux</div>
        </div>
        
        <div className="bg-amber-50/50 border border-amber-100 p-3">
          <div className="text-lg font-light text-amber-700">{stats.usersWithoutCredit}</div>
          <div className="text-xs text-amber-600">Sans crédit</div>
        </div>
      </div>
    </div>
  )
}

// Modal pour ajouter/retirer des crédits
function CreditModal({ 
  isOpen, 
  onClose, 
  user, 
  onSubmit,
  loading 
}: { 
  isOpen: boolean
  onClose: () => void
  user: User | null
  onSubmit: (amount: number, reason: string, isAddition: boolean) => void
  loading: boolean
}) {
  const [amount, setAmount] = useState<string>('')
  const [reason, setReason] = useState('admin_add')
  const [isAddition, setIsAddition] = useState(true)

  const reasons = [
    { value: 'admin_add', label: 'Ajout manuel' },
    { value: 'purchase', label: 'Achat' },
    { value: 'bonus', label: 'Bonus' },
    { value: 'refund', label: 'Remboursement' },
    { value: 'correction', label: 'Correction' }
  ]

  if (!isOpen || !user) return null

  const handleSubmit = () => {
    const numAmount = parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Veuillez entrer un montant valide')
      return
    }
    onSubmit(numAmount, reason, isAddition)
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-md shadow-xl">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h3 className="text-lg font-light">
            Gérer les crédits de {user.full_name || user.email}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 p-4 bg-gray-50 border border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Solde actuel</span>
              <span className="text-xl font-light">{user.credit?.toFixed(2) || '0.00'}  <Coins className="inline size-4"/></span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              <button
                onClick={() => setIsAddition(true)}
                className={`flex-1 py-2 text-sm border transition-colors ${
                  isAddition 
                    ? 'bg-green-50 border-green-300 text-green-700' 
                    : 'bg-white border-gray-300 hover:border-gray-400'
                }`}
              >
                <Plus size={16} className="inline mr-1" />
                Ajouter
              </button>
              <button
                onClick={() => setIsAddition(false)}
                className={`flex-1 py-2 text-sm border transition-colors ${
                  !isAddition 
                    ? 'bg-red-50 border-red-300 text-red-700' 
                    : 'bg-white border-gray-300 hover:border-gray-400'
                }`}
              >
                <Minus size={16} className="inline mr-1" />
                Retirer
              </button>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Montant ( <Coins className="inline size-4"/>)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Raison</label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 focus:outline-none focus:border-black bg-white"
              >
                {reasons.map(r => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>

            {!isAddition && parseFloat(amount) > (user.credit || 0) && (
              <div className="p-3 bg-amber-50 border border-amber-200">
                <p className="text-xs text-amber-700 flex items-center gap-1">
                  <AlertCircle size={12} />
                  Le solde deviendra négatif ({((user.credit || 0) - parseFloat(amount)).toFixed(2)}  <Coins className="inline size-4"/>)
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50/50 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border border-gray-300 hover:border-black bg-white transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || !amount}
            className={`px-4 py-2 text-sm text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${
              isAddition 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {loading ? 'Traitement...' : (isAddition ? 'Ajouter' : 'Retirer')}
          </button>
        </div>
      </div>
    </div>
  )
}

// Modal de l'historique des transactions
function HistoryModal({ 
  isOpen, 
  onClose, 
  user,
  transactions 
}: { 
  isOpen: boolean
  onClose: () => void
  user: User | null
  transactions: CreditTransaction[]
}) {
  if (!isOpen || !user) return null

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getReasonLabel = (reason: string) => {
    const labels: Record<string, string> = {
      'message': '💬 Message',
      'image': '🎨 Génération d\'image',
      'admin_add': '➕ Ajout admin',
      'purchase': '💰 Achat',
      'bonus': '🎁 Bonus',
      'refund': '↩️ Remboursement',
      'correction': '✏️ Correction'
    }
    return labels[reason] || reason
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col shadow-xl">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-light">Historique des transactions</h3>
            <p className="text-sm text-gray-500">{user.full_name || user.email}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Solde actuel</span>
            <span className="text-xl font-light">{user.credit?.toFixed(2) || '0.00'}  <Coins className="inline size-4"/></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {transactions.length === 0 ? (
            <div className="text-center py-12">
              <History size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-400">Aucune transaction</p>
            </div>
          ) : (
            <div className="space-y-2">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 border border-gray-100 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      tx.amount > 0 ? 'bg-green-50' : 'bg-red-50'
                    }`}>
                      {tx.amount > 0 ? (
                        <ArrowUpRight size={16} className="text-green-600" />
                      ) : (
                        <ArrowDownRight size={16} className="text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {getReasonLabel(tx.reason)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(tx.created_at)}
                      </p>
                    </div>
                  </div>
                  <div className={`text-sm font-medium ${
                    tx.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}  <Coins className="inline size-4"/>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end">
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

// Vue en liste
function UsersListView({ 
  users, 
  onManageCredits,
  onViewHistory,
  sortField,
  sortDirection,
  onSort,
  hoveredUser,
  setHoveredUser
}: { 
  users: User[]
  onManageCredits: (user: User) => void
  onViewHistory: (user: User) => void
  sortField: string
  sortDirection: 'asc' | 'desc'
  onSort: (field: string) => void
  hoveredUser: string | null
  setHoveredUser: (id: string | null) => void
}) {
  const getInitials = (name: string | null) => {
    if (!name) return '?'
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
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

  if (users.length === 0) {
    return (
      <div className="border border-gray-200 py-16 text-center bg-white">
        <User size={48} className="mx-auto text-gray-300 mb-3" />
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
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
                onClick={() => onSort('credit')}
              >
                <div className="flex items-center gap-1">
                  Crédits
                  <SortIcon field="credit" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 w-32">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const isHovered = hoveredUser === user.id
              const initials = getInitials(user.full_name)
              const roleInfo = getRoleInfo(user.role)
              
              return (
                <tr 
                  key={user.id} 
                  className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                  onMouseEnter={() => setHoveredUser(user.id)}
                  onMouseLeave={() => setHoveredUser(null)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {user.profile_image ? (
                        <img
                          className="w-8 h-8 rounded-full object-cover border border-gray-200"
                          src={user.profile_image}
                          alt=""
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
                        {user.role === 'student' && user.promotion && (
                          <p className="text-xs text-gray-500">{user.promotion}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs border ${roleInfo.color}`}>
                      <span>{roleInfo.icon}</span>
                      {roleInfo.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-600 truncate max-w-[200px]">
                      {user.email}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-1 text-sm font-medium border rounded
                      ${user.credit > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                        user.credit === 0 ? 'bg-gray-50 text-gray-600 border-gray-200' : 
                        'bg-red-50 text-red-700 border-red-200'}`}>
                      {user.credit?.toFixed(2) || '0.00'}  <Coins className="inline size-4"/>
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className={`flex items-center gap-1 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                      <button 
                        onClick={() => onManageCredits(user)}
                        className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors"
                        title="Gérer les crédits"
                      >
                        <CreditCard size={16} />
                      </button>
                      <button 
                        onClick={() => onViewHistory(user)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="Voir l'historique"
                      >
                        <History size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Vue en grille
function UsersGridView({ 
  users, 
  onManageCredits,
  onViewHistory,
  hoveredUser,
  setHoveredUser
}: { 
  users: User[]
  onManageCredits: (user: User) => void
  onViewHistory: (user: User) => void
  hoveredUser: string | null
  setHoveredUser: (id: string | null) => void
}) {
  const getInitials = (name: string | null) => {
    if (!name) return '?'
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
  }

  const getRoleInfo = (role: string) => {
    return ROLES.find(r => r.value === role) || ROLES[0]
  }

  if (users.length === 0) {
    return (
      <div className="border border-gray-200 py-16 text-center bg-white">
        <User size={48} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-400">Aucun utilisateur trouvé</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {users.map((user) => {
        const initials = getInitials(user.full_name)
        const roleInfo = getRoleInfo(user.role)
        const isHovered = hoveredUser === user.id
        
        return (
          <div
            key={user.id}
            className="bg-white border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md"
            onMouseEnter={() => setHoveredUser(user.id)}
            onMouseLeave={() => setHoveredUser(null)}
          >
            <div className="p-4">
              <div className="flex items-start gap-3 mb-3">
                {user.profile_image ? (
                  <img
                    className="w-12 h-12 rounded-full object-cover border-2 border-gray-100"
                    src={user.profile_image}
                    alt=""
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-100 border-2 border-gray-100 flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-600">
                      {initials}
                    </span>
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">
                    {user.full_name || 'Sans nom'}
                  </h3>
                  <p className="text-xs text-gray-500 truncate">
                    {user.email}
                  </p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs border ${roleInfo.color}`}>
                    <span>{roleInfo.icon}</span>
                    {roleInfo.label}
                  </span>
                  <span className={`text-lg font-light px-3 py-1 border rounded
                    ${user.credit > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                      user.credit === 0 ? 'bg-gray-50 text-gray-600 border-gray-200' : 
                      'bg-red-50 text-red-700 border-red-200'}`}>
                    {user.credit?.toFixed(2) || '0.00'}  <Coins className="inline size-4"/>
                  </span>
                </div>
              </div>
            </div>
            
            <div className={`border-t border-gray-100 bg-gray-50/30 px-4 py-2 flex items-center justify-end gap-1 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <button 
                onClick={() => onManageCredits(user)}
                className="p-1.5 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                title="Gérer les crédits"
              >
                <CreditCard size={14} />
              </button>
              <button 
                onClick={() => onViewHistory(user)}
                className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="Voir l'historique"
              >
                <History size={14} />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Composant principal
export default function CreditsPage() {
  const [users, setUsers] = useState<User[]>([])
  const [transactions, setTransactions] = useState<CreditTransaction[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  
  // UI State
  const [currentView, setCurrentView] = useState<'liste' | 'grille'>('liste')
  const [sortField, setSortField] = useState('credit')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  const [hoveredUser, setHoveredUser] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState<string>('')
  const [showFilters, setShowFilters] = useState(false)
  
  // Modals
  const [showCreditModal, setShowCreditModal] = useState(false)
  const [showHistoryModal, setShowHistoryModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [userTransactions, setUserTransactions] = useState<CreditTransaction[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    await Promise.all([
      loadUsers(),
      loadStats(),
      loadAllTransactions()
    ])
    setLoading(false)
  }

  const loadUsers = async () => {
    const { data } = await supabase
      .from('users')
      .select('*')
      .order('credit', { ascending: false })
    
    if (data) setUsers(data as User[])
  }

  const loadStats = async () => {
    const aujourdhui = new Date()
    aujourdhui.setHours(0, 0, 0, 0)
    
    const { data: users } = await supabase.from('users').select('credit')
    const { data: transactions } = await supabase
      .from('credit_history')
      .select('amount, created_at')
    
    if (users && transactions) {
      const totalUsers = users.length
      const totalCredits = users.reduce((sum, u) => sum + (u.credit || 0), 0)
      const usersWithCredit = users.filter(u => u.credit > 0).length
      
      const todayTransactions = transactions.filter(t => {
        const txDate = new Date(t.created_at)
        return txDate >= aujourdhui
      })
      
      const creditsAddedToday = todayTransactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0)
      
      const creditsConsumedToday = todayTransactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0)
      
      setStats({
        totalUsers,
        totalCredits,
        averageCredits: totalUsers > 0 ? totalCredits / totalUsers : 0,
        usersWithCredit,
        usersWithoutCredit: totalUsers - usersWithCredit,
        totalTransactions: transactions.length,
        creditsAddedToday,
        creditsConsumedToday
      })
    }
  }

  const loadAllTransactions = async () => {
    const { data } = await supabase
      .from('credit_history')
      .select(`
        *,
        user:users(full_name, email)
      `)
      .order('created_at', { ascending: false })
      .limit(100)
    
    if (data) setTransactions(data as CreditTransaction[])
  }

  const loadUserTransactions = async (userId: string) => {
    const { data } = await supabase
      .from('credit_history')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (data) setUserTransactions(data)
  }

  const handleManageCredits = (user: User) => {
    setSelectedUser(user)
    setShowCreditModal(true)
  }

  const handleViewHistory = async (user: User) => {
    setSelectedUser(user)
    await loadUserTransactions(user.id)
    setShowHistoryModal(true)
  }

  const handleCreditSubmit = async (amount: number, reason: string, isAddition: boolean) => {
    if (!selectedUser) return

    setActionLoading(true)
    try {
      const finalAmount = isAddition ? amount : -amount
      
      // Mettre à jour les crédits
      const { error } = await supabase.rpc(
        isAddition ? 'increment_credit' : 'decrement_credit',
        { 
          p_user_id: selectedUser.id, 
          p_amount: amount 
        }
      )

      if (error) throw error

      // Ajouter à l'historique
      await supabase.from('credit_history').insert({
        user_id: selectedUser.id,
        amount: finalAmount,
        reason: reason
      })

      // Rafraîchir les données
      await loadData()
      setShowCreditModal(false)
      setSelectedUser(null)
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de la mise à jour des crédits')
    } finally {
      setActionLoading(false)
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

  // Filtrage et tri
  const filteredUsers = users.filter(user => {
    const searchLower = searchTerm.toLowerCase()
    const matchesSearch = !searchTerm || 
      (user.full_name || '').toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower)
    const matchesRole = !filterRole || user.role === filterRole
    return matchesSearch && matchesRole
  })

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aValue: any = a[sortField as keyof User]
    let bValue: any = b[sortField as keyof User]
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
    return 0
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 size={32} className="animate-spin text-gray-400" />
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={() => window.history.back()}
            className="p-2 hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-light tracking-wide">Gestion des crédits</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {users.length} utilisateur{users.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <CreditStats stats={stats} />

      {/* Barre d'outils */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 hover:border-black bg-white transition-colors"
          >
            <RefreshCw size={16} />
            Actualiser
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

      {/* Filtres */}
      {showFilters && (
        <div className="mb-6 p-4 border border-gray-200 bg-gray-50">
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
        </div>
      )}

      {/* Contenu principal */}
      {currentView === 'grille' ? (
        <UsersGridView
          users={sortedUsers}
          onManageCredits={handleManageCredits}
          onViewHistory={handleViewHistory}
          hoveredUser={hoveredUser}
          setHoveredUser={setHoveredUser}
        />
      ) : (
        <UsersListView
          users={sortedUsers}
          onManageCredits={handleManageCredits}
          onViewHistory={handleViewHistory}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
          hoveredUser={hoveredUser}
          setHoveredUser={setHoveredUser}
        />
      )}

      {/* Modals */}
      <CreditModal
        isOpen={showCreditModal}
        onClose={() => {
          setShowCreditModal(false)
          setSelectedUser(null)
        }}
        user={selectedUser}
        onSubmit={handleCreditSubmit}
        loading={actionLoading}
      />

      <HistoryModal
        isOpen={showHistoryModal}
        onClose={() => {
          setShowHistoryModal(false)
          setSelectedUser(null)
          setUserTransactions([])
        }}
        user={selectedUser}
        transactions={userTransactions}
      />
    </div>
  )
}