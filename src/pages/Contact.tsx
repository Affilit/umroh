import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-gold font-bold text-xs uppercase tracking-[0.3em] mb-4 block"
          >
            Hubungi Kami
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif font-bold text-brand-green mb-6"
          >
            Konsultasi <span className="text-brand-gold italic">Ibadah</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-gray-500 font-light"
          >
            Pintu kami selalu terbuka untuk Anda. Silakan hubungi tim ahli kami untuk mendapatkan informasi lengkap mengenai paket perjalanan ibadah Anda.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl luxury-shadow border border-brand-green/5">
              <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green mb-6">
                <Phone size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-green mb-2">Telepon & WhatsApp</h3>
              <p className="text-gray-500 text-sm mb-4">Layanan konsultasi cepat via ponsel.</p>
              <p className="text-brand-gold font-bold">+62 123 4567 890</p>
              <p className="text-brand-gold font-bold">+62 812 9876 5432</p>
            </div>

            <div className="bg-white p-8 rounded-3xl luxury-shadow border border-brand-green/5">
              <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green mb-6">
                <Mail size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-green mb-2">Email</h3>
              <p className="text-gray-500 text-sm mb-4">Kirimkan penawaran atau pertanyaan resmi.</p>
              <p className="text-brand-gold font-bold">info@nurulimantravel.co.id</p>
              <p className="text-brand-gold font-bold">cs@nurulimantravel.co.id</p>
            </div>

            <div className="bg-white p-8 rounded-3xl luxury-shadow border border-brand-green/5">
              <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green mb-6">
                <Clock size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-green mb-2">Jam Operasional</h3>
              <p className="text-gray-500 text-sm mb-2">Senin - Jumat: 08.00 - 17.00</p>
              <p className="text-gray-500 text-sm">Sabtu: 08.00 - 13.00</p>
              <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mt-4 italic">Minggu & Tgl Merah Libur</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-brand-green p-10 md:p-16 rounded-[3rem] luxury-shadow relative overflow-hidden h-full">
              <div className="relative z-10 text-white">
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 italic">Formulir Pesan</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">Nama Lengkap</label>
                      <input type="text" className="w-full bg-white/5 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-gold transition-colors text-white" placeholder="Masukkan nama Anda" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">Nomor Telepon</label>
                      <input type="tel" className="w-full bg-white/5 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-gold transition-colors text-white" placeholder="0812..." />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">Tujuan Paket</label>
                    <select className="w-full bg-white/5 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-gold transition-colors text-white appearance-none">
                      <option className="bg-brand-green text-white">Pilih Paket</option>
                      <option className="bg-brand-green text-white">Umrah Reguler</option>
                      <option className="bg-brand-green text-white">Umrah Plus</option>
                      <option className="bg-brand-green text-white">Haji Proda</option>
                      <option className="bg-brand-green text-white">Wisata Religi</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">Pesan Anda</label>
                    <textarea className="w-full bg-white/5 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-gold transition-colors text-white h-40 resize-none" placeholder="Tuliskan detail pertanyaan Anda..."></textarea>
                  </div>
                  <button className="gold-gradient w-full py-5 rounded-full font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform luxury-shadow">
                    Kirim Pesan <Send size={18} />
                  </button>
                </form>
              </div>
              {/* Decorative circle */}
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-gold/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>

        {/* Maps Placeholder */}
        <section className="mt-24 rounded-[3.5rem] overflow-hidden luxury-shadow border-8 border-white h-[450px] group relative">
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center text-gray-400 font-serif italic">
            [Peta Lokasi Kantor]
          </div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15863.664426543118!2d106.804868!3d-6.230722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d3f3f3f3f%3A0x3f3f3f3f3f3f3f3f!2sKebayoran%20Baru%2C%20Jakarta%20Selatan!5e0!3m2!1sid!2sid!4v1234567890" 
            className="w-full h-full relative z-10 grayscale group-hover:grayscale-0 transition-all duration-700" 
            loading="lazy"
            title="Office Location"
          ></iframe>
          <div className="absolute bottom-10 left-10 z-20 bg-white/90 backdrop-blur-md p-6 rounded-3xl max-w-sm luxury-shadow border border-brand-gold/20">
            <h4 className="font-serif text-xl font-bold text-brand-green mb-3">Kantor Pusat Kami</h4>
            <div className="flex items-start gap-3 text-sm text-gray-600 font-light">
              <MapPin size={18} className="text-brand-gold mt-1 shrink-0" />
              <span>Jl. Madinah No. 7, Kebayoran Baru, Jakarta Selatan, 12110</span>
            </div>
            <a href="#" className="inline-block mt-4 text-brand-gold font-bold text-xs uppercase tracking-widest border-b border-brand-gold pb-1 hover:text-brand-green hover:border-brand-green transition-colors">
              Buka di Google Maps
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
