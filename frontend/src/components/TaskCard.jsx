import Icon from './Icon.jsx'

const statusStyles = {
  NotStarted: 'border-slate-200 bg-slate-50 text-slate-600',
  InProgress: 'border-blue-100 bg-blue-50 text-blue-700',
  Completed: 'border-emerald-100 bg-emerald-50 text-emerald-700',
}

const statusLabels = {
  NotStarted: 'Not started',
  InProgress: 'In progress',
  Completed: 'Completed',
}

const priorityStyles = {
  Low: 'border-slate-200 bg-white text-slate-600',
  Medium: 'border-amber-100 bg-amber-50 text-amber-700',
  High: 'border-rose-100 bg-rose-50 text-rose-700',
}

function formatDueDate(value) {
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value || 'Date unavailable'
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

export default function TaskCard({ task }) {
  const statusClass = statusStyles[task.status] ?? 'border-slate-200 bg-slate-50 text-slate-600'
  const priorityClass = priorityStyles[task.priority] ?? 'border-slate-200 bg-white text-slate-600'

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgb(15_23_42/0.03)] transition-shadow hover:shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="min-w-0 break-words text-base font-semibold text-slate-900">{task.title}</h2>
            <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${statusClass}`}>
              {statusLabels[task.status] ?? task.status ?? 'Status unavailable'}
            </span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{task.description || 'No description provided.'}</p>
        </div>
        <span className={`inline-flex w-fit shrink-0 items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${priorityClass}`}>
          {task.priority ?? 'Priority unavailable'} priority
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:gap-6">
        <span className="inline-flex items-center gap-2"><Icon name="calendar" size={16} className="text-slate-400" /><span className="font-medium text-slate-700">Due {formatDueDate(task.dueDate)}</span></span>
        <span className="inline-flex min-w-0 items-center gap-2"><Icon name="students" size={16} className="shrink-0 text-slate-400" /><span className="truncate">{task.studentName || `Student #${task.studentId}`}</span></span>
      </div>
    </article>
  )
}
