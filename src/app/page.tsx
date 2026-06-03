import Link from 'next/link';
import { ArrowRight, Leaf, Users, MapPin, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-text-light py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Membangun Pertanian Berkelanjutan
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
            Mewujudkan kemandirian petani dan menyediakan produk pertanian lokal berkualitas tinggi langsung dari ahlinya.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/toko" className="bg-accent hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-colors flex items-center gap-2">
              Belanja Produk Lokal <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/tentang" className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-full transition-colors">
              Pelajari Selengkapnya
            </Link>
          </div>
        </div>
      </section>

      {/* Profil Singkat & Statistik */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Tentang Gapoktan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-bg-light rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border-light">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-secondary mb-2">25+</h3>
              <p className="text-gray-600">Kelompok Tani (Poktan)</p>
            </div>

            <div className="text-center p-6 bg-bg-light rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border-light">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-secondary mb-2">500 Ha</h3>
              <p className="text-gray-600">Total Luas Lahan</p>
            </div>

            <div className="text-center p-6 bg-bg-light rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border-light">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-secondary mb-2">Padi & Sayur</h3>
              <p className="text-gray-600">Komoditas Unggulan</p>
            </div>

            <div className="text-center p-6 bg-bg-light rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border-light">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-secondary mb-2">Aktif</h3>
              <p className="text-gray-600">Penyuluhan & Pelatihan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Produk Unggulan */}
      <section className="py-16 bg-bg-light">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold text-primary">Produk Unggulan</h2>
            <Link href="/toko" className="text-secondary font-semibold hover:underline hidden md:block">
              Lihat Semua Produk &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: 1, name: 'Beras Organik Mentik Wangi', price: 'Rp 15.000', unit: '/kg', badge: 'Terlaris' },
              { id: 2, name: 'Sayur Sawi Hijau Segar', price: 'Rp 5.000', unit: '/ikat', badge: 'Baru Panen' },
              { id: 3, name: 'Pupuk Kompos Organik', price: 'Rp 25.000', unit: '/karung', badge: 'Organik' },
              { id: 4, name: 'Tomat Merah Super', price: 'Rp 12.000', unit: '/kg', badge: null }
            ].map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-border-light flex flex-col">
                <div className="h-48 bg-gray-200 relative">
                  {product.badge && (
                    <span className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded">
                      {product.badge}
                    </span>
                  )}
                  {/* Placeholder for product image */}
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    [Gambar Produk]
                  </div>
                </div>
                <div className="p-4 flex-grow flex flex-col">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <div className="mt-auto">
                    <p className="text-accent font-bold text-xl mb-3">{product.price}<span className="text-sm text-gray-500 font-normal">{product.unit}</span></p>
                    <button className="w-full bg-primary hover:bg-green-700 text-white py-2 rounded-lg transition-colors font-medium">
                      Tambah ke Keranjang
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link href="/toko" className="text-secondary font-semibold hover:underline">
              Lihat Semua Produk &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Berita/Kegiatan Terbaru */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Berita & Kegiatan Terbaru</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: 1, title: 'Panen Raya Padi Musim Ini Meningkat 20%', date: '12 Mei 2024' },
              { id: 2, title: 'Penyuluhan Pembuatan Pupuk Organik Cair', date: '05 Mei 2024' },
              { id: 3, title: 'Kunjungan Dinas Pertanian Kabupaten', date: '28 April 2024' }
            ].map((news) => (
              <div key={news.id} className="bg-bg-light rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border-light">
                <div className="h-48 bg-gray-200">
                  {/* Placeholder for news image */}
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    [Gambar Kegiatan]
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">{news.date}</p>
                  <h3 className="font-bold text-xl mb-3 hover:text-secondary cursor-pointer">{news.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                  <Link href="#" className="text-secondary font-semibold hover:underline">
                    Baca Selengkapnya
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontak Kilat & Lokasi */}
      <section className="py-16 bg-bg-dark text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Kunjungi Sekretariat Kami</h2>
              <p className="mb-8 text-gray-300">
                Kami siap membantu dan berkolaborasi. Datang langsung ke kantor kami atau hubungi kami melalui kontak yang tersedia.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Alamat</h4>
                    <p className="text-gray-300">Jl. Pertanian Raya No. 123, Desa Makmur Sejahtera, Kecamatan Subur, Kabupaten Panen 12345</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Kontak Admin</h4>
                    <p className="text-gray-300">WhatsApp: +62 812-3456-7890 (Ibu Budi)</p>
                    <p className="text-gray-300">Email: info@gapoktansejahtera.id</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-200 rounded-xl h-80 overflow-hidden relative shadow-lg">
               {/* Placeholder for Google Maps Embed */}
               <div className="absolute inset-0 flex items-center justify-center bg-gray-300 text-gray-600 font-bold">
                 [Peta Lokasi Google Maps]
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
