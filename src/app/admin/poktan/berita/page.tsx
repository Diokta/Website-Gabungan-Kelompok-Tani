import React from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

export default function PoktanBeritaPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-text-dark">Galeri & Berita Poktan</h1>

      <div className="bg-white rounded-lg shadow-sm border border-border-color p-6">
         <h2 className="text-lg font-semibold mb-4 text-text-dark">Unggah Kegiatan Baru</h2>
         <p className="text-sm text-gray-500 mb-6">Kirimkan foto gotong royong, panen, atau kegiatan kelompok untuk di-review oleh Admin Pusat sebelum tayang di Blog Gapoktan.</p>

         <form className="space-y-5">
            <div>
               <label className="block text-sm font-medium text-text-dark mb-1">Judul Kegiatan</label>
               <input type="text" className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary" placeholder="Misal: Panen Raya Padi Organik Poktan Tani Maju" />
            </div>

            <div>
               <label className="block text-sm font-medium text-text-dark mb-1">Kategori</label>
               <select className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary">
                  <option>Panen</option>
                  <option>Gotong Royong</option>
                  <option>Penyuluhan / Pelatihan</option>
                  <option>Lainnya</option>
               </select>
            </div>

            <div>
               <label className="block text-sm font-medium text-text-dark mb-1">Deskripsi Singkat</label>
               <textarea rows={4} className="w-full border border-border-color rounded-md px-3 py-2 outline-none focus:border-primary" placeholder="Ceritakan kegiatan yang dilakukan..."></textarea>
            </div>

            <div>
               <label className="block text-sm font-medium text-text-dark mb-1">Foto Dokumentasi</label>
               <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-primary transition-colors cursor-pointer bg-gray-50">
                  <div className="space-y-1 text-center">
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600 justify-center">
                      <span className="relative rounded-md font-medium text-primary hover:text-green-700 focus-within:outline-none">
                        <span>Upload foto</span>
                      </span>
                      <p className="pl-1">atau drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF max 5MB</p>
                  </div>
               </div>
            </div>

            <div className="pt-4 border-t border-border-color flex justify-end">
               <button type="button" className="bg-primary hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium flex items-center gap-2 transition-colors">
                  <Upload size={18} />
                  Kirim untuk Review
               </button>
            </div>
         </form>
      </div>
    </div>
  );
}
