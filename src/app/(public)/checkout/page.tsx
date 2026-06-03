import Link from 'next/link';

export default function Checkout() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-light pt-8 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-text-dark mb-8">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Formulir Checkout */}
          <div className="flex-grow space-y-6">

            {/* 1. Alamat Pengiriman */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light">
              <h2 className="text-xl font-bold text-primary mb-4 border-b border-border-light pb-2">1. Alamat Pengiriman</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Penerima</label>
                    <input type="text" className="w-full p-2 border border-border-light rounded-md focus:outline-none focus:border-primary" placeholder="Budi Santoso" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon (WA)</label>
                    <input type="tel" className="w-full p-2 border border-border-light rounded-md focus:outline-none focus:border-primary" placeholder="081234567890" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Alamat Lengkap</label>
                  <textarea rows={3} className="w-full p-2 border border-border-light rounded-md focus:outline-none focus:border-primary" placeholder="Jl. Merdeka No. 10, RT 01/RW 02, Desa..."></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Kecamatan</label>
                    <select className="w-full p-2 border border-border-light rounded-md focus:outline-none focus:border-primary bg-white">
                      <option>Pilih Kecamatan...</option>
                      <option>Kecamatan Subur</option>
                      <option>Kecamatan Makmur</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Kode Pos</label>
                    <input type="text" className="w-full p-2 border border-border-light rounded-md focus:outline-none focus:border-primary" placeholder="12345" />
                  </div>
                </div>
              </form>
            </div>

            {/* 2. Metode Pengiriman */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light">
              <h2 className="text-xl font-bold text-primary mb-4 border-b border-border-light pb-2">2. Metode Pengiriman</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 border border-primary rounded-lg cursor-pointer bg-primary/5">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" className="accent-primary" defaultChecked />
                    <div>
                      <div className="font-semibold text-text-dark">Ojek Desa (Lokal)</div>
                      <div className="text-xs text-gray-500">Pengiriman langsung oleh kurir Gapoktan</div>
                    </div>
                  </div>
                  <div className="font-bold">Rp 10.000</div>
                </label>
                <label className="flex items-center justify-between p-3 border border-border-light rounded-lg cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" className="accent-primary" />
                    <div>
                      <div className="font-semibold text-text-dark">Ambil Sendiri (Pick-up)</div>
                      <div className="text-xs text-gray-500">Ambil pesanan di Sekretariat Gapoktan</div>
                    </div>
                  </div>
                  <div className="font-bold text-green-600">Gratis</div>
                </label>
              </div>
            </div>

            {/* 3. Metode Pembayaran */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light">
              <h2 className="text-xl font-bold text-primary mb-4 border-b border-border-light pb-2">3. Metode Pembayaran</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border border-border-light rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" className="accent-primary" defaultChecked />
                  <div>
                    <div className="font-semibold text-text-dark">Transfer Bank</div>
                    <div className="text-xs text-gray-500">BCA, Mandiri, BRI</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 border border-border-light rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" className="accent-primary" />
                  <div>
                    <div className="font-semibold text-text-dark">E-Wallet</div>
                    <div className="text-xs text-gray-500">Gopay, OVO, Dana</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 border border-border-light rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" className="accent-primary" />
                  <div>
                    <div className="font-semibold text-text-dark">Cash on Delivery (COD)</div>
                    <div className="text-xs text-gray-500">Bayar saat pesanan tiba (Hanya untuk pengiriman lokal)</div>
                  </div>
                </label>
              </div>
            </div>

          </div>

          {/* Ringkasan Pesanan (Sidebar) */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light sticky top-24">
              <h2 className="text-xl font-bold text-text-dark mb-4">Detail Pesanan</h2>

              {/* Item List (Simplified) */}
              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto pr-2">
                <div className="flex justify-between text-sm">
                  <div className="text-gray-700">2x Beras Organik Mentik Wangi</div>
                  <div className="font-medium">Rp 30.000</div>
                </div>
                <div className="flex justify-between text-sm">
                  <div className="text-gray-700">3x Sayur Sawi Hijau Segar</div>
                  <div className="font-medium">Rp 15.000</div>
                </div>
              </div>

              <div className="space-y-3 mb-6 pb-6 border-y border-border-light pt-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal Produk</span>
                  <span>Rp 45.000</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Biaya Pengiriman</span>
                  <span>Rp 10.000</span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-xl mb-6">
                <span>Total Tagihan</span>
                <span className="text-accent">Rp 55.000</span>
              </div>

              <button className="w-full bg-primary hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md mb-3">
                Buat Pesanan
              </button>
              <Link href="/keranjang" className="block text-center text-sm text-secondary hover:underline">
                Kembali ke Keranjang
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
