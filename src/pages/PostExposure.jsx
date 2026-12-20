import { Link } from 'react-router-dom'
import ArticlePage from '../components/ArticlePage.jsx'
import ArticleSection from '../components/ArticleSection.jsx'
import Callout from '../components/Callout.jsx'

export default function PostExposure({ title }) {
  return (
    <ArticlePage title={title} className="post-exposure">
      <div className="space-y-4">
        <Callout title="JIKA TERJADI PAJANAN, JANGAN MENUNDA TINDAKAN." urgent>
          <p>Pajanan terhadap darah, cairan tubuh, atau bahan infeksius harus segera ditangani. Lakukan pertolongan pertama, laporkan kejadian, dan dapatkan penilaian medis sesegera mungkin.</p>
        </Callout>
        <div className="flex flex-wrap gap-2">
          <Link to="#tindakan-pertama" className="inline-flex min-h-11 items-center rounded-lg border border-teal-200 px-3 py-2 font-semibold text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy">
            Tindakan pertama setelah pajanan
          </Link>
          <Link to="#pelaporan-insiden" className="inline-flex min-h-11 items-center rounded-lg border border-teal-200 px-3 py-2 font-semibold text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy">
            Pelaporan insiden pajanan
          </Link>
        </div>
      </div>
      <ArticleSection id="apa-yang-dimaksud-pajanan-kerja" title="Apa yang dimaksud pajanan kerja?" accented>
        <p>Pajanan kerja adalah kontak pekerja dengan bahan atau agen yang berpotensi menimbulkan risiko kesehatan selama menjalankan tugas.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Tertusuk jarum bekas pasien.</li>
          <li>Terluka oleh pisau bedah yang telah digunakan.</li>
          <li>Darah pasien mengenai mata.</li>
          <li>Cairan tubuh mengenai mulut atau hidung.</li>
          <li>Bahan infeksius mengenai kulit yang terluka.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="tindakan-pertama" title="Tindakan pertama setelah pajanan" collapsible>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-slate-800 sm:p-5">
            <h3 className="text-lg font-semibold text-brand-navy">A. Jika tertusuk jarum atau benda tajam</h3>
            <ol className="space-y-2 pl-6">
              <li>Hentikan tindakan dengan aman.</li>
              <li>Cuci area luka menggunakan sabun dan air mengalir.</li>
              <li>Jangan memencet atau menggosok luka secara berlebihan.</li>
              <li>Jangan menggunakan bahan kimia keras seperti pemutih atau disinfektan pekat pada luka.</li>
              <li>Segera laporkan kejadian dan dapatkan pemeriksaan medis.</li>
            </ol>
          </div>
          <div className="space-y-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-slate-800 sm:p-5">
            <h3 className="text-lg font-semibold text-brand-navy">B. Jika darah atau cairan tubuh mengenai mata</h3>
            <ol className="space-y-2 pl-6">
              <li>Segera irigasi mata menggunakan air bersih, saline, atau cairan irigasi steril.</li>
              <li>Jangan menggosok mata.</li>
              <li>Lepaskan lensa kontak jika mudah dilakukan selama proses pembilasan.</li>
              <li>Segera laporkan dan dapatkan pemeriksaan medis.</li>
            </ol>
          </div>
          <div className="space-y-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-slate-800 sm:p-5">
            <h3 className="text-lg font-semibold text-brand-navy">C. Jika mengenai mulut atau hidung</h3>
            <ol className="space-y-2 pl-6">
              <li>Segera bilas menggunakan air.</li>
              <li>Jangan menelan cairan bilasan.</li>
              <li>Laporkan kejadian.</li>
              <li>Segera dapatkan penilaian medis.</li>
            </ol>
          </div>
          <div className="space-y-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-slate-800 sm:p-5">
            <h3 className="text-lg font-semibold text-brand-navy">D. Jika mengenai kulit</h3>
            <ol className="space-y-2 pl-6">
              <li>Cuci area kulit menggunakan sabun dan air.</li>
              <li>Apabila mengenai kulit yang terluka, laporkan sebagai pajanan.</li>
              <li>Segera dapatkan pemeriksaan medis.</li>
            </ol>
          </div>
        </div>
      </ArticleSection>
      <ArticleSection id="pelaporan-insiden" title="Pelaporan insiden pajanan" collapsible>
        <p>Setelah pertolongan pertama, pekerja harus segera melaporkan kejadian kepada atasan atau petugas yang ditunjuk oleh fasilitas pelayanan kesehatan.</p>
        <p>Informasi yang sebaiknya disampaikan:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Identitas pekerja sesuai prosedur pelaporan internal.</li>
          <li>Tanggal dan waktu kejadian.</li>
          <li>Lokasi atau unit kerja.</li>
          <li>Jenis tindakan yang sedang dilakukan.</li>
          <li>Jenis pajanan.</li>
          <li>Bagian tubuh yang terpajan.</li>
          <li>Jenis bahan biologis yang terlibat.</li>
          <li>Informasi sumber pajanan jika tersedia.</li>
        </ul>
        <p>Pelaporan penting untuk memastikan pekerja memperoleh penanganan yang tepat sekaligus membantu fasilitas melakukan evaluasi dan pencegahan kejadian serupa.</p>
      </ArticleSection>
      <ArticleSection id="pemeriksaan-dan-penilaian-risiko-medis" title="Pemeriksaan dan penilaian risiko medis" collapsible>
        <p>Tenaga medis yang berwenang akan melakukan penilaian berdasarkan:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Jenis cairan atau bahan biologis.</li>
          <li>Jalur pajanan.</li>
          <li>Tingkat keparahan luka.</li>
          <li>Kondisi sumber pajanan jika dapat diketahui secara tepat dan etis.</li>
          <li>Riwayat vaksinasi hepatitis B pekerja.</li>
          <li>Status kekebalan pekerja jika diperlukan.</li>
          <li>Kondisi kesehatan dan faktor risiko lainnya.</li>
        </ul>
        <p>Pemeriksaan laboratorium dan tindak lanjut ditentukan berdasarkan hasil penilaian klinis dan pedoman yang berlaku.</p>
      </ArticleSection>
      <ArticleSection id="profilaksis-pascapajanan-postexposure-prophylaxispep" title="Profilaksis pascapajanan (Post-Exposure Prophylaxis/PEP)" collapsible>
        <p>PEP merupakan tindakan medis untuk mengurangi risiko infeksi setelah pajanan tertentu. Pemberiannya bergantung pada jenis agen biologis, tingkat risiko pajanan, dan hasil evaluasi klinis.</p>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-brand-navy">HIV</h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>Penilaian harus dilakukan segera.</li>
            <li>Jika diindikasikan, PEP HIV perlu dimulai sesegera mungkin.</li>
            <li>PEP HIV tidak boleh dimulai lebih dari 72 jam setelah pajanan menurut pedoman yang berlaku.</li>
            <li>Regimen dan lama pengobatan ditentukan oleh tenaga medis.</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-brand-navy">Hepatitis B</h3>
          <p>Penanganan ditentukan berdasarkan status vaksinasi dan kekebalan pekerja serta status sumber pajanan. Vaksin hepatitis B dan/atau imunoglobulin hepatitis B dapat dipertimbangkan sesuai indikasi klinis.</p>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-brand-navy">Hepatitis C</h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>Tidak tersedia PEP rutin untuk mencegah infeksi hepatitis C setelah pajanan.</li>
            <li>Pemeriksaan dan pemantauan lanjutan diperlukan sesuai penilaian medis.</li>
          </ul>
        </div>
        <Callout>
          <p>Jangan memulai, menghentikan, atau menentukan obat PEP sendiri. Segera hubungi layanan medis yang menangani pajanan kerja.</p>
        </Callout>
      </ArticleSection>
      <ArticleSection id="tindak-lanjut-setelah-pajanan" title="Tindak lanjut setelah pajanan" collapsible>
        <ul className="list-disc space-y-2 pl-6">
          <li>Pemeriksaan awal sesuai indikasi.</li>
          <li>Pemberian vaksin atau PEP apabila diperlukan.</li>
          <li>Pemeriksaan laboratorium lanjutan sesuai jadwal.</li>
          <li>Pemantauan kondisi kesehatan.</li>
          <li>Konseling dan dukungan psikologis bila diperlukan.</li>
          <li>Evaluasi penyebab kejadian untuk mencegah pajanan berulang.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="alur-singkat-penanganan-pajanan" title="Alur singkat penanganan pajanan" collapsible>
        <ol className="space-y-2 pl-6">
          <li>Terjadi pajanan biologis.</li>
          <li>Lakukan pertolongan pertama sesuai jenis pajanan.</li>
          <li>Laporkan kejadian kepada atasan atau petugas yang ditunjuk.</li>
          <li>Lakukan penilaian medis segera.</li>
          <li>Evaluasi jenis dan tingkat risiko pajanan.</li>
          <li>Lakukan PEP atau pemeriksaan sesuai indikasi klinis.</li>
          <li>Lakukan tindak lanjut dan evaluasi kejadian.</li>
        </ol>
      </ArticleSection>
    </ArticlePage>
  )
}
