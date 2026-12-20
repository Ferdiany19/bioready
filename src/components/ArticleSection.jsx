export default function ArticleSection({ id, title, children, collapsible = false, accented = false }) {
  if (collapsible) {
    return (
      <details className="article-section-disclosure group rounded-xl border border-slate-200 bg-white">
        <summary
          id={id}
          className="block cursor-pointer list-none scroll-mt-20 rounded-xl p-4 hover:bg-teal-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal sm:p-5 xl:scroll-mt-24 [&::-webkit-details-marker]:hidden"
        >
          <h2 className="flex items-center justify-between gap-3 text-xl leading-snug font-semibold text-brand-navy sm:text-2xl">
            <span className="border-l-4 border-brand-teal pl-3">{title}</span>
            <svg
              aria-hidden="true"
              className="size-6 shrink-0 text-teal-700 group-open:rotate-180 motion-safe:transition-transform"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </h2>
        </summary>
        <div className="article-section-content grid grid-rows-[1fr]">
          <div className="min-h-0 overflow-hidden">
            <div className="space-y-4 border-t border-slate-200 p-4 sm:p-5">
              {children}
            </div>
          </div>
        </div>
      </details>
    )
  }

  return (
    <section
      aria-labelledby={id}
      className="space-y-4 border-t border-slate-200 pt-6 sm:pt-8"
    >
      <h2
        id={id}
        tabIndex={-1}
        className={`scroll-mt-20 text-xl leading-snug font-semibold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal sm:text-2xl xl:scroll-mt-24 ${accented ? 'border-l-4 border-brand-teal pl-3' : ''}`}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}
