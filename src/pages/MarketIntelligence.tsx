import { useState } from 'react'
import ConfigNotice from '@/components/ConfigNotice'
import { DemoBadge } from '@/components/Badge'
import { demoMarketInsights } from '@/utils/demoData'

export default function MarketIntelligence() {
  const [country, setCountry] = useState('United States')

  const filtered = demoMarketInsights.filter((m) => m.country === country)

  return (
    <div>
      <ConfigNotice />
      <h1 className="text-2xl font-bold">Global Market Intelligence</h1>
      <p className="text-slate-500">Explore global market trends and opportunities</p>

      <div className="mt-4 flex gap-2">
        <select
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          {demoMarketInsights.map((m) => (
            <option key={m.id} value={m.country}>{m.country}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((m) => (
          <div key={m.id} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold">{m.category}</h3>
              <DemoBadge />
            </div>
            <p className="text-3xl font-bold text-brand-600">{m.opportunityScore}<span className="text-base text-slate-400">/100</span></p>
            <p className="text-xs text-slate-500">Opportunity Score</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-slate-500">Belum ada data demo untuk negara ini.</p>
        )}
      </div>
    </div>
  )
}
