import { Users, Target, History, Building2 } from 'lucide-react';

export default function TentangKami() {
  return (
    <div className="flex flex-col min-h-screen pb-16">
      {/* Header Halaman */}
      <section className="bg-primary text-text-light py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang Kami</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Mengenal lebih dekat Gapoktan Sejahtera, dari visi misi hingga kelompok tani yang bergabung bersama kami.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Konten Utama Kiri */}
        <div className="lg:col-span-2 space-y-16">
          {/* Visi & Misi */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-8 h-8 text-secondary" />
              <h2 className="text-3xl font-bold text-primary">Visi & Misi</h2>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-border-light">
              <h3 className="text-xl font-bold text-secondary mb-4">Visi</h3>
              <p className="text-gray-700 mb-8 italic">
                &quot;Menjadi pusat pemberdayaan petani yang inovatif, mandiri, dan berwawasan lingkungan untuk mewujudkan kesejahteraan masyarakat tani di tahun 2030.&quot;
              </p>

              <h3 className="text-xl font-bold text-secondary mb-4">Misi</h3>
              <ul className="list-decimal list-inside space-y-3 text-gray-700">
                <li>Meningkatkan kualitas SDM petani melalui pelatihan dan penyuluhan berkelanjutan.</li>
                <li>Mendorong penerapan teknologi pertanian tepat guna dan ramah lingkungan.</li>
                <li>Membangun kemitraan strategis dengan berbagai pihak untuk memperluas akses pasar.</li>
                <li>Menyediakan sarana produksi pertanian yang berkualitas dan terjangkau bagi anggota.</li>
                <li>Meningkatkan nilai tambah produk pertanian lokal melalui pengolahan pasca panen.</li>
              </ul>
            </div>
          </section>

          {/* Sejarah Singkat */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <History className="w-8 h-8 text-secondary" />
              <h2 className="text-3xl font-bold text-primary">Sejarah Singkat</h2>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-border-light">
              <p className="text-gray-700 leading-relaxed mb-4">
                Gapoktan Sejahtera didirikan pada tanggal 10 Oktober 2015 berawal dari keprihatinan beberapa tokoh petani lokal terhadap posisi tawar petani yang seringkali lemah di pasaran. Awalnya hanya terdiri dari 3 Kelompok Tani (Poktan) di Desa Makmur.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Seiring berjalannya waktu dan komitmen untuk maju bersama, Gapoktan Sejahtera terus berkembang. Pada tahun 2018, kami resmi mendapatkan badan hukum dan mulai menjalin kerjasama dengan Dinas Pertanian setempat.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Hingga kini, Gapoktan Sejahtera telah menaungi lebih dari 25 Poktan yang tersebar di 5 desa, mengelola ratusan hektar lahan produktif, dan terus berinovasi dalam memasarkan hasil tani, salah satunya melalui platform digital ini.
              </p>
            </div>
          </section>
        </div>

        {/* Sidebar Kanan */}
        <div className="space-y-12">
          {/* Struktur Organisasi */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-8 h-8 text-secondary" />
              <h2 className="text-2xl font-bold text-primary">Pengurus Inti</h2>
            </div>
            <div className="bg-bg-light p-6 rounded-xl border border-border-light space-y-6">
              {[
                { name: 'Ahmad Supriyadi', role: 'Ketua Gapoktan' },
                { name: 'Budi Santoso', role: 'Wakil Ketua' },
                { name: 'Siti Aminah', role: 'Sekretaris' },
                { name: 'Wahyu Hidayat', role: 'Bendahara' },
                { name: 'Joko Purnomo', role: 'Ka. Seksi Pemasaran' },
              ].map((pengurus, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex-shrink-0 flex items-center justify-center text-gray-500 text-xs">
                    Foto
                  </div>
                  <div>
                    <h4 className="font-bold text-text-dark">{pengurus.name}</h4>
                    <p className="text-sm text-secondary font-medium">{pengurus.role}</p>
                  </div>
                </div>
              ))}

              <button className="w-full mt-4 bg-white border border-primary text-primary hover:bg-primary/5 py-2 rounded-lg font-semibold transition-colors">
                Lihat Struktur Lengkap
              </button>
            </div>
          </section>

          {/* Daftar Poktan */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-secondary" />
              <h2 className="text-2xl font-bold text-primary">Daftar Poktan</h2>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
              <div className="p-4 bg-bg-light border-b border-border-light font-bold text-gray-700">
                25 Poktan Bergabung
              </div>
              <ul className="divide-y divide-border-light max-h-80 overflow-y-auto">
                {[
                  { name: 'Poktan Sri Rejeki', desa: 'Desa Makmur', fokus: 'Padi' },
                  { name: 'Poktan Tani Maju', desa: 'Desa Makmur', fokus: 'Sayur' },
                  { name: 'Poktan Sumber Makmur', desa: 'Desa Subur', fokus: 'Buah' },
                  { name: 'Poktan Harapan Jaya', desa: 'Desa Subur', fokus: 'Padi' },
                  { name: 'Poktan Karya Tani', desa: 'Desa Lestari', fokus: 'Palawija' },
                  { name: 'Poktan Bina Warga', desa: 'Desa Lestari', fokus: 'Pupuk' },
                ].map((poktan, index) => (
                  <li key={index} className="p-4 hover:bg-bg-light transition-colors">
                    <h4 className="font-bold text-primary mb-1">{poktan.name}</h4>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>📍 {poktan.desa}</span>
                      <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded text-xs font-medium">{poktan.fokus}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
