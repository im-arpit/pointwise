interface ProgressBarLineProps {
  label: string
  value: number
  max: number
}

export function ProgressBarLine({ label, value, max }: ProgressBarLineProps) {
  const percentage = Math.min(100, Math.round((value / max) * 100))

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-900">
        <div className="h-full rounded-full bg-cyan-500" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}
