import React from 'react';
import { Package, TrendingUp, DollarSign } from 'lucide-react';

export default function PoktanOverview() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-text-dark">Ringkasan Poktan Tani Maju</h1>

      {/* Stats Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-border-color flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-secondary rounded-full">
            <Package size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Produk Aktif</p>
            <p className="text-2xl font-bold text-text-dark">12</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-border-color flex items-center gap-4">
          <div className="p-3 bg-green-100 text-primary rounded-full">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Omset Bulan Ini</p>
            <p className="text-2xl font-bold text-text-dark">Rp 8.450.000</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-border-color flex items-center gap-4">
          <div className="p-3 bg-orange-100 text-accent rounded-full">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Terjual (Kg/Ikat)</p>
            <p className="text-2xl font-bold text-text-dark">1.200 Kg</p>
          </div>
        </div>
      </div>

      {/* Chart Mockup */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-border-color">
        <h2 className="text-lg font-semibold mb-4 text-text-dark">Tren Penjualan Komoditas Minggu Ini</h2>
        <div className="h-64 w-full bg-gray-50 border-dashed border-2 border-border-color flex items-center justify-center text-gray-400 rounded-md">
           [Visualisasi Grafik Garis / Bar Chart Recharts Mockup]
        </div>
      </div>
    </div>
  );
}
