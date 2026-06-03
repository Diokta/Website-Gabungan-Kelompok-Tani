import React from 'react';
import { Edit3, CheckCircle } from 'lucide-react';

export default function SuperKontenPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-text-dark">Kelola Konten Website</h1>
      <p className="text-sm text-gray-500">Edit informasi di halaman utama dan terbitkan berita resmi.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Halaman Beranda CMS Mock */}
         <div className="bg-white rounded-lg shadow-sm border border-border-color p-5">
            <div className="flex justify-between items-center mb-4 border-b border-border-color pb-3">
               <h2 className="text-lg font-semibold text-text-dark">Halaman Beranda</h2>
               <button className="text-sm flex items-center gap-1 text-secondary hover:text-blue-800">
                  <Edit3 size={16} /> Edit Mode
               </button>
            </div>
            <form className="space-y-4">
               <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Slogan (Hero Section)</label>
                  <input type="text" defaultValue="Mewujudkan pertanian maju, mandiri, dan modern" className="w-full border border-border-color rounded-md px-3 py-2 text-sm outline-none bg-gray-50 cursor-not-allowed" readOnly />
               </div>
               <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Foto Banner</label>
                  <div className="h-24 bg-gray-200 rounded-md border border-border-color flex items-center justify-center text-sm text-gray-500">
                     [Gambar Banner Saat Ini]
                  </div>
               </div>
               <button type="button" className="bg-gray-200 text-gray-500 px-4 py-2 rounded-md font-medium text-sm cursor-not-allowed">
                  Simpan Perubahan
               </button>
            </form>
         </div>

         {/* Berita Resmi CMS Mock */}
         <div className="bg-white rounded-lg shadow-sm border border-border-color p-5">
            <div className="flex justify-between items-center mb-4 border-b border-border-color pb-3">
               <h2 className="text-lg font-semibold text-text-dark">Terbitkan Berita / Pengumuman</h2>
            </div>
            <form className="space-y-4">
               <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Judul Berita</label>
                  <input type="text" className="w-full border border-border-color rounded-md px-3 py-2 text-sm outline-none focus:border-primary" placeholder="Masukkan judul pengumuman resmi" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Isi Konten</label>
                  <textarea rows={5} className="w-full border border-border-color rounded-md px-3 py-2 text-sm outline-none focus:border-primary" placeholder="Tuliskan isi berita di sini..."></textarea>
               </div>
               <div className="flex justify-end">
                  <button type="button" className="bg-primary hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors text-sm">
                     <CheckCircle size={16} /> Terbitkan Sekarang
                  </button>
               </div>
            </form>
         </div>
      </div>
    </div>
  );
}
