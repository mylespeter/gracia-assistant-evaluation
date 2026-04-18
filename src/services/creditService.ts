// services/creditService.ts

import { supabase } from '@/lib/supabase'

const CREDIT_COSTS = {
  message: 10,
  image: 20,
  quiz: 2
}

export const creditService = {
  // Vérifier si l'utilisateur a assez de crédits
  async checkCredits(userId: string, type: 'message' | 'image' | 'quiz'): Promise<boolean> {
    const { data: user } = await supabase
      .from('users')
      .select('credit')
      .eq('id', userId)
      .single()
    
    const required = CREDIT_COSTS[type]
    return (user?.credit || 0) >= required
  },

  // Consommer des crédits
  async consumeCredits(userId: string, type: 'message' | 'image' | 'quiz'): Promise<boolean> {
    const cost = CREDIT_COSTS[type]
    
    // Vérifier d'abord
    const hasEnough = await this.checkCredits(userId, type)
    if (!hasEnough) return false
    
    // Décrémenter les crédits
    const { error: updateError } = await supabase.rpc('decrement_credit', {
      p_user_id: userId,
      p_amount: cost
    })
    
    if (updateError) return false
    
    // Ajouter à l'historique
    await supabase.from('credit_history').insert({
      user_id: userId,
      amount: -cost,
      reason: type
    })
    
    return true
  },

  // Ajouter des crédits (pour admin)
  async addCredits(userId: string, amount: number, reason: string): Promise<void> {
    await supabase.rpc('increment_credit', {
      p_user_id: userId,
      p_amount: amount
    })
    
    await supabase.from('credit_history').insert({
      user_id: userId,
      amount: amount,
      reason: reason
    })
  },

  // Obtenir le solde
  async getBalance(userId: string): Promise<number> {
    const { data } = await supabase
      .from('users')
      .select('credit')
      .eq('id', userId)
      .single()
    
    return data?.credit || 0
  }
}