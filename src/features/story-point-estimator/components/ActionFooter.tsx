interface ActionFooterProps {
  onBack?: () => void
  onNext?: () => void
  onSubmit?: () => void
  backLabel?: string
  nextLabel?: string
  submitLabel?: string
  showBack?: boolean
  showNext?: boolean
  showSubmit?: boolean
  disabled?: boolean
}

export function ActionFooter({
  onBack,
  onNext,
  onSubmit,
  backLabel = 'Back',
  nextLabel = 'Next',
  submitLabel = 'Estimate Story',
  showBack = false,
  showNext = false,
  showSubmit = false,
  disabled = false,
}: ActionFooterProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
      {showBack ? (
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
        >
          {backLabel}
        </button>
      ) : (
        <span />
      )}

      <div className="flex flex-wrap items-center gap-3">
        {showNext ? (
          <button
            type="button"
            onClick={onNext}
            className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
          >
            {nextLabel}
          </button>
        ) : null}

        {showSubmit ? (
          <button
            type="button"
            onClick={onSubmit}
            disabled={disabled}
            className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >
            {submitLabel}
          </button>
        ) : null}
      </div>
    </div>
  )
}
