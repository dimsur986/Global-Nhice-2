import { supabase } from './supabaseClient'
import { env } from '@/config/env'

export async function logUsage(userId: string, feature: string, tokensUsed = 0) {
  if (!env.isConfigured || !supabase) return
  await supabase.from('usage_logs').insert({
    user_id: userId,
    feature,
    tokens_used: tokensUsed
  })
}
