import './App.css'

function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a className="flex items-center gap-3 font-semibold tracking-tight" href="/">
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-lg font-bold text-white">S</span>
            <span>Study<span className="text-indigo-600">Flow</span></span>
          </a>
          <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">Student Task Management</span>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">A calmer way to stay on track</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Make room for your next big idea.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">Keep assignments, study sessions, and deadlines organized in one place. Your workspace is ready when you are.</p>
        </div>

        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm sm:mt-16">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-600" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-7" stroke="currentColor" strokeWidth="1.7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 6h12M8 12h12M8 18h8M4 6h.01M4 12h.01M4 18h.01" />
            </svg>
          </div>
          <h2 className="mt-5 text-lg font-semibold text-slate-900">Your task space is ready</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">Task management features will appear here as they are added. No sample tasks or placeholder records are stored.</p>
        </div>
      </section>
    </main>
  )
}

export default App
