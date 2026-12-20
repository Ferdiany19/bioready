import ArticlePage from '../components/ArticlePage.jsx'
import ArticleSection from '../components/ArticleSection.jsx'
import Callout from '../components/Callout.jsx'
import ContentTable from '../components/ContentTable.jsx'
import { references } from '../data/references.js'

export default function About({ title }) {
  return (
    <ArticlePage title={title}>
      <ArticleSection id="tentang-bioready-digital" title="Tentang BIOREADY Digital">
        <p>BIOREADY Digital merupakan media edukasi digital yang dikembangkan sebagai bentuk hilirisasi penelitian mengenai kesiapan pekerja fasilitas pelayanan kesehatan dalam menghadapi pajanan bahaya biologis.</p>
        <p>Materi BIOREADY mencakup pengenalan bahaya biologis, tindakan pencegahan, respons setelah pajanan, serta evaluasi mandiri terhadap pengetahuan dan kesiapan pekerja.</p>
        <p>Website ini diharapkan dapat membantu meningkatkan akses tenaga kesehatan terhadap informasi keselamatan kerja dan mendukung penerapan budaya keselamatan di fasilitas pelayanan kesehatan.</p>
        <ContentTable
          label="Tentang BIOREADY Digital"
          columns={['Informasi', 'Keterangan']}
          rows={[
            ['Pengembang', 'Tim BIOREADY Digital'],
            ['Bidang', 'Kesehatan dan Keselamatan Kerja (K3), Pencegahan dan Pengendalian Infeksi (PPI).'],
            ['Sumber pengembangan', 'Penelitian mengenai kesiapan pekerja fasilitas pelayanan kesehatan dalam menghadapi pajanan bahaya biologis.'],
          ]}
        />
      </ArticleSection>
      <ArticleSection id="disclaimer" title="Disclaimer">
        <Callout>
          <p>Informasi pada BIOREADY Digital ditujukan untuk tujuan edukasi. Konten ini tidak menggantikan SOP fasilitas pelayanan kesehatan, pemeriksaan tenaga medis, atau keputusan klinis. Apabila terjadi pajanan biologis, segera lakukan pertolongan pertama, laporkan kejadian, dan cari penilaian medis sesuai prosedur fasilitas.</p>
        </Callout>
      </ArticleSection>
      <ArticleSection id="references" title="Referensi awal">
        <ol className="space-y-2 pl-7 text-sm">
          {references.map(({ title, url }) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 font-medium text-teal-800 underline underline-offset-4 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
              >
                <span>{title}</span>
                <span aria-hidden="true" className="ml-auto shrink-0 no-underline">↗</span>
                <span className="sr-only"> (dibuka di tab baru)</span>
              </a>
            </li>
          ))}
        </ol>
      </ArticleSection>
    </ArticlePage>
  )
}
