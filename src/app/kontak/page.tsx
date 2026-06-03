import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Kontak() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-light pb-16">
      {/* Header Halaman */}
      <section className="bg-primary text-text-light py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Hubungi Kami</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Punya pertanyaan seputar produk atau ingin menjalin kerjasama? Kami siap membantu.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Informasi Kontak */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-6">Informasi Kontak</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Silakan hubungi kami melalui kontak di bawah ini atau kunjungi sekretariat kami pada jam kerja operasional.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-border-light space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-text-dark">Alamat Sekretariat</h4>
                <p className="text-gray-600 mt-1">Jl. Pertanian Raya No. 123, Desa Makmur Sejahtera,<br />Kecamatan Subur, Kabupaten Panen 12345</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-secondary/10 p-3 rounded-full text-secondary">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-text-dark">Nomor Telepon / WhatsApp</h4>
                <p className="text-gray-600 mt-1">+62 812-3456-7890 (Admin Penjualan)</p>
                <p className="text-gray-600">+62 898-7654-3210 (Admin Organisasi)</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-accent/10 p-3 rounded-full text-accent">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-text-dark">Email</h4>
                <p className="text-gray-600 mt-1">info@gapoktansejahtera.id</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gray-100 p-3 rounded-full text-gray-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-text-dark">Jam Operasional</h4>
                <p className="text-gray-600 mt-1">Senin - Jumat: 08:00 - 16:00 WIB</p>
                <p className="text-gray-600">Sabtu: 08:00 - 13:00 WIB</p>
                <p className="text-gray-500 text-sm mt-1">Minggu & Hari Libur Nasional: Tutup</p>
              </div>
            </div>
          </div>
        </div>

        {/* Formulir Pesan */}
        <div>
          <div className="bg-white p-8 rounded-xl shadow-lg border border-border-light">
            <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan Langsung</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full p-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Masukkan nama Anda"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">No. WhatsApp *</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full p-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Contoh: 0812..."
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subjek *</label>
                <select
                  id="subject"
                  className="w-full p-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                  required
                >
                  <option value="">Pilih keperluan...</option>
                  <option value="pembelian">Informasi Pembelian / Pesanan</option>
                  <option value="kerjasama">Peluang Kerjasama B2B</option>
                  <option value="kunjungan">Kunjungan Studi / Edukasi</option>
                  <option value="lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan *</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full p-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  placeholder="Tuliskan pesan Anda di sini..."
                  required
                ></textarea>
              </div>

              <button
                type="button"
                className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" /> Kirim Pesan via WhatsApp
              </button>
              <p className="text-xs text-center text-gray-500 mt-2">
                Tombol ini akan mengarahkan Anda ke aplikasi WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Peta Lokasi */}
      <div className="container mx-auto px-4 mt-16">
        <h3 className="text-2xl font-bold text-primary mb-6 text-center">Lokasi Kami</h3>
        <div className="bg-gray-200 w-full h-[400px] rounded-2xl overflow-hidden relative shadow-md border border-border-light">
          {/* Placeholder for Google Maps Embed */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-300 text-gray-600">
            <MapPin className="w-12 h-12 mb-2 text-gray-400" />
            <span className="font-bold text-lg">Peta Lokasi Google Maps (Embedded)</span>
            <span className="text-sm mt-1">Koordinat: -7.123456, 110.123456</span>
          </div>
        </div>
      </div>
    </div>
  );
}
