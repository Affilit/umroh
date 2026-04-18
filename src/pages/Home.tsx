import { motion } from 'motion/react';
import { ShieldCheck, Users, Heart, Star, MapPin, ArrowRight } from 'lucide-react';
import { TravelPackage } from '../types';

const featuredPackages: TravelPackage[] = [
  {
    id: '1',
    title: 'Umrah Syawal - Berkah Lebaran',
    type: 'Umrah',
    price: 'Rp 28.500.000',
    duration: '9 Hari',
    description: 'Kesempatan istimewa berumrah di bulan Syawal dengan hotel bintang 5.',
    image: 'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=800&auto=format&fit=crop',
    features: ['Direct Flight', 'Hotel Bintang 5', 'Perlengkapan Lengkap'],
  },
  {
    id: '2',
    title: 'Haji Furoda - Langsung Berangkat',
    type: 'Haji',
    price: '$ 18.500',
    duration: '21 Hari',
    description: 'Haji tanpa antre dengan visa resmi Kerajaan Arab Saudi dan bimbingan eksklusif.',
    image: 'https://images.unsplash.com/photo-1564769625905-50e9363df19a?q=80&w=800&auto=format&fit=crop',
    features: ['Visa Furoda', 'Maktab VIP', 'Bimbingan Intensif'],
  },
  {
    id: '3',
    title: 'Wisata Religi - Turki & Jordan',
    type: 'Wisata Religi',
    price: 'Rp 32.000.000',
    duration: '12 Hari',
    description: 'Menelusuri jejak peradaban Islam di Turki dan Petra, Jordan.',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=800&auto=format&fit=crop',
    features: ['Tiket Internasional', 'Guide Profesional', 'Masakan Halal'],
  }
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=75&w=1920&auto=format&fit=crop"
            alt="Kaaba Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-green/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-cream/100"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block px-4 py-1.5 rounded-full border border-white/30 text-xs font-medium uppercase tracking-[0.2em] mb-6 backdrop-blur-sm"
          >
            Pelayanan Setulus Hati, Ibadah Sesuai Sunnah
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif font-bold leading-[0.9] mb-8 tracking-tight"
          >
            Langkah Suci <br /> Menuju <span className="text-brand-gold italic">Baitullah</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-10 font-light leading-relaxed"
          >
            Wujudkan impian ibadah Anda dengan kenyamanan premium dan bimbingan terpercaya bersama Nurul Iman Travel.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <a href="/paket" className="bg-brand-gold text-brand-green px-10 py-4 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-white transition-colors luxury-shadow">
              Lihat Paket Paket
            </a>
            <a href="/kontak" className="text-white flex items-center gap-2 font-medium hover:text-brand-gold transition-colors">
              Konsultasi Gratis <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-20 -mt-10 relative z-10 rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, label: 'Resmi Kemenag', detail: 'Izin PPIU No. 123/2023' },
              { icon: Users, label: '10,000+ Jamaah', detail: 'Telah terlayani sejak 2010' },
              { icon: Heart, label: 'Pelayanan Ibu', detail: 'Sangat mengutamakan adab' },
              { icon: Star, label: 'Bintang 5', detail: 'Rata-rata rating kepuasan' },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <feature.icon className="w-10 h-10 mx-auto mb-4 text-brand-gold" />
                <h3 className="font-serif text-lg font-bold text-brand-green">{feature.label}</h3>
                <p className="text-xs text-brand-gold italic">{feature.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24 bg-brand-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <span className="text-brand-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Pilihan Terbaik</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-green">Paket Unggulan Kami</h2>
          </div>
          <a href="/paket" className="text-brand-green font-bold text-sm underline underline-offset-8 hover:text-brand-gold transition-colors">
            Lihat Semua Paket
          </a>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPackages.map((pkg, i) => (
            <motion.div 
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="group bg-white rounded-2xl overflow-hidden luxury-shadow border border-brand-gold/5"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-brand-green/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest">
                  {pkg.type}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-brand-gold font-bold text-xs uppercase tracking-widest">{pkg.duration}</span>
                  <span className="w-1 h-1 bg-brand-gold rounded-full"></span>
                  <div className="flex text-brand-gold">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} fill="currentColor" />)}
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-brand-green mb-3 group-hover:text-brand-gold transition-colors">{pkg.title}</h3>
                <p className="text-gray-500 text-sm mb-6 font-light leading-relaxed">{pkg.description}</p>
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase font-medium">Mulai Dari</span>
                    <span className="text-xl font-bold text-brand-green font-serif">{pkg.price}</span>
                  </div>
                  <a href={`/paket/${pkg.id}`} className="w-10 h-10 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all">
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-green">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Siap Memulai Perjalanan Spiritual Anda?</h2>
          <p className="text-lg text-gray-300 mb-12 font-light">
            Dapatkan konsultasi gratis dan penawaran khusus untuk keberangkatan grup atau keluarga. Tim kami siap membantu Anda 24/7.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a href="https://wa.me/621234567890" className="gold-gradient text-white px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase luxury-shadow flex items-center justify-center gap-3">
              WhatsApp Kami Sekarang
            </a>
            <a href="/kontak" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-white/20 transition-all flex items-center justify-center">
              Hubungi Kantor
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
