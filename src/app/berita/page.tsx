import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';

export default function Berita() {
  const newsList = [
    {
      id: 1,
      title: 'Panen Raya Padi Musim Ini Meningkat 20%',
      date: '12 Mei 2024',
      author: 'Admin Gapoktan',
      category: 'Berita',
      excerpt: 'Hasil panen raya padi di Desa Makmur pada musim tanam kali ini mencatatkan peningkatan yang signifikan berkat penerapan pupuk organik terpadu...',
    },
    {
      id: 2,
      title: 'Penyuluhan Pembuatan Pupuk Organik Cair (POC)',
      date: '05 Mei 2024',
      author: 'PPL Pertanian',
      category: 'Edukasi',
      excerpt: 'Gapoktan Sejahtera bekerja sama dengan Dinas Pertanian menyelenggarakan pelatihan pembuatan Pupuk Organik Cair bagi para anggota Poktan...',
    },
    {
      id: 3,
      title: 'Kunjungan Dinas Pertanian Kabupaten',
      date: '28 April 2024',
      author: 'Admin Gapoktan',
      category: 'Kegiatan',
      excerpt: 'Kepala Dinas Pertanian Kabupaten beserta jajaran melakukan kunjungan kerja untuk meninjau fasilitas pengolahan pasca panen milik Gapoktan...',
    },
    {
      id: 4,
      title: 'Jadwal Distribusi Pupuk Bersubsidi Bulan Juni',
      date: '20 April 2024',
      author: 'Bagian Distribusi',
      category: 'Pengumuman',
      excerpt: 'Diberitahukan kepada seluruh anggota kelompok tani bahwa distribusi pupuk bersubsidi untuk alokasi bulan Juni akan dilaksanakan mulai tanggal...',
    },
    {
      id: 5,
      title: 'Kisah Sukses: Beralih ke Pertanian Organik',
      date: '10 April 2024',
      author: 'Poktan Tani Maju',
      category: 'Inspirasi',
      excerpt: 'Bapak Sudirman, salah satu anggota Poktan Tani Maju, membagikan pengalamannya sukses beralih dari pertanian konvensional ke pertanian full organik...',
    },
    {
      id: 6,
      title: 'Rapat Anggota Tahunan (RAT) 2023',
      date: '25 Maret 2024',
      author: 'Sekretariat',
      category: 'Kegiatan',
      excerpt: 'Gapoktan Sejahtera telah sukses menyelenggarakan Rapat Anggota Tahunan untuk tahun buku 2023 yang dihadiri oleh seluruh perwakilan Poktan...',
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-bg-light pb-16">
      {/* Header */}
      <section className="bg-primary text-text-light py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Berita & Kegiatan</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Ikuti perkembangan terbaru, kegiatan edukasi, dan transparansi aktivitas operasional Gapoktan Sejahtera.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-12 flex flex-col lg:flex-row gap-12">
        {/* Main Content (List Berita) */}
        <div className="flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {newsList.map((news) => (
              <article key={news.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border-light overflow-hidden flex flex-col group">
                <div className="h-56 bg-gray-200 relative overflow-hidden">
                  <span className="absolute top-4 left-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded z-10 uppercase tracking-wider">
                    {news.category}
                  </span>
                  <div className="w-full h-full flex items-center justify-center text-gray-400 group-hover:scale-105 transition-transform duration-300">
                    [Gambar Cover Berita]
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {news.date}</span>
                    <span className="flex items-center gap-1"><User className="w-4 h-4" /> {news.author}</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-dark mb-3 leading-tight group-hover:text-primary transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed flex-grow">
                    {news.excerpt}
                  </p>
                  <Link href={`/berita/${news.id}`} className="text-primary font-bold inline-flex items-center gap-2 hover:gap-3 transition-all mt-auto">
                    Baca Selengkapnya <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center gap-2">
            <button className="px-4 py-2 border border-border-light rounded-lg text-gray-600 hover:bg-gray-50" disabled>&laquo; Prev</button>
            <button className="px-4 py-2 bg-primary text-white rounded-lg font-medium">1</button>
            <button className="px-4 py-2 border border-border-light rounded-lg text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-4 py-2 border border-border-light rounded-lg text-gray-600 hover:bg-gray-50">Next &raquo;</button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-full lg:w-80 flex-shrink-0 space-y-8">
          {/* Pencarian */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light">
            <h3 className="font-bold text-lg mb-4">Cari Berita</h3>
            <div className="flex">
              <input type="text" placeholder="Kata kunci..." className="w-full p-3 border border-border-light rounded-l-lg focus:outline-none focus:border-primary" />
              <button className="bg-primary text-white px-4 py-3 rounded-r-lg hover:bg-green-700 transition-colors">Cari</button>
            </div>
          </div>

          {/* Kategori */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light">
            <h3 className="font-bold text-lg mb-4 border-b border-border-light pb-2">Kategori</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="flex justify-between items-center text-gray-600 hover:text-primary"><span>Berita Utama</span> <span className="bg-gray-100 text-xs py-1 px-2 rounded">12</span></Link></li>
              <li><Link href="#" className="flex justify-between items-center text-gray-600 hover:text-primary"><span>Edukasi & Penyuluhan</span> <span className="bg-gray-100 text-xs py-1 px-2 rounded">8</span></Link></li>
              <li><Link href="#" className="flex justify-between items-center text-gray-600 hover:text-primary"><span>Kegiatan Poktan</span> <span className="bg-gray-100 text-xs py-1 px-2 rounded">15</span></Link></li>
              <li><Link href="#" className="flex justify-between items-center text-gray-600 hover:text-primary"><span>Pengumuman Resmi</span> <span className="bg-gray-100 text-xs py-1 px-2 rounded">5</span></Link></li>
              <li><Link href="#" className="flex justify-between items-center text-gray-600 hover:text-primary"><span>Inspirasi Tani</span> <span className="bg-gray-100 text-xs py-1 px-2 rounded">7</span></Link></li>
            </ul>
          </div>

          {/* Galeri Singkat */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light">
            <h3 className="font-bold text-lg mb-4 border-b border-border-light pb-2">Galeri Kegiatan</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-24 bg-gray-200 rounded cursor-pointer hover:opacity-80 transition-opacity"></div>
              <div className="h-24 bg-gray-200 rounded cursor-pointer hover:opacity-80 transition-opacity"></div>
              <div className="h-24 bg-gray-200 rounded cursor-pointer hover:opacity-80 transition-opacity"></div>
              <div className="h-24 bg-gray-200 rounded cursor-pointer hover:opacity-80 transition-opacity flex items-center justify-center text-xs text-gray-500 font-medium">Lihat Semua</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
