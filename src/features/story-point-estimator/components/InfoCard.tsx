interface InfoCardProps {
  title: string
  description: string
  tone?: 'default' | 'accent'
}

export function InfoCard({ title, description, tone = 'default' }: InfoCardProps) {
  return (
    <div
      className={`rounded-2xl border p-4 ${
        tone === 'accent'
          ? 'border-cyan-500/30 bg-cyan-500/10'
          : 'border-slate-800 bg-slate-900/70'
      }`}
    >
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
    </div>
  )
}
