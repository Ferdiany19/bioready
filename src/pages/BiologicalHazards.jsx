import ArticlePage from '../components/ArticlePage.jsx'
import ArticleSection from '../components/ArticleSection.jsx'
import ContentTable from '../components/ContentTable.jsx'

export default function BiologicalHazards({ title }) {
  return (
    <ArticlePage title={title}>
      <ArticleSection id="pengertian-bahaya-biologis" title="Pengertian bahaya biologis">
        <p>Bahaya biologis (biological hazards) adalah agen biologis atau bahan yang berasal dari organisme hidup yang dapat menimbulkan gangguan kesehatan pada manusia. Dalam fasilitas pelayanan kesehatan, bahaya biologis terutama berkaitan dengan mikroorganisme patogen dan bahan infeksius yang berpotensi menyebabkan penyakit.</p>
        <p>Contohnya meliputi virus, bakteri, jamur, dan parasit yang dapat ditemukan pada pasien, darah, cairan tubuh, jaringan, spesimen laboratorium, serta lingkungan yang terkontaminasi.</p>
      </ArticleSection>
      <ArticleSection id="jenis-bahaya-biologis" title="Jenis bahaya biologis">
        <ContentTable
          label="Jenis bahaya biologis"
          columns={['Jenis agen', 'Contoh', 'Potensi gangguan kesehatan']}
          rows={[
            ['Virus', 'Hepatitis B, hepatitis C, HIV, influenza, Varicella zoster virus (varicella), virus campak', 'Infeksi virus dengan manifestasi yang berbeda-beda.'],
            ['Bakteri', 'Mycobacterium tuberculosis, Staphylococcus aureus, Streoticiccus spp., Neisseria meningitidis', 'Tuberkulosis dan infeksi bakteri.'],
            ['Jamur', 'Candida spp., Aspergillus spp.', 'Infeksi jamur, terutama pada individu rentan.'],
            ['Parasit', 'Plasmodium spp., Toxoplasma gondii', 'Malaria dan penyakit parasitik lainnya.'],
          ]}
        />
        <p>Tidak semua mikroorganisme memiliki tingkat risiko yang sama. Risiko bergantung pada jenis agen, konsentrasi, jalur masuk, durasi pajanan, serta kondisi individu yang terpajan.</p>
      </ArticleSection>
      <ArticleSection id="sumber-bahaya-biologis-di-fasilitas-pelayanan-kesehatan" title="Sumber bahaya biologis di fasilitas pelayanan kesehatan">
        <ul className="list-disc space-y-2 pl-6">
          <li>Pasien yang mengalami infeksi.</li>
          <li>Darah dan cairan tubuh.</li>
          <li>Sekret saluran pernapasan.</li>
          <li>Jaringan atau spesimen biologis.</li>
          <li>Jarum suntik dan benda tajam yang telah digunakan.</li>
          <li>Alat medis atau permukaan yang terkontaminasi.</li>
          <li>Limbah medis infeksius.</li>
          <li>Lingkungan kerja dengan ventilasi atau pengendalian infeksi yang tidak memadai.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="jalur-pajanan-biologis" title="Jalur pajanan biologis">
        <ContentTable
          label="Jalur pajanan biologis"
          columns={['Jalur pajanan', 'Penjelasan', 'Contoh']}
          rows={[
            ['Perkutan', 'Masuknya agen infeksius melalui kulit yang tertusuk atau terluka.', 'Tertusuk jarum atau benda tajam terkontaminasi.'],
            ['Mukosa', 'Percikan bahan infeksius mengenai selaput lendir.', 'Darah atau cairan tubuh mengenai mata, hidung, atau mulut.'],
            ['Inhalasi', 'Menghirup partikel infeksius di udara.', 'Paparan aerosol atau partikel infeksius pada kondisi tertentu.'],
            ['Kontak kulit', 'Kontak bahan infeksius dengan kulit, terutama kulit tidak utuh.', 'Cairan tubuh mengenai luka atau lecet.'],
          ]}
        />
        <img
          src={`${import.meta.env.BASE_URL}illustrations/pajanan-biologis.png`}
          alt="Diagram empat jalur pajanan biologis dengan penanda pada luka tusuk, area mata, saluran pernapasan, dan permukaan kulit."
          width={1536}
          height={1024}
          loading="lazy"
          className="mx-auto h-auto w-full max-w-3xl rounded-xl border border-slate-200"
        />
      </ArticleSection>
      <ArticleSection id="kelompok-pekerja-yang-berpotensi-terpajan" title="Kelompok pekerja yang berpotensi terpajan">
        <ul className="list-disc space-y-2 pl-6">
          <li>Dokter.</li>
          <li>Perawat.</li>
          <li>Bidan.</li>
          <li>Petugas laboratorium.</li>
          <li>Petugas radiologi atau penunjang medis.</li>
          <li>Petugas kebersihan.</li>
          <li>Petugas pengelolaan limbah.</li>
          <li>Petugas lain yang pekerjaannya berhubungan dengan pasien atau lingkungan terkontaminasi.</li>
        </ul>
      </ArticleSection>
      <ArticleSection id="faktor-yang-memengaruhi-risiko-pajanan" title="Faktor yang memengaruhi risiko pajanan">
        <ul className="list-disc space-y-2 pl-6">
          <li>Jenis pekerjaan dan tugas yang dilakukan.</li>
          <li>Frekuensi kontak dengan pasien atau bahan infeksius.</li>
          <li>Kepatuhan terhadap kewaspadaan standar.</li>
          <li>Ketersediaan dan kesesuaian APD.</li>
          <li>Kondisi sarana dan prasarana.</li>
          <li>Pelatihan dan pemahaman pekerja.</li>
          <li>Penerapan SOP serta sistem pelaporan insiden.</li>
        </ul>
      </ArticleSection>
    </ArticlePage>
  )
}
