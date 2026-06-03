import Link from 'next/link';
import { Trash2, ArrowRight } from 'lucide-react';

export default function Keranjang() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-light pt-8 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-text-dark mb-8">Keranjang Belanja</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Daftar Item Keranjang */}
          <div className="flex-grow">
            <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
              <div className="hidden md:grid grid-cols-6 gap-4 p-4 border-b border-border-light bg-gray-50 text-sm font-semibold text-gray-600">
                <div className="col-span-3">Produk</div>
                <div className="text-center">Harga</div>
                <div className="text-center">Kuantitas</div>
                <div className="text-right">Total</div>
              </div>

              {/* Item 1 */}
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4 p-4 items-center border-b border-border-light">
                <div className="col-span-3 flex items-center gap-4">
                  <button className="text-red-400 hover:text-red-600 p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center text-xs text-gray-500">
                    [Gambar]
                  </div>
                  <div>
                    <Link href="/toko/1" className="font-bold text-text-dark hover:text-primary">Beras Organik Mentik Wangi</Link>
                    <div className="text-sm text-gray-500 mt-1">Poktan Sri Rejeki</div>
                  </div>
                </div>
                <div className="text-gray-600 md:text-center text-sm md:text-base">
                  <span className="md:hidden font-semibold mr-2">Harga:</span>
                  Rp 15.000 /kg
                </div>
                <div className="flex justify-start md:justify-center">
                  <div className="flex border border-border-light rounded-lg overflow-hidden">
                    <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold">-</button>
                    <input type="number" defaultValue="2" className="w-12 text-center text-sm border-x border-border-light focus:outline-none" />
                    <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold">+</button>
                  </div>
                </div>
                <div className="font-bold text-accent md:text-right text-lg">
                  <span className="md:hidden font-semibold text-gray-700 mr-2 text-base">Total:</span>
                  Rp 30.000
                </div>
              </div>

               {/* Item 2 */}
               <div className="grid grid-cols-1 md:grid-cols-6 gap-4 p-4 items-center">
                <div className="col-span-3 flex items-center gap-4">
                  <button className="text-red-400 hover:text-red-600 p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center text-xs text-gray-500">
                    [Gambar]
                  </div>
                  <div>
                    <Link href="/toko/2" className="font-bold text-text-dark hover:text-primary">Sayur Sawi Hijau Segar</Link>
                    <div className="text-sm text-gray-500 mt-1">Poktan Tani Maju</div>
                  </div>
                </div>
                <div className="text-gray-600 md:text-center text-sm md:text-base">
                  <span className="md:hidden font-semibold mr-2">Harga:</span>
                  Rp 5.000 /ikat
                </div>
                <div className="flex justify-start md:justify-center">
                  <div className="flex border border-border-light rounded-lg overflow-hidden">
                    <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold">-</button>
                    <input type="number" defaultValue="3" className="w-12 text-center text-sm border-x border-border-light focus:outline-none" />
                    <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold">+</button>
                  </div>
                </div>
                <div className="font-bold text-accent md:text-right text-lg">
                  <span className="md:hidden font-semibold text-gray-700 mr-2 text-base">Total:</span>
                  Rp 15.000
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Link href="/toko" className="text-primary hover:underline font-medium inline-flex items-center gap-2">
                &larr; Lanjutkan Belanja
              </Link>
            </div>
          </div>

          {/* Ringkasan Belanja */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light sticky top-24">
              <h2 className="text-xl font-bold text-text-dark mb-4">Ringkasan Pesanan</h2>

              <div className="space-y-3 mb-6 pb-6 border-b border-border-light text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal (2 Item)</span>
                  <span>Rp 45.000</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimasi Pengiriman</span>
                  <span className="text-gray-400 italic">Dihitung saat checkout</span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span className="text-accent">Rp 45.000</span>
              </div>

              <Link href="/checkout" className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md">
                Lanjut Checkout <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
