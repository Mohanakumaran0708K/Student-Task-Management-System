import EmptyState from '../components/EmptyState.jsx'

export default function SettingsPage() {
  return (
    <div className="panel-enter space-y-7">
      <section>
        <p className="text-sm font-semibold text-blue-600">Workspace preferences</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Settings</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Manage your StudyFlow experience.</p>
      </section>
      <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.03)]"><EmptyState icon="settings" title="Settings are coming later" description="Workspace settings will be available in a future milestone." /></section>
    </div>
  )
}
