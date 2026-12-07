import Icon from './Icon.jsx'

export default function EmptyState({ icon = 'tasks', title, description, action }) {
  return (
    <div className="flex min-h-[250px] flex-col items-center justify-center px-5 py-10 text-center">
      <span className="grid size-14 place-items-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600">
        <Icon name={icon} size={25} />
      </span>
      <h3 className="mt-4 text-base font-semibold text-slate-800">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-6 text-slate-500">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
