export default function AnswerGroup({ name, prompt, labelledBy, options, value, onAnswer, compact = false }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4 sm:p-5">
      <fieldset aria-labelledby={labelledBy} className="min-w-0">
        {prompt && <legend className="font-semibold text-brand-navy">{prompt}</legend>}
        <div className={`mt-3 grid gap-2 ${compact ? 'grid-cols-3' : ''}`}>
          {options.map(([option, label]) => (
            <label
              key={option}
              className={`flex min-h-11 cursor-pointer items-center rounded-lg border border-slate-200 py-2 text-sm text-brand-navy motion-safe:transition-colors motion-safe:duration-200 hover:bg-slate-50 has-checked:border-teal-700 has-checked:bg-teal-50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-navy ${compact ? 'gap-1.5 px-1.5 sm:gap-3 sm:px-3' : 'gap-3 px-3'}`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={value === option}
                onChange={() => onAnswer(option)}
                className="size-4 shrink-0 accent-teal-700"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
