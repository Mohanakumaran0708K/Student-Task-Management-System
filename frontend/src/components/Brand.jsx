import Icon from './Icon.jsx'

export default function Brand() {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20">
        <Icon name="logo" size={23} />
      </span>
      <span className="truncate text-[17px] font-bold tracking-tight text-slate-900">
        Study<span className="text-blue-600">Flow</span>
      </span>
    </div>
  )
}
