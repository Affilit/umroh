import { motion } from 'motion/react';
import { TravelPackage } from '../types';
import { Star, Check, ArrowRight } from 'lucide-react';

const allPackages: TravelPackage[] = [
  {
    id: '1',
    title: 'Umrah Premium Bintang 5',
    type: 'Umrah',
    price: 'Rp 38.500.000',
    duration: '9 Hari',
    description: 'Fasilitas hotel bintang 5 persis di depan masjid Nabawi dan Masjidil Haram.',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=800&auto=format&fit=crop',
    features: ['Pesawat Saudi Airlines', 'Hotel Hilton Suite', 'Makan 3x Full Buffet'],
  },
  {
    id: '2',
    title: 'Umrah Hemat - Keberangkatan Rutin',
    type: 'Umrah',
    price: 'Rp 26.500.000',
    duration: '9 Hari',
    description: 'Solusi beribadah nyaman dengan harga terjangkau bagi keluarga Anda.',
    image: 'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=800&auto=format&fit=crop',
    features: ['Transit Flight', 'Hotel Jarak 300m', 'City Tour Mekkah'],
  },
  {
    id: '3',
    title: 'Haji Furoda VIP',
    type: 'Haji',
    price: '$ 18.500',
    duration: '21 Hari',
    description: 'Ibadah Haji tanpa antre tahunan, langsung berangkat dengan fasilitas VIP.',
    image: 'https://images.unsplash.com/photo-1564769625905-50e9363df19a?q=80&w=800&auto=format&fit=crop',
    features: ['Visa Resmi Furoda', 'Tenda Maktab 1', 'Bimbingan Asatidzah'],
  },
  {
    id: '4',
    title: 'Wisata Religi Turki 4 City',
    type: 'Wisata Religi',
    price: 'Rp 24.500.000',
    duration: '10 Hari',
    description: 'Jelajahi keindahan sejarah Islam di Istanbul, Bursa, Kusadasi, dan Pamukkale.',
    image: 'https://images.unsplash.com/photo-1541432901042-26114ec042a2?q=80&w=800&auto=format&fit=crop',
    features: ['Tiket PP AirAsia', 'Hotel Bintang 4', 'Tour Guide Lokal'],
  },
  {
    id: '5',
    title: 'Umrah Plus Turki Winter',
    type: 'Umrah',
    price: 'Rp 42.000.000',
    duration: '12 Hari',
    description: 'Ibadah Umrah sekaligus menikmati indahnya musim dingin di Cappadocia.',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=800&auto=format&fit=crop',
    features: ['Domestic Turkish Flight', 'Cave Hotel Cappadocia', 'Hot Air Balloon Opt'],
  },
  {
    id: '6',
    title: 'Haji Plus (Antre Kemenag)',
    type: 'Haji',
    price: 'Rp 165.000.000',
    duration: '25 Hari',
    description: 'Pendaftaran Haji Plus resmi Kemenag dengan masa tunggu lebih singkat.',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=800&auto=format&fit=crop',
    features: ['Resmi Kemenag', 'Asuransi Perjalanan', 'Bimbingan Manasik'],
  }
];

export default function Packages() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-gold font-bold text-xs uppercase tracking-[0.3em] mb-4 block"
          >
            Pilih Perjalanan Ibadah Anda
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif font-bold text-brand-green mb-6"
          >
            Paket Perjalanan <span className="text-brand-gold italic">Religi</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-gray-500 font-light"
          >
            Kami menyediakan berbagai pilihan paket Umrah, Haji, dan Wisata Religi yang dapat disesuaikan dengan kebutuhan dan kenyamanan Anda.
          </motion.p>
        </div>

        {/* Filter Bar (Simplified) */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['Semua', 'Umrah', 'Haji', 'Wisata Religi'].map((cat) => (
            <button key={cat} className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${cat === 'Semua' ? 'bg-brand-green text-white shadow-lg' : 'bg-white text-brand-green border border-brand-green/10 hover:border-brand-gold'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allPackages.map((pkg, i) => (
            <motion.div 
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden luxury-shadow border border-brand-gold/5"
            >
              <div className="relative h-72 overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-6 left-6 bg-brand-green/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-widest">
                  {pkg.type}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-brand-gold font-bold text-xs uppercase tracking-widest">{pkg.duration}</span>
                  <span className="w-1 h-1 bg-brand-gold rounded-full"></span>
                  <span className="text-gray-400 text-xs font-medium uppercase tracking-tighter">Bintang 5</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-brand-green mb-4 group-hover:text-brand-gold transition-colors">{pkg.title}</h3>
                
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-500 font-light">
                      <Check size={16} className="text-brand-gold shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase font-medium">Mulai Dari</span>
                    <span className="text-2xl font-bold text-brand-green font-serif">{pkg.price}</span>
                  </div>
                  <button className="gold-gradient text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-brand-gold/20 hover:scale-105 transition-transform">
                    Detail
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
