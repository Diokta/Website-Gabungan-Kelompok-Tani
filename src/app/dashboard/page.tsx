import { User, Package, Settings, LogOut, MapPin, Clock, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-light pb-16">
      {/* Header Dashboard */}
      <section className="bg-primary text-text-light pt-8 pb-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold mb-2">Akun Saya</h1>
          <p className="opacity-90">Selamat datang kembali, Budi Santoso!</p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigasi */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-md border border-border-light overflow-hidden">
            <div className="p-6 border-b border-border-light flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 mb-4">
                <User className="w-10 h-10" />
              </div>
              <h2 className="font-bold text-lg text-text-dark">Budi Santoso</h2>
              <p className="text-sm text-gray-500">budi@example.com</p>
            </div>
            <nav className="p-4 space-y-2">
              <Link href="/dashboard" className="flex items-center gap-3 bg-primary/10 text-primary font-medium px-4 py-3 rounded-lg">
                <Package className="w-5 h-5" /> Riwayat Pesanan
              </Link>
              <Link href="#" className="flex items-center gap-3 text-gray-600 hover:bg-gray-50 font-medium px-4 py-3 rounded-lg transition-colors">
                <MapPin className="w-5 h-5" /> Daftar Alamat
              </Link>
              <Link href="#" className="flex items-center gap-3 text-gray-600 hover:bg-gray-50 font-medium px-4 py-3 rounded-lg transition-colors">
                <Settings className="w-5 h-5" /> Pengaturan Akun
              </Link>
              <button className="w-full flex items-center gap-3 text-red-500 hover:bg-red-50 font-medium px-4 py-3 rounded-lg transition-colors text-left mt-4">
                <LogOut className="w-5 h-5" /> Keluar
              </button>
            </nav>
          </div>
        </aside>

        {/* Konten Utama */}
        <div className="flex-grow">
          <div className="bg-white rounded-xl shadow-md border border-border-light p-6">
            <h2 className="text-2xl font-bold text-text-dark mb-6 border-b border-border-light pb-4">Riwayat Pesanan</h2>

            <div className="space-y-6">
              {/* Pesanan 1 (Sedang Dikirim) */}
              <div className="border border-border-light rounded-xl overflow-hidden">
                <div className="bg-gray-50 p-4 border-b border-border-light flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Tanggal Pesanan: 30 Mei 2024</div>
                    <div className="font-bold text-text-dark">Order ID: #ORD-20240530-001</div>
                  </div>
                  <div className="bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Sedang Dikirim
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0"></div>
                    <div>
                      <h4 className="font-bold text-text-dark">Beras Organik Mentik Wangi (2 kg)</h4>
                      <p className="text-sm text-gray-500">+ 1 produk lainnya</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-border-light">
                    <div className="font-bold text-lg text-text-dark">Total: Rp 55.000</div>
                    <button className="text-secondary font-semibold hover:underline text-sm">Lihat Detail Pesanan</button>
                  </div>
                </div>
              </div>

              {/* Pesanan 2 (Selesai) */}
              <div className="border border-border-light rounded-xl overflow-hidden">
                <div className="bg-gray-50 p-4 border-b border-border-light flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Tanggal Pesanan: 15 Mei 2024</div>
                    <div className="font-bold text-text-dark">Order ID: #ORD-20240515-089</div>
                  </div>
                  <div className="bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Selesai
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0"></div>
                    <div>
                      <h4 className="font-bold text-text-dark">Pupuk Kompos Organik (5 karung)</h4>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-border-light">
                    <div className="font-bold text-lg text-text-dark">Total: Rp 125.000</div>
                    <div className="flex gap-4">
                      <button className="text-secondary font-semibold hover:underline text-sm">Beli Lagi</button>
                      <button className="text-gray-500 font-semibold hover:underline text-sm hidden sm:block">Lihat Detail Pesanan</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
