export default function Callout({ title, urgent = false, children }) {
  const colors = urgent
    ? 'border-amber-300 bg-amber-50'
    : 'border-teal-300 bg-teal-50'

  return (
    <aside className={`space-y-2 rounded-xl border border-l-4 p-4 text-brand-navy sm:p-5 ${colors}`}>
      {title && <h2 className="text-lg font-bold">{title}</h2>}
      {children}
    </aside>
  )
}
