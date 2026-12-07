import Icon from './Icon.jsx'

const tones = {
  blue: 'bg-blue-50 text-blue-600',
  amber: 'bg-amber-50 text-amber-600',
  violet: 'bg-violet-50 text-violet-600',
  green: 'bg-emerald-50 text-emerald-600',
  rose: 'bg-rose-50 text-rose-600',
}

export default function StatCard({ label, icon, tone = 'blue', value, loading = false }) {
  const hasValue = typeof value === 'number' && Number.isFinite(value)

  return (
    <article className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgb(15_23_42/0.03)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
          <Icon name={icon} size={19} />
        </span>
      </div>
      <p className="mt-5 text-3xl font-bold tracking-tight text-slate-800" aria-label={loading ? `${label}: loading` : `${label}: ${hasValue ? value : 'unavailable'}`}>
        {loading ? <span className="inline-block h-9 w-12 animate-pulse rounded-md bg-slate-100" aria-hidden="true" /> : hasValue ? value.toLocaleString() : <span aria-hidden="true">&mdash;</span>}
      </p>
      <p className="mt-1 text-xs text-slate-400">{loading ? 'Loading statistics' : hasValue ? 'Tasks' : 'Unavailable'}</p>
    </article>
  )
}
