import React from 'react';
import { CheckCircle, XCircle, Edit } from 'lucide-react';

export default function SuperValidasiPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-text-dark">Validasi Produk (Approval Queue)</h1>
      <p className="text-sm text-gray-500">Periksa produk baru yang ditambahkan oleh Admin Poktan sebelum ditampilkan di halaman toko.</p>

      <div className="bg-white rounded-lg shadow-sm border border-border-color overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-border-color text-sm text-gray-600">
                <th className="p-4 font-medium">Produk & Detail</th>
                <th className="p-4 font-medium">Poktan Pengusul</th>
                <th className="p-4 font-medium">Harga Usulan</th>
                <th className="p-4 font-medium">Stok</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-border-color hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-md overflow-hidden"></div>
                  <div>
                    <p className="font-medium text-text-dark text-base">Jagung Manis</p>
                    <p className="text-xs text-gray-500 mt-1">Non-Organik | Panen: 15 Mei</p>
                  </div>
                </td>
                <td className="p-4">
                   <p className="font-medium text-text-dark">Poktan Harapan Jaya</p>
                   <p className="text-xs text-gray-500">Dusun Sukamaju</p>
                </td>
                <td className="p-4 font-medium text-text-dark">Rp 8.000 / Kg</td>
                <td className="p-4 text-text-dark">100 Kg</td>
                <td className="p-4 text-right">
                   <div className="flex justify-end gap-2">
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 hover:bg-green-200 rounded-md transition-colors font-medium">
                         <CheckCircle size={16} /> Approve
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-red-100 text-red-700 hover:bg-red-200 rounded-md transition-colors font-medium">
                         <XCircle size={16} /> Reject
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-md transition-colors font-medium">
                         <Edit size={16} /> Edit
                      </button>
                   </div>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-md overflow-hidden"></div>
                  <div>
                    <p className="font-medium text-text-dark text-base">Pupuk Kompos</p>
                    <p className="text-xs text-gray-500 mt-1">Organik | Buatan Sendiri</p>
                  </div>
                </td>
                <td className="p-4">
                   <p className="font-medium text-text-dark">Poktan Bina Warga</p>
                   <p className="text-xs text-gray-500">Desa Makmur</p>
                </td>
                <td className="p-4 font-medium text-text-dark">Rp 25.000 / Karung</td>
                <td className="p-4 text-text-dark">50 Karung</td>
                <td className="p-4 text-right">
                   <div className="flex justify-end gap-2">
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 hover:bg-green-200 rounded-md transition-colors font-medium">
                         <CheckCircle size={16} /> Approve
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-red-100 text-red-700 hover:bg-red-200 rounded-md transition-colors font-medium">
                         <XCircle size={16} /> Reject
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-md transition-colors font-medium">
                         <Edit size={16} /> Edit
                      </button>
                   </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
