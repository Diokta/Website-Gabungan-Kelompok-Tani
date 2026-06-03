import Link from 'next/link';
import { ShoppingCart, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-primary text-text-light sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl flex items-center gap-2">
          <span>🌾 Gapoktan Sejahtera</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <Link href="/" className="hover:text-accent transition-colors">Beranda</Link>
          <Link href="/tentang" className="hover:text-accent transition-colors">Tentang Kami</Link>
          <Link href="/toko" className="hover:text-accent transition-colors">Toko Tani</Link>
          <Link href="/berita" className="hover:text-accent transition-colors">Berita</Link>
          <Link href="/laporan" className="hover:text-accent transition-colors">Laporan</Link>
          <Link href="/kontak" className="hover:text-accent transition-colors">Kontak</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-text-light hover:text-accent transition-colors hidden md:block text-sm font-medium">Akun Saya</Link>
          <Link href="/keranjang" className="relative text-text-light hover:text-accent transition-colors">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-accent text-text-light text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">0</span>
          </Link>
          <button className="md:hidden text-text-light">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
