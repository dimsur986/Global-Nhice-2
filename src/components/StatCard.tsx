interface StatCardProps {
  label: string
  value: string | number
  delta?: string
}

export default function StatCard({ label, value, delta }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800">
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
      {delta && <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">{delta}</p>}
    </div>
  )
}
