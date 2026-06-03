import React from 'react';
import { Download, Filter, FileText } from 'lucide-react';

export default function SuperKeuanganPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-text-dark">Laporan Keuangan & Bagi Hasil</h1>
           <p className="text-sm text-gray-500">Konsolidasi penjualan dan pembagian hasil antar kelompok tani.</p>
        </div>
        <button className="bg-secondary hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors">
          <Download size={18} />
          Cetak RAT (PDF/Excel)
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-border-color p-4 flex flex-wrap gap-4 items-end">
         <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Rentang Tanggal</label>
            <input type="date" className="border border-border-color rounded-md px-3 py-1.5 text-sm outline-none focus:border-primary" />
         </div>
         <div className="text-gray-500">-</div>
         <div>
            <input type="date" className="border border-border-color rounded-md px-3 py-1.5 text-sm outline-none focus:border-primary" />
         </div>
         <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Filter Poktan</label>
            <select className="border border-border-color rounded-md px-3 py-1.5 text-sm outline-none focus:border-primary w-40">
               <option>Semua Poktan</option>
               <option>Tani Maju</option>
               <option>Sri Rejeki</option>
            </select>
         </div>
         <button className="bg-gray-100 hover:bg-gray-200 text-text-dark px-4 py-1.5 rounded-md flex items-center gap-2 transition-colors text-sm font-medium border border-border-color">
            <Filter size={16} /> Filter Data
         </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-border-color overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-border-color text-sm text-gray-600">
                <th className="p-4 font-medium">Bulan/Periode</th>
                <th className="p-4 font-medium">Poktan</th>
                <th className="p-4 font-medium">Total Omset (Gross)</th>
                <th className="p-4 font-medium">Potongan Admin Gapoktan (5%)</th>
                <th className="p-4 font-medium">Hak Poktan (Net)</th>
                <th className="p-4 font-medium text-right">Dokumen</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 text-text-dark">Mei 2024</td>
                <td className="p-4 text-text-dark font-medium">Poktan Sri Rejeki</td>
                <td className="p-4 text-text-dark">Rp 15.800.000</td>
                <td className="p-4 text-accent">- Rp 790.000</td>
                <td className="p-4 text-primary font-bold">Rp 15.010.000</td>
                <td className="p-4 text-right">
                   <button className="p-1.5 text-secondary hover:bg-blue-50 rounded" title="Unduh Rincian">
                      <FileText size={18} />
                   </button>
                </td>
              </tr>
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 text-text-dark">Mei 2024</td>
                <td className="p-4 text-text-dark font-medium">Poktan Tani Maju</td>
                <td className="p-4 text-text-dark">Rp 12.600.000</td>
                <td className="p-4 text-accent">- Rp 630.000</td>
                <td className="p-4 text-primary font-bold">Rp 11.970.000</td>
                <td className="p-4 text-right">
                   <button className="p-1.5 text-secondary hover:bg-blue-50 rounded" title="Unduh Rincian">
                      <FileText size={18} />
                   </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 text-text-dark">Mei 2024</td>
                <td className="p-4 text-text-dark font-medium">Poktan Harapan Jaya</td>
                <td className="p-4 text-text-dark">Rp 9.000.000</td>
                <td className="p-4 text-accent">- Rp 450.000</td>
                <td className="p-4 text-primary font-bold">Rp 8.550.000</td>
                <td className="p-4 text-right">
                   <button className="p-1.5 text-secondary hover:bg-blue-50 rounded" title="Unduh Rincian">
                      <FileText size={18} />
                   </button>
                </td>
              </tr>
            </tbody>
            <tfoot className="bg-gray-50 border-t border-border-color font-bold text-sm">
               <tr>
                  <td colSpan={2} className="p-4 text-right text-text-dark">Total Keseluruhan (Mei 2024):</td>
                  <td className="p-4 text-text-dark">Rp 37.400.000</td>
                  <td className="p-4 text-accent">Rp 1.870.000</td>
                  <td className="p-4 text-primary">Rp 35.530.000</td>
                  <td></td>
               </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
