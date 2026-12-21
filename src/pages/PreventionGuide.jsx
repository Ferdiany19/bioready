import { Link } from 'react-router-dom'
import ArticlePage from '../components/ArticlePage.jsx'
import ArticleSection from '../components/ArticleSection.jsx'
import Callout from '../components/Callout.jsx'
import ContentTable from '../components/ContentTable.jsx'
import { referencesPath } from '../data/navigation.js'
import { preventionComponents } from '../data/preventionComponents.js'

const handHygieneMoments = [
  {
    image: '01-sebelum-menyentuh-pasien.jpg',
    alt: 'Petugas menghampiri pasien di tempat tidur, dengan tangan masih berjarak dari pasien.',
    label: 'Sebelum menyentuh pasien.',
  },
  {
    image: '02-sebelum-tindakan-aseptik.jpg',
    alt: 'Petugas berdiri di depan baki berisi balutan yang masih dalam kemasan steril.',
    label: 'Sebelum melakukan tindakan aseptik.',
  },
  {
    image: '03-setelah-risiko-pajanan.jpg',
    alt: 'Petugas melihat kedua tangannya dengan simbol tetesan di sampingnya.',
    label: 'Setelah berisiko terpajan cairan tubuh.',
  },
  {
    image: '04-setelah-menyentuh-pasien.jpg',
    alt: 'Petugas menarik tangannya dari lengan pasien.',
    label: 'Setelah menyentuh pasien.',
  },
  {
    image: '05-setelah-menyentuh-lingkungan-pasien.jpg',
    alt: 'Petugas menarik tangannya dari pagar tempat tidur, terpisah dari pasien.',
    label: 'Setelah menyentuh lingkungan sekitar pasien.',
  },
]

