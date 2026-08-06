interface ResultPanelProps {
  title: string
  value: string
  description: string
  icon: string
}

export function ResultPanel({ title, value, description, icon }: ResultPanelProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/80 text-xl text-cyan-300">{icon}</div>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
        </div>
      </div>
    </div>
  )
}
