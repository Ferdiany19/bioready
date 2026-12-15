export default function AssessmentStepper({ id, step, completed, answered, total }) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap justify-between gap-x-4 text-sm font-medium text-slate-700">
        <span id={id}>Langkah {step + 1} dari {completed.length}</span>
        <span aria-live="polite">{answered} dari {total} terjawab</span>
      </div>
      <div aria-hidden="true" className="flex gap-1.5 sm:gap-2">
        {completed.map((done, index) => (
          <span
            key={index}
            className={`h-2 flex-1 rounded-full motion-safe:transition-colors motion-safe:duration-200 ${index === step
              ? 'bg-brand-navy'
              : done ? 'bg-teal-600' : 'bg-slate-200'}`}
          />
        ))}
      </div>
    </div>
  )
}
