import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Icon from '../components/Icon.jsx'
import StatCard from '../components/StatCard.jsx'
import { getDashboardStats } from '../services/dashboardService.js'

const statistics = [
  { key: 'totalTasks', label: 'Total tasks', icon: 'list', tone: 'blue' },
  { key: 'notStartedTasks', label: 'Not started tasks', icon: 'circle', tone: 'amber' },
  { key: 'inProgressTasks', label: 'In progress tasks', icon: 'progress', tone: 'violet' },
  { key: 'completedTasks', label: 'Completed tasks', icon: 'check', tone: 'green' },
  { key: 'overdueTasks', label: 'Overdue tasks', icon: 'alert', tone: 'rose' },
]

function getDashboardErrorMessage(error) {
  if (error.kind === 'network') {
    return 'Could not reach the API. Check that the backend is running, then retry.'
  }
  if (error.status === 404) {
    return 'The dashboard statistics endpoint was not found.'
  }
  if (error.status >= 500) {
    return 'The server could not load dashboard statistics. Please retry.'
  }
  return error.message || 'Unable to load dashboard statistics.'
}

export default function DashboardPage({ onQuickAdd, onNavigate }) {
  const [stats, setStats] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadStats() {
      setIsLoading(true)
      setError('')

      try {
        const response = await getDashboardStats({ signal: controller.signal })
        if (!response || typeof response !== 'object' || statistics.some(({ key }) => typeof response[key] !== 'number' || !Number.isFinite(response[key]))) {
          throw new Error('The dashboard API returned an invalid statistics response.')
        }
        setStats(response)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setStats(null)
          setError(getDashboardErrorMessage(requestError))
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadStats()
    return () => controller.abort()
  }, [retryCount])

  return (
    <div className="panel-enter space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-blue-600">Your learning, organized</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Welcome to your workspace</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">A clear view of your study tasks and progress.</p>
        </div>
        <Button icon="plus" onClick={onQuickAdd} className="w-full sm:w-auto">Quick add task</Button>
      </section>
      <section aria-label="Task overview" className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-5">
        {statistics.map((stat) => <StatCard key={stat.key} {...stat} value={stats?.[stat.key]} loading={isLoading} />)}
      </section>
      {error && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="text-sm font-semibold text-rose-900">Could not load dashboard statistics</p>
            <p className="mt-1 text-sm text-rose-800">{error}</p>
          </div>
          <Button variant="secondary" onClick={() => setRetryCount((count) => count + 1)} className="self-start border-rose-200 text-rose-800 hover:bg-white sm:self-auto">Retry</Button>
        </div>
      )}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.03)]">
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent tasks</h2>
            <p className="mt-1 text-sm text-slate-500">Recent task details will be available in a later update.</p>
          </div>
          <Button variant="quiet" icon="arrow" onClick={() => onNavigate('tasks')} className="self-start sm:self-auto">View all tasks</Button>
        </div>
        <EmptyState
          icon="book"
          title={stats?.totalTasks === 0 ? 'No tasks yet' : 'Recent tasks are not available yet'}
          description={stats?.totalTasks === 0 ? 'When you add study tasks, they will be ready to organize here.' : 'Task details will appear here when recent task data is added to the dashboard.'}
          action={stats?.totalTasks === 0 ? <button type="button" onClick={onQuickAdd} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"><Icon name="plus" size={17} />Add a task</button> : null}
        />
      </section>
    </div>
  )
}
