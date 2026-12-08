import { useLanguage } from '@/contexts/LanguageContext'
import { env } from '@/config/env'
import ConfigNotice from '@/components/ConfigNotice'
import StatCard from '@/components/StatCard'
import { DemoBadge } from '@/components/Badge'
import { demoMarketInsights, demoNicheAnalyses } from '@/utils/demoData'

export default function Dashboard() {
  const { t } = useLanguage()

  return (
    <div>
      <ConfigNotice />
      <h1 className="text-2xl font-bold">{t('dashboard.title')}</h1>
      <p className="text-slate-500">{t('dashboard.subtitle')}</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Market Opportunities" value={demoMarketInsights.length} />
        <StatCard label="Niche Ideas" value={demoNicheAnalyses.length} />
        <StatCard label="App Status" value={env.isConfigured ? 'Connected' : 'Not configured'} />
        <StatCard label="Environment" value={env.appEnv} />
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
        <div className="mb-2 flex items-center gap-2">
          <h2 className="font-semibold">Market Overview</h2>
          <DemoBadge />
        </div>
        <ul className="space-y-2 text-sm">
          {demoMarketInsights.map((m) => (
            <li key={m.id} className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-700">
              <span>{m.country} — {m.category}</span>
              <span className="font-medium">{m.opportunityScore}/100</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
