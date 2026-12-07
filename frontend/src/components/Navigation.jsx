import Icon from './Icon.jsx'

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'tasks', label: 'My Tasks', icon: 'tasks' },
  { id: 'students', label: 'Students', icon: 'students' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
]

export default function Navigation({ activePage, onNavigate, onItemSelected }) {
  return (
    <nav aria-label="Main navigation" className="space-y-1.5">
      {navigationItems.map((item) => {
        const isActive = activePage === item.id

        return (
          <button
            key={item.id}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => {
              onNavigate(item.id)
              onItemSelected?.()
            }}
            className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-semibold transition-colors ${
              isActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Icon name={item.icon} size={19} className={isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'} />
            <span>{item.label}</span>
            {isActive && <span className="ml-auto size-1.5 rounded-full bg-blue-600" aria-hidden="true" />}
          </button>
        )
      })}
    </nav>
  )
}
