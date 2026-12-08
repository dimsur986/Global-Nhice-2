import { useState } from 'react'
import ConfigNotice from '@/components/ConfigNotice'
import { DemoBadge } from '@/components/Badge'
import type { NicheAnalysis } from '@/types'

// Skor dihitung dengan formula rule-based sederhana (BUKAN AI) sebagai baseline
// yang transparan. Ganti dengan panggilan Edge Function jika ingin versi
// yang diperkaya model AI (tetap wajib diberi label 'ai' pada generatedBy).
function scoreNiche(keyword: string): NicheAnalysis {
  const hash = Array.from(keyword).reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  const demand = 40 + (hash % 50)
  const competition = 30 + ((hash * 7) % 60)
  const monetization = 35 + ((hash * 13) % 55)
  const opportunity = Math.round((demand + (100 - competition) + monetization) / 3)

  return {
    id: `n-${Date.now()}`,
    keyword,
    demandScore: demand,
    competitionScore: competition,
    monetizationScore: monetization,
    opportunityScore: opportunity,
    generatedBy: 'rule-based',
    isDemo: true
  }
}

export default function NicheAnalyzer() {
  const [keyword, setKeyword] = useState('')
  const [result, setResult] = useState<NicheAnalysis | null>(null)

  return (
    <div>
      <ConfigNotice />
      <h1 className="text-2xl font-bold">Niche Opportunity Analyzer</h1>
      <p className="text-slate-500">Find and evaluate profitable niches</p>

      <div className="mt-4 flex gap-2">
        <input
          className="w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
          placeholder="e.g. digital marketing"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          disabled={!keyword.trim()}
          onClick={() => setResult(scoreNiche(keyword.trim()))}
        >
          Analyze
        </button>
      </div>

      {result && (
        <div className="mt-6 max-w-md rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold">{result.keyword}</h3>
            <DemoBadge />
          </div>
          <p className="text-4xl font-bold text-brand-600">{result.opportunityScore}</p>
          <p className="text-xs text-slate-500">Opportunity Score (rule-based baseline)</p>
          <div className="mt-3 space-y-1 text-sm">
            <p>Demand: {result.demandScore}</p>
            <p>Competition: {result.competitionScore}</p>
            <p>Monetization: {result.monetizationScore}</p>
          </div>
        </div>
      )}
    </div>
  )
}
