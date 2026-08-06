interface ProgressStepperProps {
  activeStep: number
}

const steps = ['Describe', 'Factors', 'Review', 'Result']

export function ProgressStepper({ activeStep }: ProgressStepperProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, index) => {
          const isActive = index + 1 === activeStep
          const isComplete = index + 1 < activeStep
          return (
            <div key={step} className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium ${
                  isActive
                    ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300'
                    : isComplete
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-700 bg-slate-800 text-slate-400'
                }`}
              >
                {index + 1}
              </div>
              <span
                className={`text-sm ${isActive ? 'text-white' : isComplete ? 'text-slate-300' : 'text-slate-500'}`}
              >
                {step}
              </span>
              {index < steps.length - 1 ? <div className="mx-1 h-px w-4 bg-slate-700" /> : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}
