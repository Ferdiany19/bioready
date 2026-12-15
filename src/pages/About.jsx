import ArticlePage from '../components/ArticlePage.jsx'
import ArticleSection from '../components/ArticleSection.jsx'
import Callout from '../components/Callout.jsx'
import ContentTable from '../components/ContentTable.jsx'

const references = [
  {
    title: 'World Health Organization. Standard precautions for the prevention and control of infections: aide-memoire. Geneva: WHO; 2022.',
    url: 'https://iris.who.int/bitstream/handle/10665/356855/WHO-UHL-IHS-IPC-2022.1-eng.pdf',
  },
  {
    title: 'World Health Organization. Infection prevention and control: foundational training. Geneva: WHO.',
    url: 'https://iris.who.int/bitstream/handle/10665/381225/9789240109964-eng.pdf',
  },
  {
    title: 'Centers for Disease Control and Prevention. Standard Precautions for All Patient Care.',
    url: 'https://www.cdc.gov/infection-control/hcp/basics/standard-precautions.html',
  },
  {
    title: 'Centers for Disease Control and Prevention. Best Practices for Occupational Exposure to Blood.',
    url: 'https://www.cdc.gov/dental-infection-control/hcp/dental-ipc-faqs/occupational-exposure.html',
  },
  {
    title: 'Centers for Disease Control and Prevention. 2025 US Public Health Service Guidelines for the Management of Occupational Exposures to HIV and Recommendations for Post-exposure Prophylaxis in Healthcare Settings.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12616222/',
  },
  {
    title: 'Queensland Health. Management of occupational exposure to blood and body fluids. Version 5.4; October 2025.',
    url: 'https://www.health.qld.gov.au/__data/assets/pdf_file/0032/1398191/occ-exposure-blood-body-fluids.pdf',
  },
  {
    title: 'Centers for Disease Control and Prevention. Bloodborne Infectious Disease Risk Factors: Healthcare Workers.',
    url: 'https://www.cdc.gov/niosh/healthcare/risk-factors/bloodborne-infectious-diseases.html',
  },
  {
    title: 'World Health Organization. Health-care facility recommendations for standard precautions.',
    url: 'https://cdn.who.int/media/docs/default-source/documents/health-topics/standard-precautions-in-health-care.pdf',
  },
]

export default function About({ title }) {
  return (
    <ArticlePage title={title}>
      <ArticleSection id="tentang-bioready-digital" title="Tentang BIOREADY Digital">
        <p>BIOREADY Digital merupakan media edukasi digital yang dikembangkan sebagai bentuk hilirisasi penelitian mengenai kesiapsiagaan pekerja fasilitas pelayanan kesehatan dalam menghadapi pajanan bahaya biologis.</p>
        <p>Materi BIOREADY mencakup pengenalan bahaya biologis, tindakan pencegahan, respons setelah pajanan, serta evaluasi mandiri terhadap pengetahuan dan kesiapsiagaan pekerja.</p>
        <p>Website ini diharapkan dapat membantu meningkatkan akses tenaga kesehatan terhadap informasi keselamatan kerja dan mendukung penerapan budaya keselamatan di fasilitas pelayanan kesehatan.</p>
        <ContentTable
          label="Tentang BIOREADY Digital"
          columns={['Informasi', 'Keterangan']}
          rows={[
            ['Pengembang', 'Tim BIOREADY Digital'],
            ['Bidang', 'Kesehatan dan Keselamatan Kerja (K3), Pencegahan dan Pengendalian Infeksi (PPI).'],
            ['Sumber pengembangan', 'Penelitian mengenai kesiapsiagaan pekerja fasilitas pelayanan kesehatan dalam menghadapi pajanan bahaya biologis.'],
          ]}
        />
      </ArticleSection>
      <ArticleSection id="disclaimer" title="Disclaimer">
        <Callout>
          <p>Informasi pada BIOREADY Digital ditujukan untuk tujuan edukasi. Konten ini tidak menggantikan SOP fasilitas pelayanan kesehatan, pemeriksaan tenaga medis, atau keputusan klinis. Apabila terjadi pajanan biologis, segera lakukan pertolongan pertama, laporkan kejadian, dan cari penilaian medis sesuai prosedur fasilitas.</p>
        </Callout>
      </ArticleSection>
      <ArticleSection id="references" title="Referensi awal">
        <ol start={34} className="space-y-2 pl-7 text-sm">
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
