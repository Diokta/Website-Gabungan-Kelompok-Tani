import React from 'react';
import { Printer, ChevronDown } from 'lucide-react';

export default function SuperPesananPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-text-dark">Manajemen Pesanan & Logistik</h1>

      <div className="bg-white rounded-lg shadow-sm border border-border-color overflow-hidden">
        <div className="p-4 border-b border-border-color flex gap-2">
           <button className="px-4 py-2 text-sm font-medium border-b-2 border-primary text-primary">Semua Pesanan</button>
           <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">Menunggu Pembayaran</button>
           <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">Diproses</button>
           <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">Selesai</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-border-color text-sm text-gray-600">
                <th className="p-4 font-medium">ID Pesanan</th>
                <th className="p-4 font-medium">Pembeli & Alamat</th>
                <th className="p-4 font-medium">Total Bayar</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 font-medium text-secondary">#ORD-2024-051</td>
                <td className="p-4">
                   <p className="font-medium text-text-dark">Budi Santoso</p>
                   <p className="text-xs text-gray-500 truncate w-48">Jl. Merdeka No 45, Kota Sejahtera</p>
                </td>
                <td className="p-4">
                   <p className="font-medium text-text-dark">Rp 150.000</p>
                   <p className="text-xs text-gray-500">Transfer Bank</p>
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">Menunggu Pembayaran</span>
                </td>
                <td className="p-4 text-right space-y-2 sm:space-y-0 sm:space-x-2 flex flex-col sm:flex-row justify-end items-center">
                   <button className="flex items-center gap-1 px-3 py-1.5 border border-border-color hover:bg-gray-50 text-gray-700 rounded-md transition-colors text-xs font-medium">
                      Detail
                   </button>
                   <button className="flex items-center gap-1 px-3 py-1.5 bg-primary text-white hover:bg-green-700 rounded-md transition-colors text-xs font-medium">
                      Terima Pembayaran
                   </button>
                </td>
              </tr>
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 font-medium text-secondary">#ORD-2024-050</td>
                <td className="p-4">
                   <p className="font-medium text-text-dark">Siti Aminah</p>
                   <p className="text-xs text-gray-500 truncate w-48">Perum Indah Blok B2, Desa Makmur</p>
                </td>
                <td className="p-4">
                   <p className="font-medium text-text-dark">Rp 45.000</p>
                   <p className="text-xs text-gray-500">COD (Lokal)</p>
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">Kemas Produk</span>
                </td>
                <td className="p-4 text-right space-y-2 sm:space-y-0 sm:space-x-2 flex flex-col sm:flex-row justify-end items-center">
                   <button className="flex items-center gap-1 px-3 py-1.5 border border-secondary text-secondary hover:bg-blue-50 rounded-md transition-colors text-xs font-medium">
                      <Printer size={14} /> Cetak Label
                   </button>
                   <button className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-white hover:bg-blue-700 rounded-md transition-colors text-xs font-medium">
                      Input Resi <ChevronDown size={14} />
                   </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-medium text-secondary">#ORD-2024-049</td>
                <td className="p-4">
                   <p className="font-medium text-text-dark">Ahmad Dahlan</p>
                   <p className="text-xs text-gray-500 truncate w-48">Jl. Sudirman 10</p>
                </td>
                <td className="p-4">
                   <p className="font-medium text-text-dark">Rp 200.000</p>
                   <p className="text-xs text-gray-500">E-Wallet</p>
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">Selesai</span>
                </td>
                <td className="p-4 text-right">
                   <button className="flex items-center gap-1 px-3 py-1.5 border border-border-color hover:bg-gray-50 text-gray-700 rounded-md transition-colors text-xs font-medium ml-auto">
                      Detail
                   </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
