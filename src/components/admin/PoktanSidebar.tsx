import React from 'react';
import Link from 'next/link';
import { Home, Package, FileText, Camera } from 'lucide-react';

const PoktanSidebar = () => {
  return (
    <div className="w-64 bg-secondary text-white min-h-screen flex flex-col">
      <div className="p-4 text-center font-bold text-xl border-b border-white/20">
        Admin Poktan
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <Link href="/admin/poktan" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <Home size={20} />
          <span>Ringkasan</span>
        </Link>
        <Link href="/admin/poktan/produk" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <Package size={20} />
          <span>Manajemen Produk</span>
        </Link>
        <Link href="/admin/poktan/laporan" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <FileText size={20} />
          <span>Laporan Penjualan</span>
        </Link>
        <Link href="/admin/poktan/berita" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <Camera size={20} />
          <span>Galeri & Berita</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-white/20 text-sm opacity-80">
        Masuk sebagai:<br/>
        <b>Poktan Tani Maju</b>
      </div>
    </div>
  );
};

export default PoktanSidebar;
