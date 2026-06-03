import { ShoppingCart, Calendar, ShieldCheck, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function ProductDetail() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-light pb-16 pt-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-primary">Beranda</Link> &gt;{' '}
          <Link href="/toko" className="hover:text-primary">Toko Tani</Link> &gt;{' '}
          <span className="text-text-dark font-medium">Beras Organik Mentik Wangi</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-border-light overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Bagian Gambar */}
            <div className="bg-gray-100 p-8 flex items-center justify-center min-h-[400px] relative">
              <span className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 shadow-sm">
                Terlaris
              </span>
              <div className="text-gray-400 font-medium text-lg">
                [Gambar Produk Beras Organik]
              </div>
            </div>

            {/* Bagian Detail */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="text-sm text-secondary font-bold mb-2 uppercase tracking-wider">Kategori Beras</div>
              <h1 className="text-3xl lg:text-4xl font-bold text-text-dark mb-4">Beras Organik Mentik Wangi</h1>

              <div className="text-3xl font-bold text-accent mb-6">
                Rp 15.000 <span className="text-lg text-gray-500 font-normal">/kg</span>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-gray-700 bg-bg-light p-3 rounded-lg border border-border-light">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <span className="font-semibold block text-sm">Kelompok Tani Penghasil</span>
                    <span>Poktan Sri Rejeki, Desa Makmur</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-700 bg-bg-light p-3 rounded-lg border border-border-light">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <span className="font-semibold block text-sm">Tanggal Panen</span>
                    <span>12 Mei 2024</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-700 bg-bg-light p-3 rounded-lg border border-border-light">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <div>
                    <span className="font-semibold block text-sm">Sertifikasi</span>
                    <span>Organik Tersertifikasi</span>
                  </div>
                </div>
              </div>

              <div className="mb-8 border-t border-border-light pt-6">
                <h3 className="font-bold text-lg mb-2">Deskripsi Produk</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Beras Mentik Wangi ditanam secara organik tanpa bahan kimia sintetis. Memiliki aroma harum yang khas dan tekstur pulen setelah dimasak. Sangat cocok untuk konsumsi harian keluarga sehat.
                </p>
                <div className="mt-4 text-sm">
                  <span className="font-semibold text-gray-700">Stok Tersedia:</span> 500 kg
                </div>
              </div>

              {/* Aksi Tambah ke Keranjang */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <div className="flex border border-border-light rounded-lg overflow-hidden w-full sm:w-auto">
                  <button className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold transition-colors">-</button>
                  <input type="number" defaultValue="1" className="w-16 text-center border-x border-border-light focus:outline-none" min="1" max="500" />
                  <button className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold transition-colors">+</button>
                </div>
                <Link href="/keranjang" className="flex-grow bg-primary hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md">
                  <ShoppingCart className="w-5 h-5" /> Masukkan Keranjang
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
