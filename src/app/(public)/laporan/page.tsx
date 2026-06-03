import { BarChart3, Download, TrendingUp, DollarSign, Package } from 'lucide-react';

export default function Laporan() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-light pb-16">
      {/* Header Halaman */}
      <section className="bg-primary text-text-light py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Laporan & Transparansi</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Wujud komitmen kami terhadap keterbukaan informasi penjualan dan kontribusi setiap kelompok tani.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-12">
        {/* Ringkasan Statistik */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light flex items-center gap-4">
            <div className="bg-secondary/10 p-4 rounded-full text-secondary">
              <DollarSign className="w-8 h-8" />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-semibold">Total Omset (Bulan Ini)</p>
              <h3 className="text-2xl font-bold text-text-dark">Rp 45.250.000</h3>
              <p className="text-green-500 text-xs mt-1 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12% dari bulan lalu</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light flex items-center gap-4">
            <div className="bg-accent/10 p-4 rounded-full text-accent">
              <Package className="w-8 h-8" />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-semibold">Produk Terjual</p>
              <h3 className="text-2xl font-bold text-text-dark">1.250 <span className="text-base font-normal text-gray-500">Item</span></h3>
              <p className="text-green-500 text-xs mt-1 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +5% dari bulan lalu</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg text-text-dark mb-2">Unduh Laporan Lengkap</h3>
              <p className="text-sm text-gray-500 mb-4">Format PDF untuk keperluan RAT</p>
              <button className="bg-secondary hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2 text-sm">
                <Download className="w-4 h-4" /> Unduh PDF
              </button>
            </div>
            <BarChart3 className="w-16 h-16 text-gray-200" />
          </div>
        </div>

        {/* Konten Laporan */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Main Area: Grafik & Tabel */}
          <div className="flex-grow space-y-8">
            {/* Area Grafik */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-text-dark">Grafik Penjualan Bulanan</h2>
                <select className="border border-border-light rounded-md p-1.5 text-sm focus:outline-none focus:border-primary">
                  <option>Tahun 2024</option>
                  <option>Tahun 2023</option>
                </select>
              </div>
              <div className="h-72 bg-gray-50 border border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-500">
                [Visualisasi Grafik Bar/Line Penjualan Menggunakan Chart.js / Recharts]
              </div>
            </div>

            {/* Tabel Laporan */}
            <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
              <div className="p-6 border-b border-border-light flex justify-between items-center">
                <h2 className="text-xl font-bold text-text-dark">Detail Transaksi Penjualan</h2>
                <div className="flex gap-2">
                  <input type="month" className="border border-border-light rounded-md p-1.5 text-sm focus:outline-none focus:border-primary" defaultValue="2024-05" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-secondary text-white text-sm">
                      <th className="p-4 font-semibold">Tanggal</th>
                      <th className="p-4 font-semibold">Komoditas / Produk</th>
                      <th className="p-4 font-semibold">Poktan Pemasok</th>
                      <th className="p-4 font-semibold text-right">Volume</th>
                      <th className="p-4 font-semibold text-right">Nilai Transaksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light text-sm text-gray-700">
                    {[
                      { date: '28/05/2024', product: 'Beras Mentik Wangi', poktan: 'Sri Rejeki', volume: '150 kg', value: 'Rp 2.250.000' },
                      { date: '25/05/2024', product: 'Sayur Sawi Hijau', poktan: 'Tani Maju', volume: '50 ikat', value: 'Rp 250.000' },
                      { date: '22/05/2024', product: 'Pupuk Kompos', poktan: 'Bina Warga', volume: '20 karung', value: 'Rp 500.000' },
                      { date: '20/05/2024', product: 'Beras Merah', poktan: 'Harapan Jaya', volume: '100 kg', value: 'Rp 1.800.000' },
                      { date: '18/05/2024', product: 'Cabai Rawit', poktan: 'Tani Maju', volume: '10 kg', value: 'Rp 400.000' },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="p-4">{row.date}</td>
                        <td className="p-4 font-medium">{row.product}</td>
                        <td className="p-4">{row.poktan}</td>
                        <td className="p-4 text-right">{row.volume}</td>
                        <td className="p-4 text-right font-semibold text-text-dark">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 border-t border-border-light flex justify-center">
                <button className="text-secondary font-medium hover:underline text-sm">Lihat Semua Data Transaksi</button>
              </div>
            </div>
          </div>

          {/* Sidebar Kanan: Kontribusi Poktan */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-border-light p-6 sticky top-24">
              <h2 className="text-xl font-bold text-primary mb-4 border-b border-border-light pb-2">Kontribusi Poktan Teratas</h2>
              <p className="text-sm text-gray-500 mb-6">Berdasarkan volume penjualan bulan ini.</p>

              <div className="space-y-4">
                {[
                  { name: 'Poktan Sri Rejeki', percent: 35, amount: 'Rp 15.8M' },
                  { name: 'Poktan Tani Maju', percent: 28, amount: 'Rp 12.6M' },
                  { name: 'Poktan Harapan Jaya', percent: 20, amount: 'Rp 9.0M' },
                  { name: 'Poktan Bina Warga', percent: 12, amount: 'Rp 5.4M' },
                  { name: 'Lainnya', percent: 5, amount: 'Rp 2.4M' },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-semibold text-gray-700">{item.name}</span>
                      <span className="font-bold text-secondary">{item.percent}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${item.percent}%` }}></div>
                    </div>
                    <div className="text-xs text-right text-gray-500">Estimasi: {item.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
