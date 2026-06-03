import React from 'react';
import { ShoppingBag, TrendingUp, AlertCircle } from 'lucide-react';

export default function SuperOverview() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-text-dark">Pusat Kontrol Utama</h1>

      {/* Stats Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-border-color flex items-center gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2">
             <span className="flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
             </span>
          </div>
          <div className="p-3 bg-orange-100 text-accent rounded-full">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Notifikasi Penting</p>
            <p className="text-lg font-bold text-text-dark mt-1">3 Produk Baru</p>
            <p className="text-xs text-gray-500">Butuh persetujuan segera</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-border-color flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-secondary rounded-full">
            <ShoppingBag size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Transaksi (Bulan Ini)</p>
            <p className="text-2xl font-bold text-text-dark">145</p>
            <p className="text-xs text-secondary font-medium">12 Diproses</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-border-color flex items-center gap-4">
          <div className="p-3 bg-green-100 text-primary rounded-full">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pendapatan Gabungan</p>
            <p className="text-2xl font-bold text-text-dark">Rp 45.2M</p>
            <p className="text-xs text-green-600 font-medium">+12% dari bulan lalu</p>
          </div>
        </div>
      </div>

      {/* Chart Mockup */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-border-color">
        <h2 className="text-lg font-semibold mb-4 text-text-dark">Omset Gabungan Berdasarkan Poktan</h2>
        <div className="h-80 w-full bg-gray-50 border-dashed border-2 border-border-color flex flex-col items-center justify-center text-gray-400 rounded-md">
           <span>[Visualisasi Grafik Bar Recharts Mockup]</span>
           <span className="text-sm mt-2">Menampilkan performa penjualan antar Poktan</span>
        </div>
      </div>
    </div>
  );
}
