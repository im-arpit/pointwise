interface ResultBadgeProps {
  label: string
  value: string
  colorClass: string
}

export function ResultBadge({ label, value, colorClass }: ResultBadgeProps) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium text-slate-100 shadow-sm" style={{ borderColor: 'rgba(148,163,184,0.2)' }}>
      <span className={`inline-flex h-2.5 w-2.5 rounded-full ${colorClass}`} aria-hidden="true" />
      <span className="whitespace-nowrap text-slate-200">{label}</span>
      <span className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-300">{value}</span>
    </div>
  )
}
