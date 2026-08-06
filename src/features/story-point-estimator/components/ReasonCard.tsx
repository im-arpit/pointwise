interface ReasonCardProps {
  title: string
  description: string
}

export function ReasonCard({ title, description }: ReasonCardProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
      <div className="flex items-start gap-3">
        <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">✓</div>
        <div>
          <p className="text-base font-semibold text-white">{title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
        </div>
      </div>
    </div>
  )
}
