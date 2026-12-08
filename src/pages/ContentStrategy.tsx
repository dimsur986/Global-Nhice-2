import ConfigNotice from '@/components/ConfigNotice'
import type { ContentCalendarItem } from '@/types'
import { DemoBadge } from '@/components/Badge'

const demoCalendar: ContentCalendarItem[] = [
  { id: 'cc1', date: '2026-12-16', title: '5 AI Tools You Need in 2026', platform: 'YouTube' },
  { id: 'cc2', date: '2026-12-18', title: 'Best AI Productivity Apps', platform: 'TikTok' },
  { id: 'cc3', date: '2026-12-20', title: 'AI for Small Business', platform: 'TikTok' }
]

export default function ContentStrategy() {
  return (
    <div>
      <ConfigNotice />
      <h1 className="text-2xl font-bold">Content Strategy Planner</h1>
      <p className="text-slate-500">Plan your content strategy based on data insights</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
          <h3 className="mb-3 font-semibold">Your Strategy</h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Target Market</dt><dd>United States</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Niche</dt><dd>AI Tools</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Platforms</dt><dd>YouTube, TikTok</dd></div>
          </dl>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Content Calendar</h3>
            <DemoBadge />
          </div>
          <ul className="space-y-2 text-sm">
            {demoCalendar.map((item) => (
              <li key={item.id} className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-700">
                <span>{item.title}</span>
                <span className="text-slate-400">{item.date} · {item.platform}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
