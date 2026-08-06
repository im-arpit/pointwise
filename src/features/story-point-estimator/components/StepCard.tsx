import type { ReactNode } from 'react'

interface StepCardProps {
  title: string
  description?: string
  children: ReactNode
}

export function StepCard({ title, description, children }: StepCardProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] sm:p-8">
      <div className="mb-6 space-y-2">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        {description ? <p className="text-sm leading-6 text-slate-400">{description}</p> : null}
      </div>
      {children}
    </section>
  )
}