export default function PreventionGuide({ title }) {
  return (
    <ArticlePage title={title}>
      <ArticleSection id="kewaspadaan-standar-standard-precautions" title="Kewaspadaan standar (Standard Precautions)">
        <p>Kewaspadaan standar merupakan tindakan pencegahan infeksi dasar yang harus diterapkan kepada seluruh pasien, tanpa bergantung pada apakah pasien telah diketahui memiliki penyakit infeksi atau belum.</p>
        <p>Penerapannya didasarkan pada penilaian risiko terhadap kemungkinan kontak dengan darah, cairan tubuh, sekret, ekskret, kulit tidak utuh, dan bahan yang berpotensi infeksius.</p>
        <h3 id="komponen-utama-pencegahan" className="text-lg font-semibold text-brand-navy">Komponen Utama Pencegahan</h3>
        <ol aria-labelledby="komponen-utama-pencegahan" role="list" className="grid max-w-5xl list-none! gap-3 min-[360px]:grid-cols-2 lg:grid-cols-4">
          {preventionComponents.map(({ title, description, section, image, alt, imagePosition }, index) => (
            <li key={image} className="min-w-0">
              <Link
                to={`#${section}`}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50 hover:border-teal-600 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy motion-safe:transition-[border-color,box-shadow]"
              >
                <span className="flex min-h-12 items-center gap-1.5 bg-brand-navy px-2.5 py-1.5 text-sm leading-snug font-semibold text-white">
                  <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-teal-100 text-sm font-bold text-brand-navy">
                    {index + 1}
                  </span>
                  {title}
                </span>
                <img
                  src={`${import.meta.env.BASE_URL}illustrations/prevention/${image}`}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className={`aspect-video w-full object-cover ${imagePosition ?? 'object-center'}`}
                />
                <span className="flex-1 p-2.5 text-sm leading-snug text-slate-700">{description}</span>
              </Link>
            </li>
          ))}
        </ol>
        {/* <details className="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-600">
          <summary className="cursor-pointer rounded-sm font-medium text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy">
            Sumber dan lisensi gambar
          </summary>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {preventionComponents.map(({ image, title, credit, source, license }) => (
              <li key={image}>
                {title}: <a href={source} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline underline-offset-2">{credit}</a> (
                {license.url ? (
                  <a href={license.url} target="_blank" rel="noopener noreferrer" className="text-teal-800 underline underline-offset-2">{license.label}</a>
                ) : license.label})
              </li>
            ))}
          </ul>
          <p className="mt-2">Ukuran foto disesuaikan dan sebagian tampilan dipotong mengikuti ukuran kartu.</p>
        </details> */}
      </ArticleSection>
      <ArticleSection id="kebersihan-tangan-hand-hygiene" title="Kebersihan tangan (Hand Hygiene)">
        <p>Kebersihan tangan merupakan salah satu tindakan paling penting untuk mencegah penularan mikroorganisme di fasilitas pelayanan kesehatan.</p>
        <h3 id="lima-momen-kebersihan-tangan" className="text-lg font-semibold text-brand-navy">
          Lima momen kebersihan tangan
        </h3>
        <ol
          aria-labelledby="lima-momen-kebersihan-tangan"
          role="list"
          className="grid list-none! gap-3 md:grid-cols-2 lg:grid-cols-5"
        >
          {handHygieneMoments.map(({ image, alt, label }) => (
            <li key={image} className="rounded-xl border border-teal-100 bg-teal-50/50 p-3">
              <figure className="flex items-center gap-3 sm:gap-4 lg:flex-col lg:items-stretch">
                <img
                  src={`${import.meta.env.BASE_URL}illustrations/hand-hygiene/${image}`}
                  alt={alt}
                  width={384}
                  height={384}
                  loading="lazy"
                  className="size-24 shrink-0 rounded-lg object-cover sm:size-28 lg:aspect-square lg:h-auto lg:w-full"
                />
                <figcaption className="text-sm font-semibold leading-snug text-brand-navy sm:text-base">
                  {label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
        <ContentTable
          label="Kebersihan tangan (Hand Hygiene)"
          columns={['Metode', 'Durasi acuan', 'Keterangan']}
          rows={[
            ['Cuci tangan dengan sabun dan air', '40–60 detik', 'Digunakan ketika tangan terlihat kotor atau sesuai indikasi.'],
            ['Handrub berbasis alkohol', '20–30 detik', 'Digunakan ketika tangan tidak tampak kotor dan sesuai indikasi.'],
          ]}
        />
        <ul className="list-disc space-y-2 pl-6">
          <li>Pastikan seluruh permukaan tangan dibersihkan, termasuk telapak, punggung tangan, sela jari, ibu jari, ujung jari, dan pergelangan tangan sesuai prosedur.</li>
          <li>Sarung tangan tidak menggantikan kebersihan tangan.</li>
          <li>Lakukan kebersihan tangan setelah melepas sarung tangan.</li>
          <li>Jangan menggunakan sarung tangan yang sama untuk berpindah dari satu pasien ke pasien lain.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="penggunaan-alat-pelindung-diri-apd" title="Penggunaan alat pelindung diri (APD)">
        <ContentTable
          label="Penggunaan alat pelindung diri (APD)"
          columns={['Jenis APD', 'Fungsi']}
          rows={[
            ['Sarung tangan', 'Mengurangi kontak tangan dengan darah, cairan tubuh, dan bahan infeksius.'],
            ['Masker medis', 'Mengurangi paparan percikan dan droplet sesuai indikasi.'],
            ['Respirator', 'Memberikan perlindungan pernapasan terhadap partikel udara (airbone transmission) sesuai jenis dan standar respirator.'],
            ['Pelindung mata/goggles', 'Melindungi mata dari percikan.'],
            ['Face shield', 'Melindungi wajah dari percikan; digunakan sesuai penilaian risiko.'],
            ['Gaun pelindung/apron', 'Melindungi kulit dan pakaian dari kontaminasi.'],
          ]}
        />
        <p>Prinsip penggunaan APD:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Lakukan penilaian risiko sebelum tindakan.</li>
          <li>Pilih APD sesuai potensi pajanan dan jalur penularan.</li>
          <li>Pastikan APD dalam kondisi baik dan sesuai ukuran.</li>
          <li>Gunakan dan lepaskan APD sesuai prosedur fasilitas.</li>
          <li>Lakukan kebersihan tangan setelah melepas APD.</li>
        </ul>
        <p>Penggunaan APD tidak menggantikan pengendalian bahaya melalui rekayasa teknis, prosedur kerja yang aman, dan pengendalian administratif.</p>
      </ArticleSection>
      <ArticleSection id="keselamatan-jarum-dan-benda-tajam-sharps-safety" title="Keselamatan jarum dan benda tajam (Sharps Safety)">
        <p>Jarum suntik, pisau bedah, lancet, dan benda tajam lainnya dapat menyebabkan luka tusuk atau luka sayat yang berpotensi menjadi jalur masuk agen infeksius.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Hindari penggunaan jarum jika prosedur dapat dilakukan dengan alternatif yang lebih aman.</li>
          <li>Jangan mengarahkan ujung jarum ke tubuh sendiri atau orang lain.</li>
          <li>Jangan menekuk, mematahkan, atau memanipulasi jarum bekas.</li>
          <li>Hindari menutup kembali jarum bekas dengan dua tangan (recapping).</li>
          <li>Jika prosedur khusus mengharuskan penutupan jarum, ikuti teknik satu tangan atau alat bantu yang disetujui.</li>
          <li>Segera buang jarum ke wadah benda tajam (safety box).</li>
          <li>Jangan mengisi wadah melebihi batas yang ditentukan dan jangan memasukkan tangan ke dalam wadah.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="praktik-injeksi-yang-aman-safe-injection-practices" title="Praktik injeksi yang aman (Safe Injection Practices)">
        <ul className="list-disc space-y-2 pl-6">
          <li>Gunakan jarum dan spuit steril sekali pakai untuk satu pasien.</li>
          <li>Jangan menggunakan kembali jarum atau spuit yang telah digunakan.</li>
          <li>Lakukan kebersihan tangan sebelum menyiapkan dan memberikan injeksi.</li>
          <li>Gunakan teknik aseptik.</li>
          <li>Bersihkan area tindakan sesuai prosedur.</li>
          <li>Jangan menyentuh bagian alat yang harus tetap steril.</li>
          <li>Buang jarum dan spuit setelah digunakan ke wadah yang sesuai.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="pengelolaan-limbah-medis" title="Pengelolaan limbah medis">
        <p>Limbah fasilitas pelayanan kesehatan harus dipilah sesuai jenis dan karakteristiknya. Contoh limbah yang memerlukan penanganan khusus meliputi limbah infeksius, benda tajam, limbah patologis, serta limbah farmasi atau kimia tertentu sesuai klasifikasi yang berlaku.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Pisahkan limbah sejak dari sumbernya.</li>
          <li>Gunakan wadah yang sesuai dan diberi label.</li>
          <li>Jangan mencampurkan benda tajam dengan limbah biasa.</li>
          <li>Jangan memadatkan limbah menggunakan tangan.</li>
          <li>Gunakan APD sesuai risiko saat menangani limbah.</li>
          <li>Ikuti SOP dan ketentuan pengelolaan limbah fasilitas.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="pembersihan-dan-disinfeksi-lingkungan" title="Pembersihan dan disinfeksi lingkungan">
        <ul className="list-disc space-y-2 pl-6">
          <li>Bersihkan permukaan secara teratur sesuai jadwal.</li>
          <li>Segera tangani tumpahan darah atau cairan tubuh sesuai SOP.</li>
          <li>Gunakan disinfektan yang sesuai dengan jenis permukaan dan mikroorganisme sasaran.</li>
          <li>Patuhi konsentrasi serta waktu kontak produk disinfektan.</li>
          <li>Lakukan dekontaminasi dan pemrosesan ulang alat medis sesuai klasifikasi dan petunjuk yang berlaku.</li>
          <li>Jangan mencampur bahan kimia disinfektan secara sembarangan.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="etika-batuk-dan-kebersihan-pernapasan" title="Etika batuk dan kebersihan pernapasan">
        <ul className="list-disc space-y-2 pl-6">
          <li>Tutup mulut dan hidung ketika batuk atau bersin menggunakan tisu atau siku bagian dalam.</li>
          <li>Buang tisu ke tempat sampah yang sesuai.</li>
          <li>Lakukan kebersihan tangan setelah batuk atau bersin.</li>
          <li>Gunakan masker sesuai indikasi.</li>
          <li>Jaga ventilasi ruangan.</li>
          <li>Terapkan kewaspadaan tambahan sesuai dugaan atau konfirmasi jalur penularan penyakit.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="pelatihan-dan-kesiapan-fasilitas" title="Pelatihan dan kesiapan fasilitas">
        <ul className="list-disc space-y-2 pl-6">
          <li>Ketersediaan APD yang sesuai.</li>
          <li>Sarana kebersihan tangan.</li>
          <li>Wadah benda tajam yang memadai.</li>
          <li>SOP pencegahan dan pengendalian infeksi.</li>
          <li>Pelatihan K3 dan PPI.</li>
          <li>Mekanisme pelaporan insiden.</li>
          <li>Akses pemeriksaan dan tindak lanjut setelah pajanan.</li>
        </ul>
        <Callout>
          <p>keselamatan tenaga kesehatan merupakan tanggung jawab bersama antara pekerja dan fasilitas pelayanan kesehatan.</p>
        </Callout>
      </ArticleSection>
      {/* <Link to={referencesPath} className="inline-flex min-h-11 items-center rounded-sm font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy">
        Referensi awal
      </Link> */}
    </ArticlePage>
  )
}
