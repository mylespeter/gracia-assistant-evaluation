// // components/CreditDisplay.tsx
// 'use client'

// import { useEffect, useState } from 'react'
// import { creditService } from '@/services/creditService'
// import { Coins } from 'lucide-react'

// export function CreditDisplay({ userId }: { userId: string }) {
//   const [credits, setCredits] = useState<number>(0)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     loadCredits()
    
//     // Rafraîchir toutes les 30 secondes
//     const interval = setInterval(loadCredits, 30000)
//     return () => clearInterval(interval)
//   }, [userId])

//   const loadCredits = async () => {
//     const balance = await creditService.getBalance(userId)
//     setCredits(balance)
//     setLoading(false)
//   }

//   if (loading) return null

//   return (
//     <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-full">
//       <Coins className="w-4 h-4 text-amber-600" />
//       <span className="text-sm font-medium text-amber-900">
//         {credits} crédits
//       </span>
//     </div>
//   )
// }
// components/CreditDisplay.tsx
'use client'

import { Coins } from 'lucide-react'

interface CreditDisplayProps {
  credits: number
}

export function CreditDisplay({ credits }: CreditDisplayProps) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-full">
      <Coins className="w-4 h-4 text-amber-600" />
      <span className="text-sm font-medium text-amber-900">
        {credits} crédits
      </span>
    </div>
  )
}