import React from 'react';
import Link from 'next/link';
import { Home, CheckSquare, ShoppingCart, Users, DollarSign, LayoutDashboard } from 'lucide-react';

const SuperSidebar = () => {
  return (
    <div className="w-64 bg-secondary text-white min-h-screen flex flex-col">
      <div className="p-4 text-center font-bold text-xl border-b border-white/20">
        Super Admin<br/>Gapoktan
      </div>
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <Link href="/admin/super" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <Home size={20} />
          <span>Pusat Kontrol</span>
        </Link>
        <Link href="/admin/super/validasi" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <CheckSquare size={20} />
          <span>Validasi Produk</span>
        </Link>
        <Link href="/admin/super/pesanan" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <ShoppingCart size={20} />
          <span>Pesanan & Logistik</span>
        </Link>
        <Link href="/admin/super/anggota" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <Users size={20} />
          <span>Manajemen Anggota</span>
        </Link>
        <Link href="/admin/super/keuangan" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <DollarSign size={20} />
          <span>Keuangan & Bagi Hasil</span>
        </Link>
        <Link href="/admin/super/konten" className="flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition-colors">
          <LayoutDashboard size={20} />
          <span>Kelola Konten</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-white/20 text-sm opacity-80">
        Masuk sebagai:<br/>
        <b>Admin Pusat Gapoktan</b>
      </div>
    </div>
  );
};

export default SuperSidebar;
