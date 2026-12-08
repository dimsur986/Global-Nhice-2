// Adapter AI sisi-FRONTEND.
//
// PENTING (lihat master prompt #4 - keamanan):
// - API Key provider AI (OpenAI/Anthropic/dst) TIDAK PERNAH disimpan atau
//   dipanggil langsung dari frontend.
// - Frontend hanya memanggil Supabase Edge Function `ai-proxy`, yang di sisi
//   server menyimpan API key sebagai Edge Function Secret dan meneruskan
//   permintaan ke provider AI.
// - Jika Edge Function belum di-deploy / belum dikonfigurasi, adapter ini
//   mengembalikan hasil DEMO yang diberi label jelas (bukan data terverifikasi),
//   sesuai ketentuan "data hasil AI harus dibedakan dari data terverifikasi"
//   dan "demo data harus diberi label DEMO".

import { supabase } from './supabaseClient'
import { env } from '@/config/env'
import type { GeneratedHook, Language } from '@/types'

export interface HookGenerationRequest {
  niche: string
  targetAudience: string
  contentLanguage: Language
  count?: number
}

export interface AiAdapterResult<T> {
  data: T
  source: 'ai' | 'demo'
  reason?: string
}

const DEMO_HOOKS_ID = [
  'Rahasia {niche} yang Jarang Dibahas',
  '5 Kesalahan {niche} yang Bikin Kamu Rugi Waktu',
  'Cara Mulai {niche} Tanpa Modal Besar',
  'Kenapa {niche} Jadi Tren di 2026?'
]

const DEMO_HOOKS_EN = [
  'The {niche} Secret No One Talks About',
  '5 {niche} Mistakes Costing You Time',
  'How to Start {niche} With Zero Budget',
  'Why {niche} Is Trending in 2026'
]

function buildDemoHooks(req: HookGenerationRequest): GeneratedHook[] {
  const templates = req.contentLanguage === 'id' ? DEMO_HOOKS_ID : DEMO_HOOKS_EN
  return templates.slice(0, req.count ?? templates.length).map((tpl, i) => ({
    id: `demo-hook-${i}`,
    text: tpl.replace('{niche}', req.niche || (req.contentLanguage === 'id' ? 'niche ini' : 'this niche')),
    niche: req.niche,
    language: req.contentLanguage,
    source: 'demo'
  }))
}

export async function generateHooks(
  req: HookGenerationRequest
): Promise<AiAdapterResult<GeneratedHook[]>> {
  if (!env.isConfigured || !supabase) {
    return { data: buildDemoHooks(req), source: 'demo', reason: 'Supabase belum dikonfigurasi' }
  }

  try {
    const { data, error } = await supabase.functions.invoke('ai-proxy', {
      body: { task: 'generate-hooks', payload: req }
    })
    if (error) throw error
    if (!data?.hooks) throw new Error('Respons AI tidak valid')

    return {
      data: data.hooks.map((text: string, i: number) => ({
        id: `ai-hook-${i}`,
        text,
        niche: req.niche,
        language: req.contentLanguage,
        source: 'ai' as const
      })),
      source: 'ai'
    }
  } catch (err) {
    // Gagal memanggil AI Edge Function -> fallback ke DEMO, jangan silent-crash.
    return {
      data: buildDemoHooks(req),
      source: 'demo',
      reason: err instanceof Error ? err.message : 'AI Edge Function tidak tersedia'
    }
  }
}
