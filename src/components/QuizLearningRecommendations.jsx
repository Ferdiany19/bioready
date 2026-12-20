import { Link } from 'react-router-dom'
import { pages, referencesPath } from '../data/navigation.js'

const materialLinkClass = 'flex min-h-11 items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-center text-sm font-semibold text-blue-800 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy'
const topicLinkClass = 'rounded-sm font-medium text-blue-800 underline underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy'

export default function QuizLearningRecommendations({ result }) {
  const modules = pages.filter(({ path }) => result.results.some(({ module }) => module === path))
  const needsImprovement = modules.filter(({ path }) => result.recommendations.includes(path))
  const fullyCorrect = modules.filter(({ path }) => !result.recommendations.includes(path))

  return (
    <section aria-labelledby="saran-belajar" className="space-y-4">
      <h3 id="saran-belajar" className="text-xl font-semibold text-brand-navy">Saran belajar</h3>
      {needsImprovement.length > 0 && (
        <div className="space-y-3">
          <h4 className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">
            Perlu ditingkatkan
          </h4>
          <ul className="space-y-3">
            {needsImprovement.map(({ path, title }) => {
              const moduleResults = result.results.filter(({ module }) => module === path)
              const incorrect = moduleResults.filter(({ correct }) => !correct)

              return (
                <li key={path} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="flex items-center gap-2 font-semibold text-brand-navy">
                      <svg aria-hidden="true" className="size-5 shrink-0 text-teal-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 6v15M3 4c3.5 0 6.5.5 9 2 2.5-1.5 5.5-2 9-2v15c-3.5 0-6.5.5-9 2-2.5-1.5-5.5-2-9-2z" />
                      </svg>
                      {title}
                    </h5>
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-800">
                      {incorrect.length} dari {moduleResults.length} jawaban salah
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <h6 className="font-semibold text-teal-800">Topik yang disarankan</h6>
                    <ul className="space-y-2">
                      {incorrect.map(({ id, reviewTopic, reviewSection }) => (
                        <li key={id} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <span className="shrink-0 rounded bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-800">Soal {id}</span>
                          <Link to={`${path}#${reviewSection}`} className={topicLinkClass}>
                            {reviewTopic}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link to={path} aria-label={`Pelajari kembali materi ${title}`} className={materialLinkClass}>
                    Pelajari Kembali Materi
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {fullyCorrect.length > 0 && (
        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5">
          <h4 className="flex items-center gap-2 font-semibold text-brand-navy">
            <svg aria-hidden="true" className="size-5 shrink-0 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="m8 12 3 3 5-6" />
            </svg>
            Perkuat Pengetahuan
          </h4>
          <p className="text-sm">Tinjau kembali materi berikut untuk memperkuat pemahaman.</p>
          <ul className="space-y-2 text-sm">
            {fullyCorrect.map(({ path, title }) => (
              <li key={path} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Link to={path} className={topicLinkClass}>{title}</Link>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                  Semua benar
                </span>
              </li>
            ))}
          </ul>
          {needsImprovement.length === 0 && (
            <Link to={referencesPath} className={materialLinkClass}>Referensi awal</Link>
          )}
        </div>
      )}
    </section>
  )
}
