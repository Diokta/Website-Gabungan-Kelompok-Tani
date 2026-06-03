import { Search, Filter, ShoppingCart } from 'lucide-react';

export default function TokoTani() {
  const products = [
    { id: 1, name: 'Beras Organik Mentik Wangi', price: 'Rp 15.000', unit: '/kg', category: 'Beras', poktan: 'Poktan Sri Rejeki', badge: 'Terlaris', image: null },
    { id: 2, name: 'Sayur Sawi Hijau Segar', price: 'Rp 5.000', unit: '/ikat', category: 'Sayur', poktan: 'Poktan Tani Maju', badge: 'Baru Panen', image: null },
    { id: 3, name: 'Pupuk Kompos Organik', price: 'Rp 25.000', unit: '/karung', category: 'Pupuk', poktan: 'Poktan Bina Warga', badge: 'Organik', image: null },
    { id: 4, name: 'Tomat Merah Super', price: 'Rp 12.000', unit: '/kg', category: 'Buah', poktan: 'Poktan Sumber Makmur', badge: null, image: null },
    { id: 5, name: 'Beras Merah Premium', price: 'Rp 18.000', unit: '/kg', category: 'Beras', poktan: 'Poktan Harapan Jaya', badge: null, image: null },
    { id: 6, name: 'Cabai Rawit Merah', price: 'Rp 40.000', unit: '/kg', category: 'Sayur', poktan: 'Poktan Tani Maju', badge: 'Stok Terbatas', image: null },
    { id: 7, name: 'Bibit Pohon Mangga', price: 'Rp 35.000', unit: '/polybag', category: 'Bibit', poktan: 'Poktan Karya Tani', badge: null, image: null },
    { id: 8, name: 'Bawang Merah Lokal', price: 'Rp 30.000', unit: '/kg', category: 'Sayur', poktan: 'Poktan Sri Rejeki', badge: null, image: null },
  ];

  const categories = ['Semua Kategori', 'Beras', 'Sayur Segar', 'Buah', 'Bibit', 'Pupuk Organik'];

  return (
    <div className="flex flex-col min-h-screen bg-bg-light pb-16">
      {/* Header Halaman */}
      <section className="bg-primary text-text-light py-12 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Toko Tani Digital</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Dukung petani lokal dengan membeli hasil bumi segar langsung dari kebunnya.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filter */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-border-light">
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-text-dark">
              <Filter className="w-5 h-5 text-secondary" /> Filter Produk
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Kategori</h3>
                <ul className="space-y-2">
                  {categories.map((cat, index) => (
                    <li key={index}>
                      <label className="flex items-center gap-2 cursor-pointer text-gray-600 hover:text-primary">
                        <input type="radio" name="category" className="accent-primary" defaultChecked={index === 0} />
                        <span className={index === 0 ? "font-bold text-primary" : ""}>{cat}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border-light">
                <h3 className="font-semibold text-gray-700 mb-2">Rentang Harga</h3>
                <div className="flex items-center gap-2">
                  <input type="number" placeholder="Min" className="w-full p-2 border border-border-light rounded-md text-sm focus:outline-none focus:border-primary" />
                  <span className="text-gray-400">-</span>
                  <input type="number" placeholder="Max" className="w-full p-2 border border-border-light rounded-md text-sm focus:outline-none focus:border-primary" />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Konten Utama Katalog */}
        <div className="flex-grow">
          {/* Bar Pencarian */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-border-light mb-8 flex gap-4">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Cari beras, sayur, buah..."
                className="w-full pl-10 pr-4 py-2 border border-border-light rounded-lg focus:outline-none focus:border-primary"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
            </div>
            <button className="bg-secondary hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors whitespace-nowrap">
              Cari
            </button>
          </div>

          {/* Grid Produk */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-border-light flex flex-col group">
                <div className="h-48 bg-gray-200 relative overflow-hidden">
                  {product.badge && (
                    <span className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded z-10">
                      {product.badge}
                    </span>
                  )}
                  {/* Placeholder for product image */}
                  <div className="w-full h-full flex items-center justify-center text-gray-400 group-hover:scale-105 transition-transform duration-300">
                    [Gambar {product.name}]
                  </div>
                </div>
                <div className="p-4 flex-grow flex flex-col">
                  <div className="text-xs text-secondary font-semibold mb-1">{product.category}</div>
                  <h3 className="font-bold text-lg mb-1 leading-tight text-text-dark group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-3 flex items-center gap-1">
                    🌾 {product.poktan}
                  </p>

                  <div className="mt-auto pt-4 border-t border-border-light/50 flex items-center justify-between">
                    <div>
                      <p className="text-accent font-bold text-lg leading-none">{product.price}</p>
                      <span className="text-xs text-gray-500">{product.unit}</span>
                    </div>
                    <button className="bg-primary/10 hover:bg-primary text-primary hover:text-white p-2 rounded-lg transition-colors" title="Tambah ke Keranjang">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center gap-2">
            <button className="px-4 py-2 border border-border-light rounded-lg text-gray-600 hover:bg-gray-50" disabled>&laquo; Prev</button>
            <button className="px-4 py-2 bg-primary text-white rounded-lg font-medium">1</button>
            <button className="px-4 py-2 border border-border-light rounded-lg text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-4 py-2 border border-border-light rounded-lg text-gray-600 hover:bg-gray-50">3</button>
            <button className="px-4 py-2 border border-border-light rounded-lg text-gray-600 hover:bg-gray-50">Next &raquo;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
