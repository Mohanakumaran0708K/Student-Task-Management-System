import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function StudentsPage() {
  return (
    <div className="panel-enter space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-blue-600">Student directory</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Students</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">Student records will appear here when connected to the live API.</p>
        </div>
        <Button disabled icon="plus" className="w-full sm:w-auto">Add student</Button>
      </section>
      <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.03)]"><EmptyState icon="students" title="No student data yet" description="Connect to the live student API to view student records. No sample records are being shown." /></section>
    </div>
  )
}
