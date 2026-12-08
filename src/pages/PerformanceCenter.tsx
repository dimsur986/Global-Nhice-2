import ConfigNotice from '@/components/ConfigNotice'
import StatCard from '@/components/StatCard'
import { DemoBadge } from '@/components/Badge'

export default function PerformanceCenter() {
  return (
    <div>
      <ConfigNotice />
      <h1 className="text-2xl font-bold">Performance & Learning Center</h1>
      <p className="text-slate-500">Track performance and get actionable insights</p>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Views" value="100K" delta="+24%" />
        <StatCard label="Engagement" value="8.4%" delta="+3%" />
        <StatCard label="Conversions" value="1.2K" delta="+12%" />
        <StatCard label="Content Pieces" value="42" />
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
        <div className="mb-2 flex items-center gap-2">
          <h3 className="font-semibold">Top Performing Content</h3>
          <DemoBadge />
        </div>
        <p className="text-sm text-slate-500">
          Hubungkan Supabase untuk menampilkan data performa aktual dari akun Anda.
        </p>
      </div>
    </div>
  )
}
