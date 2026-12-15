export default function ArticleSection({ id, title, children }) {
  return (
    <section
      aria-labelledby={id}
      className="space-y-4 border-t border-slate-200 pt-6 sm:pt-8"
    >
      <h2
        id={id}
        tabIndex={-1}
        className="scroll-mt-20 text-xl leading-snug font-semibold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal sm:text-2xl xl:scroll-mt-24"
      >
        {title}
      </h2>
      {children}
    </section>
  )
}
