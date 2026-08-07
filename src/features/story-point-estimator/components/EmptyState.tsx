interface EmptyStateProps {
  onStart: () => void
}

export function EmptyState({ onStart }: EmptyStateProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-10 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Ready to estimate</p>
      <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Start a new story estimate</h2>
      <p className="mt-3 max-w-2xl mx-auto text-sm leading-6 text-slate-400">
        Capture your story details, choose the technical factors, and get a fast, confidence-driven estimate with a clean result summary.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-8 inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
      >
        Start estimating
      </button>
    </section>
  )
}
