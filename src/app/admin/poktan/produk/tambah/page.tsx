import React from 'react';
import { Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export default function TambahProdukPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
         <Link href="/admin/poktan/produk" className="p-2 bg-white rounded-md border border-border-color hover:bg-gray-50 text-gray-600 transition-colors">
            <ArrowLeft size={20} />
         </Link>
         <h1 className="text-2xl font-bold text-text-dark">Tambah Produk Baru</h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-border-color p-6">
         <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
               <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Nama Produk</label>
                  <input type="text" className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary" placeholder="Misal: Beras Mentik Wangi" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Kategori</label>
                  <select className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary">
                     <option>Beras</option>
                     <option>Sayur Segar</option>
                     <option>Buah</option>
                     <option>Bibit</option>
                     <option>Pupuk Organik</option>
                  </select>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
               <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Harga per Satuan (Rp)</label>
                  <input type="number" className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary" placeholder="Misal: 15000" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Jumlah Stok & Satuan</label>
                  <div className="flex gap-2">
                     <input type="number" className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary" placeholder="Misal: 100" />
                     <select className="border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary w-24">
                        <option>Kg</option>
                        <option>Ikat</option>
                        <option>Pcs</option>
                        <option>Karung</option>
                     </select>
                  </div>
               </div>
            </div>

            <div className="border-t border-border-color pt-5 mt-5">
               <h3 className="text-sm font-bold text-text-dark mb-4">Informasi Ketertelusuran (Traceability)</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                     <label className="block text-sm font-medium text-text-dark mb-1">Metode Tanam</label>
                     <select className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary">
                        <option>Organik</option>
                        <option>Semi-Organik</option>
                        <option>Non-Organik</option>
                     </select>
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-text-dark mb-1">Tanggal Panen</label>
                     <input type="date" className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary" />
                  </div>
               </div>
            </div>

            <div className="border-t border-border-color pt-5 mt-5">
               <label className="block text-sm font-medium text-text-dark mb-1">Foto Produk (Asli dari Lahan)</label>
               <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-primary transition-colors cursor-pointer bg-gray-50">
                  <div className="space-y-1 text-center">
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600 justify-center">
                      <span className="relative rounded-md font-medium text-primary hover:text-green-700 focus-within:outline-none">
                        <span>Upload foto asli</span>
                      </span>
                      <p className="pl-1">atau drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF max 5MB</p>
                  </div>
               </div>
            </div>

            <div className="pt-4 border-t border-border-color flex justify-end gap-3">
               <Link href="/admin/poktan/produk" className="px-6 py-2 rounded-md font-medium text-gray-600 hover:bg-gray-100 transition-colors border border-border-color">
                  Batal
               </Link>
               <button type="button" className="bg-primary hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium flex items-center gap-2 transition-colors">
                  <Save size={18} />
                  Simpan Produk
               </button>
            </div>
         </form>
      </div>
    </div>
  );
}
