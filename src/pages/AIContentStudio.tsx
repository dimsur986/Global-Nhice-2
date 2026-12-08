import { useState } from 'react'
import ConfigNotice from '@/components/ConfigNotice'
import { AiBadge, DemoBadge } from '@/components/Badge'
import { generateHooks } from '@/services/aiAdapter'
import { useLanguage } from '@/contexts/LanguageContext'
import type { GeneratedHook, Language } from '@/types'

export default function AIContentStudio() {
  const { language } = useLanguage()
  const [niche, setNiche] = useState('AI Tools')
  const [audience, setAudience] = useState('Tech Enthusiasts')
  // Bahasa KONTEN yang dihasilkan — independen dari bahasa antarmuka (interface language).
  const [contentLanguage, setContentLanguage] = useState<Language>('en')
  const [hooks, setHooks] = useState<GeneratedHook[]>([])
  const [source, setSource] = useState<'ai' | 'demo' | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleGenerate() {
    setLoading(true)
    try {
      const result = await generateHooks({ niche, targetAudience: audience, contentLanguage, count: 4 })
      setHooks(result.data)
      setSource(result.source)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <ConfigNotice />
      <h1 className="text-2xl font-bold">AI Content Studio</h1>
      <p className="text-slate-500">Generate high-quality content with AI</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
          <h3 className="mb-3 font-semibold">Niche</h3>
          <input
            className="mb-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
          />
          <h3 className="mb-3 font-semibold">Target Audience</h3>
          <input
            className="mb-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
          />
          <h3 className="mb-3 font-semibold">Content Language</h3>
          <select
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            value={contentLanguage}
            onChange={(e) => setContentLanguage(e.target.value as Language)}
          >
            <option value="en">English</option>
            <option value="id">Bahasa Indonesia</option>
          </select>
          <button
            className="mt-4 w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Ideas'}
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Generated Hooks</h3>
            {source === 'ai' && <AiBadge />}
            {source === 'demo' && <DemoBadge />}
          </div>
          {hooks.length === 0 && <p className="text-sm text-slate-500">Belum ada hasil. Klik Generate Ideas.</p>}
          <ul className="space-y-2 text-sm">
            {hooks.map((h) => (
              <li key={h.id} className="rounded-lg border border-slate-100 p-2 dark:border-slate-700">{h.text}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
