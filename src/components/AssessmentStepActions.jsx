export default function AssessmentStepActions({ onBack, canContinue, children }) {
  return (
    <div className="flex flex-wrap justify-between gap-2">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-brand-navy hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
        >
          Kembali
        </button>
      )}
      <button
        type="submit"
        disabled={!canContinue}
        className="ml-auto min-h-11 rounded-lg bg-brand-navy px-4 py-2 font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-600"
      >
        {children}
      </button>
    </div>
  )
}
