import { useEffect, useMemo, useState } from 'react'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Icon from '../components/Icon.jsx'
import TaskCard from '../components/TaskCard.jsx'
import { getTasks } from '../services/taskService.js'

const statusOptions = [
  { value: '', label: 'All statuses' },
  { value: 'NotStarted', label: 'Not started' },
  { value: 'InProgress', label: 'In progress' },
  { value: 'Completed', label: 'Completed' },
]

const priorityOptions = [
  { value: '', label: 'All priorities' },
  { value: 'Low', label: 'Low priority' },
  { value: 'Medium', label: 'Medium priority' },
  { value: 'High', label: 'High priority' },
]

const sortOptions = [
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'createdAt', label: 'Recently created' },
]

function getTaskErrorMessage(error) {
  if (error.kind === 'network') {
    return 'Could not reach the API. Check that the backend is running, then retry.'
  }
  if (error.status === 404) {
    return 'The task list endpoint was not found.'
  }
  if (error.status >= 500) {
    return 'The server could not load tasks. Please retry.'
  }
  return error.message || 'Unable to load tasks.'
}

function sortTasks(tasks, sortBy) {
  const priorityRank = { Low: 1, Medium: 2, High: 3 }
  return [...tasks].sort((first, second) => {
    if (sortBy === 'priority') {
      return (priorityRank[second.priority] ?? 0) - (priorityRank[first.priority] ?? 0)
        || first.taskId - second.taskId
    }

    if (sortBy === 'createdAt') {
      return new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()
        || first.taskId - second.taskId
    }

    return String(first.dueDate).localeCompare(String(second.dueDate))
      || first.taskId - second.taskId
  })
}

export default function TasksPage({ onQuickAdd }) {
  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [sortBy, setSortBy] = useState('dueDate')
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDebouncedSearch(searchInput.trim()), 350)
    return () => window.clearTimeout(timeoutId)
  }, [searchInput])

  useEffect(() => {
    const controller = new AbortController()

    async function loadTasks() {
      setIsLoading(true)
      setError('')

      try {
        const response = await getTasks({
          search: debouncedSearch,
          status,
          priority,
          signal: controller.signal,
        })

        if (!Array.isArray(response)) {
          throw new Error('The task API returned an invalid task list.')
        }

        setTasks(response)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setTasks([])
          setError(getTaskErrorMessage(requestError))
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadTasks()
    return () => controller.abort()
  }, [debouncedSearch, status, priority, retryCount])

  const sortedTasks = useMemo(() => sortTasks(tasks, sortBy), [tasks, sortBy])
  const hasActiveQuery = Boolean(debouncedSearch || status || priority)

  return (
    <div className="panel-enter space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-blue-600">Stay on top of your studies</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">My Tasks</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">Search, filter, and organize your study tasks.</p>
        </div>
        <Button icon="plus" onClick={onQuickAdd} className="w-full sm:w-auto">Add task</Button>
      </section>

      <section aria-label="Search and filter tasks" className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgb(15_23_42/0.03)] sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_190px_190px_190px]">
          <label className="relative block sm:col-span-2 xl:col-span-1">
            <span className="sr-only">Search tasks by title</span>
            <Icon name="search" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search tasks by title"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100"
            />
          </label>
          <label>
            <span className="sr-only">Filter by status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100">
              {statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <label>
            <span className="sr-only">Filter by priority</span>
            <select value={priority} onChange={(event) => setPriority(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100">
              {priorityOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort tasks</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100">
              {sortOptions.map((option) => <option key={option.value} value={option.value}>Sort: {option.label}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-3 flex min-h-5 items-center justify-between gap-3">
          <p className="text-xs text-slate-400">Search waits briefly before sending a request. Filters are applied by the API.</p>
          {(searchInput || status || priority) && (
            <button type="button" onClick={() => { setSearchInput(''); setStatus(''); setPriority('') }} className="shrink-0 text-xs font-semibold text-blue-600 hover:text-blue-700">Clear filters</button>
          )}
        </div>
      </section>

      {error && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="text-sm font-semibold text-rose-900">Could not load tasks</p>
            <p className="mt-1 text-sm text-rose-800">{error}</p>
          </div>
          <Button variant="secondary" onClick={() => setRetryCount((count) => count + 1)} className="self-start border-rose-200 text-rose-800 hover:bg-white sm:self-auto">Retry</Button>
        </div>
      )}

      <section aria-label="Task results" aria-live="polite" className="space-y-3">
        {!error && isLoading && (
          <div className="flex min-h-48 items-center justify-center rounded-2xl border border-slate-200/80 bg-white">
            <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
              <span className="size-5 animate-spin rounded-full border-2 border-blue-100 border-t-blue-600" aria-hidden="true" />
              Loading tasks...
            </div>
          </div>
        )}
        {!error && !isLoading && sortedTasks.length === 0 && (
          <div className="rounded-2xl border border-slate-200/80 bg-white">
            <EmptyState
              icon={hasActiveQuery ? 'search' : 'tasks'}
              title={hasActiveQuery ? 'No matching tasks' : 'No tasks yet'}
              description={hasActiveQuery ? 'Try adjusting or clearing your search and filters.' : 'When tasks are added to the connected student workspace, they will appear here.'}
              action={hasActiveQuery ? <button type="button" onClick={() => { setSearchInput(''); setStatus(''); setPriority('') }} className="text-sm font-semibold text-blue-600 hover:text-blue-700">Clear search and filters</button> : null}
            />
          </div>
        )}
        {!error && !isLoading && sortedTasks.map((task) => <TaskCard key={task.taskId} task={task} />)}
        {!error && !isLoading && sortedTasks.length > 0 && (
          <p className="px-1 pt-1 text-xs text-slate-400" aria-live="polite">{sortedTasks.length} {sortedTasks.length === 1 ? 'task' : 'tasks'}</p>
        )}
      </section>
    </div>
  )
}
