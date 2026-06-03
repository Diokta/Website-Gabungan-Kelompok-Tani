import React from 'react';
import { Plus, Settings } from 'lucide-react';

export default function SuperAnggotaPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-text-dark">Manajemen Anggota Poktan</h1>
        <button className="bg-primary hover:bg-green-700 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors">
          <Plus size={18} />
          Tambah Akun Poktan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Poktan Card 1 */}
         <div className="bg-white rounded-lg shadow-sm border border-border-color p-5">
            <div className="flex justify-between items-start mb-4">
               <div>
                  <h3 className="text-lg font-bold text-text-dark">Poktan Tani Maju</h3>
                  <p className="text-sm text-gray-500">Dusun Karanganyar</p>
               </div>
               <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">Aktif</span>
            </div>

            <div className="space-y-2 mb-4 text-sm text-gray-600">
               <div className="flex justify-between border-b border-border-color pb-1">
                  <span>Ketua</span>
                  <span className="font-medium text-text-dark">Pak Budi</span>
               </div>
               <div className="flex justify-between border-b border-border-color pb-1">
                  <span>Komoditas Utama</span>
                  <span className="font-medium text-text-dark">Padi, Palawija</span>
               </div>
               <div className="flex justify-between pb-1">
                  <span>Username Admin</span>
                  <span className="font-medium text-text-dark">admin_tanimaju</span>
               </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-border-color">
               <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-secondary hover:bg-blue-50 rounded-md transition-colors">
                  <Settings size={16} /> Kelola Akses
               </button>
            </div>
         </div>

         {/* Poktan Card 2 */}
         <div className="bg-white rounded-lg shadow-sm border border-border-color p-5">
            <div className="flex justify-between items-start mb-4">
               <div>
                  <h3 className="text-lg font-bold text-text-dark">Poktan Sri Rejeki</h3>
                  <p className="text-sm text-gray-500">Desa Makmur Sejahtera</p>
               </div>
               <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">Aktif</span>
            </div>

            <div className="space-y-2 mb-4 text-sm text-gray-600">
               <div className="flex justify-between border-b border-border-color pb-1">
                  <span>Ketua</span>
                  <span className="font-medium text-text-dark">Pak Joko</span>
               </div>
               <div className="flex justify-between border-b border-border-color pb-1">
                  <span>Komoditas Utama</span>
                  <span className="font-medium text-text-dark">Hortikultura</span>
               </div>
               <div className="flex justify-between pb-1">
                  <span>Username Admin</span>
                  <span className="font-medium text-text-dark">admin_srirejeki</span>
               </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-border-color">
               <button className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-secondary hover:bg-blue-50 rounded-md transition-colors">
                  <Settings size={16} /> Kelola Akses
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
