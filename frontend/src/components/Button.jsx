import Icon from './Icon.jsx'

const variants = {
  primary: 'bg-blue-600 text-white shadow-sm shadow-blue-600/15 hover:bg-blue-700 focus-visible:outline-blue-600',
  secondary: 'border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50',
  quiet: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
}

export default function Button({ children, variant = 'primary', icon, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} size={17} />}
      {children}
    </button>
  )
}
