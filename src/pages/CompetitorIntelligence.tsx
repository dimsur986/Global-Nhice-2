import ConfigNotice from '@/components/ConfigNotice'
import { DemoBadge } from '@/components/Badge'
import { demoCompetitors } from '@/utils/demoData'

export default function CompetitorIntelligence() {
  return (
    <div>
      <ConfigNotice />
      <h1 className="text-2xl font-bold">Competitor Intelligence</h1>
      <p className="text-slate-500">Analyze competitors and find content gaps</p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {demoCompetitors.map((c) => (
          <div key={c.id} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold">{c.name}</h3>
              <DemoBadge />
            </div>
            <p className="text-xs uppercase text-slate-400">{c.platform}</p>
            <p className="mt-2 text-lg font-bold">{c.followers.toLocaleString()} followers</p>
            <p className="text-sm text-slate-500">Engagement: {c.engagementRate}%</p>
            <p className="text-sm text-slate-500">Top topic: {c.topTopic}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
