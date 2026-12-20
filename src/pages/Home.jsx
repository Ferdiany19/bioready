import { Link } from 'react-router-dom'
import { exposurePath } from '../data/navigation.js'

const shortcuts = [
  {
    path: '/biological-hazards',
    label: 'Biological Hazards',
    description: 'Kenali jenis, sumber, dan jalur pajanan bahaya biologis.',
    icon: <path d="M12 6v15M3 4c3.5 0 6.5.5 9 2 2.5-1.5 5.5-2 9-2v15c-3.5 0-6.5.5-9 2-2.5-1.5-5.5-2-9-2z" />,
  },
  {
    path: '/prevention-guide',
    label: 'Prevention Guide',
    description: 'Pelajari cara mencegah pajanan di tempat kerja.',
    icon: (
      <>
        <path d="M12 3 4 6v6c0 4.5 3.4 7.4 8 9 4.6-1.6 8-4.5 8-9V6z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    path: '/checklist',
    label: 'Readiness Checklist',
    description: 'Evaluasi kesiapan diri secara mandiri.',
    icon: (
      <>
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M16 4h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3m0 10 3 3 5-6" />
      </>
    ),
  },
  {
    path: '/quiz',
    label: 'Knowledge Quiz',
    description: 'Uji pemahaman materi melalui kuis dan pembahasan.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.1 9a3 3 0 1 1 5.1 2.1c-1.4 1.3-2.2 1.9-2.2 3m0 3h.01" />
      </>
    ),
  },
  {
    path: exposurePath,
    label: 'Post-Exposure Response',
    description: 'Ketahui tindakan awal dan alur pelaporan setelah mengalami pajanan.',
    wide: true,
    icon: (
      <>
        <path d="M12 3 4 6v6c0 4.5 3.4 7.4 8 9 4.6-1.6 8-4.5 8-9V6z" />
        <path d="M12 8v5m0 4h.01" />
      </>
    ),
  },
]

const benefits = [
  'Mengenali risiko bahaya biologis dan memahami pencegahan pajanan.',
  'Mengetahui tindakan awal serta pentingnya pelaporan insiden.',
  'Mendorong kesiapan individu, dukungan fasilitas, dan budaya keselamatan kerja.',
]

export default function Home({ title }) {
  return (
    <div className="mx-auto max-w-6xl space-y-10 sm:space-y-14">
      <section
        aria-labelledby="home-title"
        className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12"
      >
        <div>
          <h1 id="home-title" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl xl:text-5xl">
            {title}
          </h1>
          <div className="mt-4 max-w-[65ch] space-y-3 text-base leading-relaxed text-slate-700">
            <p>Tenaga kesehatan berisiko mengalami pajanan biologis melalui kontak dengan pasien, darah dan cairan tubuh, percikan, benda tajam, maupun udara.</p>
            <p>BIOREADY Digital membantu Anda memahami bahaya biologis, mencegah pajanan, mengetahui tindakan setelah pajanan, dan mengevaluasi kesiapan secara mandiri untuk lingkungan kerja yang lebih aman.</p>
          </div>
        </div>
        <nav aria-label="Pintasan modul">
          <ul className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4">
            {shortcuts.map(({ path, label, description, icon, wide }) => (
              <li key={path} className={wide ? 'min-[360px]:col-span-2' : undefined}>
                <Link
                  to={path}
                  className="flex h-full min-h-11 flex-col items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 hover:border-teal-500 hover:bg-teal-50/50 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy motion-safe:transition-[background-color,border-color,box-shadow] sm:p-5"
                >
                  <svg
                    aria-hidden="true"
                    className="size-6 shrink-0 text-teal-700"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icon}
                  </svg>
                  <span className="text-sm font-semibold text-brand-navy sm:text-base">{label}</span>
                  <span className="text-xs leading-relaxed text-slate-600 sm:text-sm">{description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
      <section aria-labelledby="home-benefits" className="border-t border-slate-200 pt-7 sm:pt-9">
        <h2 id="home-benefits" className="text-xl font-semibold tracking-tight sm:text-2xl">Mengapa BIOREADY penting?</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
              <span aria-hidden="true" className="mt-0.5 shrink-0 font-bold text-teal-800">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
