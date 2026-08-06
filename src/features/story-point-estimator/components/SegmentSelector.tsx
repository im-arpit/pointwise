interface SegmentSelectorProps {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}

export function SegmentSelector({ label, options, value, onChange }: SegmentSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-slate-300">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = value === option
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`rounded-full border px-3 py-2 text-sm transition ${
                isActive
                  ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600 hover:text-white'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}
