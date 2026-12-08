// Supabase Edge Function: ai-proxy
//
// Tujuan: satu-satunya tempat yang boleh menyimpan & memakai AI API Key,
// supaya key tidak pernah berada di frontend (lihat master prompt #4, #5).
//
// Deploy: supabase functions deploy ai-proxy
// Set secret: supabase secrets set AI_API_KEY=sk-xxxx
//
// PERHATIAN: kode di bawah ini adalah SKELETON fungsional yang perlu
// disesuaikan dengan provider AI pilihan Anda (OpenAI, Anthropic, dsb).
// Belum diuji end-to-end karena memerlukan API key dan environment Supabase
// yang sebenarnya.

// @ts-expect-error: Deno global tersedia di runtime Supabase Edge Functions
const AI_API_KEY = Deno.env.get('AI_API_KEY')
// @ts-expect-error: Deno global tersedia di runtime Supabase Edge Functions
const AI_PROVIDER_URL = Deno.env.get('AI_PROVIDER_URL') ?? 'https://api.anthropic.com/v1/messages'

interface HookRequestPayload {
  niche: string
  targetAudience: string
  contentLanguage: 'en' | 'id'
  count?: number
}

function validatePayload(body: unknown): { task: string; payload: HookRequestPayload } {
  if (typeof body !== 'object' || body === null) throw new Error('Invalid request body')
  const { task, payload } = body as Record<string, unknown>
  if (task !== 'generate-hooks') throw new Error(`Unsupported task: ${String(task)}`)
  if (typeof payload !== 'object' || payload === null) throw new Error('Invalid payload')
  const p = payload as Record<string, unknown>
  if (typeof p.niche !== 'string' || !p.niche.trim()) throw new Error('niche is required')
  if (typeof p.targetAudience !== 'string') throw new Error('targetAudience is required')
  if (p.contentLanguage !== 'en' && p.contentLanguage !== 'id') throw new Error('invalid contentLanguage')
  return {
    task,
    payload: {
      niche: p.niche,
      targetAudience: p.targetAudience,
      contentLanguage: p.contentLanguage,
      count: typeof p.count === 'number' ? Math.min(p.count, 10) : 4
    }
  }
}

// @ts-expect-error: Deno.serve tersedia di runtime Supabase Edge Functions
Deno.serve(async (req: Request) => {
  try {
    if (!AI_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'AI_API_KEY belum dikonfigurasi di Edge Function Secrets' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const body = await req.json()
    const { payload } = validatePayload(body)

    const prompt = payload.contentLanguage === 'id'
      ? `Buat ${payload.count} hook konten pendek untuk niche "${payload.niche}" dengan target audiens "${payload.targetAudience}". Balas hanya array JSON string.`
      : `Write ${payload.count} short content hooks for the niche "${payload.niche}" targeting "${payload.targetAudience}". Reply with a JSON array of strings only.`

    const aiResponse = await fetch(AI_PROVIDER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': AI_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 500,
        messages: [{ role: 'user', content: prompt }]
      })
    })

    if (!aiResponse.ok) {
      const errText = await aiResponse.text()
      return new Response(JSON.stringify({ error: 'AI provider error', detail: errText }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    const data = await aiResponse.json()
    const rawText = data?.content?.[0]?.text ?? '[]'
    let hooks: string[]
    try {
      hooks = JSON.parse(rawText)
    } catch {
      hooks = [rawText]
    }

    return new Response(JSON.stringify({ hooks }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }
})
