interface SectionTitleProps {
  eyebrow?: string
  title: string
  description?: string
}

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="space-y-2">
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-cyan-400">{eyebrow}</p>
      ) : null}
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      {description ? <p className="text-sm leading-6 text-slate-400">{description}</p> : null}
    </div>
  )
}
