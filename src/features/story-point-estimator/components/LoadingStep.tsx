interface LoadingStepProps {
  message: string
}

export function LoadingStep({ message }: LoadingStepProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-10 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Estimating</p>
      <div className="mt-8 flex flex-col items-center gap-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-slate-800 bg-slate-950/80">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500/60 border-t-transparent" />
        </div>
        <p className="max-w-xl text-base leading-7 text-slate-300">{message}</p>
      </div>
    </section>
  )
}
