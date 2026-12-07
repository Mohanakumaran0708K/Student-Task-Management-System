import { useState } from 'react'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import Navigation from './Navigation.jsx'

const pageTitles = {
  dashboard: 'Dashboard',
  tasks: 'My Tasks',
  students: 'Students',
  settings: 'Settings',
}

function getTodayLabel() {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())
}

export default function AppShell({ activePage, onNavigate, children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] flex-col border-r border-slate-200 bg-white px-5 py-6 lg:flex">
        <Brand />
        <div className="mt-11 px-3 text-[11px] font-bold uppercase tracking-[0.13em] text-slate-400">Workspace</div>
        <div className="mt-3"><Navigation activePage={activePage} onNavigate={onNavigate} /></div>

        <div className="mt-auto rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
          <span className="grid size-9 place-items-center rounded-xl bg-white text-blue-600 shadow-sm">
            <Icon name="spark" size={19} />
          </span>
          <p className="mt-3 text-sm font-semibold text-slate-800">Small steps add up</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">Keep your learning goals close and your next step clear.</p>
        </div>
        <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-400">Student workspace</div>
      </aside>

      <div className="min-h-screen lg:pl-[264px]">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
          <div className="flex min-h-[76px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
                className="grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
              >
                <Icon name={isMobileMenuOpen ? 'close' : 'menu'} size={20} />
              </button>
              <div className="min-w-0">
                <p className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">{pageTitles[activePage]}</p>
                <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">Your student workspace</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5 rounded-xl px-2 py-2 text-sm text-slate-500 sm:gap-3 sm:px-3">
              <Icon name="calendar" size={18} className="text-slate-400" />
              <span className="hidden sm:inline">{getTodayLabel()}</span>
              <span className="sm:hidden">{new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date())}</span>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
              <div className="mb-4"><Brand /></div>
              <Navigation activePage={activePage} onNavigate={onNavigate} onItemSelected={() => setIsMobileMenuOpen(false)} />
            </div>
          )}
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  )
}
