export default function ArticlePage({ title, children, className = '' }) {
  return (
    <article className={`max-w-4xl lg:max-w-none ${className}`}>
      <h1 className="border-l-4 border-brand-teal pl-4 text-3xl font-semibold tracking-tight sm:pl-6 sm:text-5xl">
        {title}
      </h1>
      <div className="mt-8 space-y-8 text-base leading-relaxed text-slate-700 sm:mt-10 sm:space-y-10 [&_ol]:list-decimal [&_p]:max-w-[75ch]">
        {children}
      </div>
    </article>
  )
}
