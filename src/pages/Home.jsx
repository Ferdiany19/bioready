import { Link } from 'react-router-dom'
import { exposurePath } from '../data/navigation.js'

const shortcuts = [
  { path: '/biological-hazards', label: 'Pelajari Bahaya Biologis' },
  { path: '/prevention-guide', label: 'Panduan Pencegahan' },
  { path: exposurePath, label: 'Apa yang Harus Dilakukan Jika Terpajan?' },
  { path: '/checklist', label: 'Mulai Readiness Checklist' },
  { path: '/quiz', label: 'Ikuti Kuis' },
]

const benefits = [
  'Membantu mengenali sumber bahaya biologis di tempat kerja.',
  'Meningkatkan pemahaman tentang pencegahan pajanan.',
  'Memberikan panduan awal ketika terjadi insiden pajanan.',
  'Mendorong budaya keselamatan dan pelaporan insiden.',
  'Mengingatkan pentingnya kesiapan individu dan dukungan fasilitas pelayanan kesehatan.',
]

export default function Home({ title }) {
  return (
    <div className="space-y-12 sm:space-y-16">
      <section
        aria-labelledby="home-title"
        className="grid gap-8 rounded-3xl border border-teal-100 bg-linear-to-br from-teal-50 to-white p-5 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.6fr)] lg:items-center lg:gap-12 lg:p-12"
      >
        <div>
          <h1 id="home-title" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <div className="mt-5 max-w-[70ch] space-y-4 text-base leading-relaxed text-slate-700">
            <p>Tenaga kesehatan memiliki risiko terpajan berbagai bahaya biologis selama menjalankan tugas di fasilitas pelayanan kesehatan. Pajanan dapat terjadi melalui kontak dengan pasien, darah dan cairan tubuh, percikan ke mata atau mulut, tusukan benda tajam, maupun paparan mikroorganisme melalui udara.</p>
            <p>Kesiapsiagaan terhadap bahaya biologis merupakan bagian penting dari perlindungan kesehatan dan keselamatan tenaga kerja. Melalui BIOREADY Digital, pengguna dapat mempelajari jenis bahaya biologis, memahami cara pencegahan, mengetahui tindakan awal setelah pajanan, serta mengevaluasi kesiapan dirinya secara mandiri.</p>
            <p>Mari tingkatkan kesiapsiagaan untuk menciptakan lingkungan pelayanan kesehatan yang lebih aman.</p>
          </div>
        </div>
        <nav aria-label="Pintasan modul" className="rounded-2xl border border-teal-100 bg-white p-3 sm:p-4">
          <ul className="space-y-2">
            {shortcuts.map(({ path, label }) => (
              <li key={path}>
                <Link
                  to={path}
                  className="flex min-h-11 items-center justify-between gap-3 rounded-xl bg-teal-50 px-4 py-3 text-sm font-semibold text-brand-navy hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
                >
                  {label}
                  <span aria-hidden="true" className="shrink-0 text-lg leading-none">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
      <section aria-labelledby="home-benefits">
        <h2 id="home-benefits" className="text-2xl font-semibold tracking-tight sm:text-3xl">Mengapa BIOREADY penting?</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex gap-3 rounded-xl border border-slate-200 p-4 text-sm leading-relaxed text-slate-700 sm:p-5">
              <span aria-hidden="true" className="mt-0.5 shrink-0 font-bold text-teal-800">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
