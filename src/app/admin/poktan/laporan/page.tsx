import React from 'react';
import { Download, Calendar } from 'lucide-react';

export default function PoktanLaporanPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-text-dark">Laporan Penjualan Internal</h1>
        <button className="bg-secondary hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors">
          <Download size={18} />
          Unduh Excel
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-border-color overflow-hidden">
        <div className="p-4 border-b border-border-color bg-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
           <span className="font-semibold text-text-dark">Riwayat Transaksi Kelompok</span>
           <div className="flex items-center gap-2 border border-border-color rounded-md px-3 py-1.5 bg-white">
              <Calendar size={16} className="text-gray-500" />
              <select className="bg-transparent text-sm outline-none text-text-dark">
                 <option>Bulan Ini (Mei 2024)</option>
                 <option>Bulan Lalu (April 2024)</option>
              </select>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-border-color text-sm text-gray-600">
                <th className="p-4 font-medium">Tanggal</th>
                <th className="p-4 font-medium">Nama Produk</th>
                <th className="p-4 font-medium">Kuantitas</th>
                <th className="p-4 font-medium">Total Dana</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 text-text-dark">28/05/2024</td>
                <td className="p-4 text-text-dark">Beras Mentik Wangi</td>
                <td className="p-4 text-text-dark">150 kg</td>
                <td className="p-4 font-medium text-text-dark">Rp 2.250.000</td>
              </tr>
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 text-text-dark">25/05/2024</td>
                <td className="p-4 text-text-dark">Sayur Sawi Hijau</td>
                <td className="p-4 text-text-dark">50 ikat</td>
                <td className="p-4 font-medium text-text-dark">Rp 250.000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 text-text-dark">18/05/2024</td>
                <td className="p-4 text-text-dark">Cabai Rawit</td>
                <td className="p-4 text-text-dark">10 kg</td>
                <td className="p-4 font-medium text-text-dark">Rp 400.000</td>
              </tr>
            </tbody>
            <tfoot className="bg-gray-50 border-t border-border-color font-bold">
               <tr>
                  <td colSpan={3} className="p-4 text-right text-text-dark">Total Pemasukan Bulan Ini:</td>
                  <td className="p-4 text-primary">Rp 2.900.000</td>
               </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
