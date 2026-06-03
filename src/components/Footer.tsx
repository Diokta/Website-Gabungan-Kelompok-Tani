import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-light pt-12 pb-8 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Gapoktan Sejahtera</h3>
          <p className="mb-4 text-sm opacity-90">
            Mewujudkan pertanian maju, mandiri, dan modern melalui pemberdayaan kelompok tani yang sejahtera.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-accent transition-colors">Beranda</Link></li>
            <li><Link href="/tentang" className="hover:text-accent transition-colors">Tentang Kami</Link></li>
            <li><Link href="/toko" className="hover:text-accent transition-colors">Toko Tani</Link></li>
            <li><Link href="/berita" className="hover:text-accent transition-colors">Berita & Kegiatan</Link></li>
            <li><Link href="/laporan" className="hover:text-accent transition-colors">Laporan Penjualan</Link></li>
            <li><Link href="/kontak" className="hover:text-accent transition-colors">Hubungi Kami</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4">Kontak Kami</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li>📍 Jl. Pertanian No. 123, Desa Makmur</li>
            <li>📞 +62 812-3456-7890</li>
            <li>✉️ info@gapoktansejahtera.id</li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-border-light/20 text-center text-sm opacity-75">
        &copy; {new Date().getFullYear()} Gapoktan Sejahtera. Hak Cipta Dilindungi.
      </div>
    </footer>
  );
}
