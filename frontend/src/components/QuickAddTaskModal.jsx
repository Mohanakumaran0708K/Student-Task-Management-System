import Button from './Button.jsx'
import Icon from './Icon.jsx'

export default function QuickAddTaskModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/35 p-0 backdrop-blur-[2px] sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="quick-add-title" className="panel-enter w-full max-w-lg rounded-t-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-blue-600">Quick add</p>
            <h2 id="quick-add-title" className="mt-1 text-xl font-bold tracking-tight text-slate-900">Create a task</h2>
          </div>
          <button type="button" aria-label="Close dialog" onClick={onClose} className="grid size-9 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            <Icon name="close" size={19} />
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-sm leading-5 text-blue-800">
          Task creation will be enabled after the live task and student data are connected. Nothing entered here is saved.
        </div>

        <form className="mt-5 space-y-4" onSubmit={(event) => event.preventDefault()}>
          <label className="block text-sm font-medium text-slate-700">
            Task title
            <input disabled type="text" placeholder="Task title" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500 placeholder:text-slate-400" />
          </label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Due date
              <input disabled type="date" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500" />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Student
              <select disabled defaultValue="" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500">
                <option value="">Available when connected</option>
              </select>
            </label>
          </div>
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={onClose}>Close</Button>
            <Button disabled icon="plus">Create task</Button>
          </div>
        </form>
      </section>
    </div>
  )
}
