import React from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function PoktanProdukPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-text-dark">Manajemen Produk & Stok</h1>
        <Link href="/admin/poktan/produk/tambah" className="bg-primary hover:bg-green-700 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors">
          <Plus size={18} />
          Tambah Produk Baru
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-border-color overflow-hidden">
        <div className="p-4 border-b border-border-color bg-gray-50 font-semibold text-text-dark">
          Daftar Komoditas
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-border-color text-sm text-gray-600">
                <th className="p-4 font-medium">Produk</th>
                <th className="p-4 font-medium">Stok</th>
                <th className="p-4 font-medium">Harga</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-md overflow-hidden">
                     {/* Placeholder for image */}
                  </div>
                  <div>
                    <p className="font-medium text-text-dark">Beras Mentik Wangi</p>
                    <p className="text-xs text-gray-500">Organik - Panen: 12 Mei</p>
                  </div>
                </td>
                <td className="p-4 text-text-dark">250 Kg</td>
                <td className="p-4 text-text-dark">Rp 15.000 / Kg</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">Aktif</span>
                </td>
                <td className="p-4 text-right space-x-2">
                   <button className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16}/></button>
                   <button className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16}/></button>
                </td>
              </tr>
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-md overflow-hidden"></div>
                  <div>
                    <p className="font-medium text-text-dark">Sayur Sawi Hijau</p>
                    <p className="text-xs text-gray-500">Semi-Organik - Panen: Hari ini</p>
                  </div>
                </td>
                <td className="p-4 text-text-dark">0 Ikat</td>
                <td className="p-4 text-text-dark">Rp 5.000 / Ikat</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">Habis</span>
                </td>
                <td className="p-4 text-right space-x-2">
                   <button className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16}/></button>
                   <button className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16}/></button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-md overflow-hidden"></div>
                  <div>
                    <p className="font-medium text-text-dark">Bawang Merah Super</p>
                    <p className="text-xs text-gray-500">Non-Organik - Panen: 10 Mei</p>
                  </div>
                </td>
                <td className="p-4 text-text-dark">50 Kg</td>
                <td className="p-4 text-text-dark">Rp 35.000 / Kg</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">Menunggu Validasi</span>
                </td>
                <td className="p-4 text-right space-x-2">
                   <button className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16}/></button>
                   <button className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16}/></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
