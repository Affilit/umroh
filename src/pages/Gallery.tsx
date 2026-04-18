import { motion } from 'motion/react';
import { useState } from 'react';
import { Camera, Play, Maximize2 } from 'lucide-react';

const galleryItems = [
  { id: 1, type: 'image', url: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=800&auto=format&fit=crop', category: 'Ibadah', title: 'Manasik Umrah' },
  { id: 2, type: 'image', url: 'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=800&auto=format&fit=crop', category: 'Lokasi', title: 'Masjid Nabawi' },
  { id: 3, type: 'image', url: 'https://images.unsplash.com/photo-1564769625905-50e9363df19a?q=80&w=800&auto=format&fit=crop', category: 'Ibadah', title: 'Jamaah di Arafah' },
  { id: 4, type: 'image', url: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=800&auto=format&fit=crop', category: 'Wisata', title: 'Turki Religi' },
  { id: 5, type: 'image', url: 'https://images.unsplash.com/photo-1541432901042-26114ec042a2?q=80&w=800&auto=format&fit=crop', category: 'Fasilitas', title: 'Hotel Bintang 5' },
  { id: 6, type: 'image', url: 'https://images.unsplash.com/photo-1518005020250-675f0402947a?q=80&w=800&auto=format&fit=crop', category: 'Ibadah', title: 'Thawaf Jamaah' },
  { id: 7, type: 'image', url: 'https://images.unsplash.com/photo-1489447068241-b3490214e879?q=80&w=800&auto=format&fit=crop', category: 'Fasilitas', title: 'Kantin VIP' },
  { id: 8, type: 'image', url: 'https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?q=80&w=800&auto=format&fit=crop', category: 'Lokasi', title: 'Jabal Rahmah' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('Semua');

  const filteredItems = filter === 'Semua' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-gold font-bold text-xs uppercase tracking-[0.3em] mb-4 block"
          >
            Momen Berharga Kami
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif font-bold text-brand-green mb-6"
          >
            Galeri <span className="text-brand-gold italic">Kegiatan</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-gray-500 font-light"
          >
            Kumpulan dokumentasi perjalanan ibadah dan kebahagiaan para jamaah Nurul Iman Travel di berbagai penjuru dunia.
          </motion.p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {['Semua', 'Ibadah', 'Fasilitas', 'Wisata', 'Lokasi'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => setFilter(cat)}
              className={`text-sm font-serif font-bold tracking-widest uppercase transition-all relative pb-2 ${
                filter === cat ? 'text-brand-gold' : 'text-gray-400 hover:text-brand-green'
              }`}
            >
              {cat}
              {filter === cat && (
                <motion.div 
                  layoutId="activeFilter"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold"
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredItems.map((item) => (
            <motion.div 
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="group relative aspect-square rounded-3xl overflow-hidden luxury-shadow border border-brand-gold/5"
            >
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-brand-green/80 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold mb-3">
                  <Maximize2 size={24} />
                </div>
                <h3 className="text-white font-serif text-xl font-bold">{item.title}</h3>
                <span className="text-brand-gold text-[10px] uppercase tracking-widest font-bold mt-1">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter / Follow */}
        <section className="mt-32 rounded-[3.5rem] bg-brand-green p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
             <div className="grid grid-cols-6 h-full gap-4 opacity-10">
               {[...Array(6)].map((_, i) => (
                 <div key={i} className="border-r border-white/50 h-full"></div>
               ))}
             </div>
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <Camera className="text-brand-gold mx-auto mb-8" size={60} />
            <h2 className="text-white font-serif text-4xl font-bold mb-6">Ingin Melihat Lebih Banyak?</h2>
            <p className="text-gray-300 font-light mb-10 text-lg leading-relaxed">
              Ikuti media sosial kami untuk mendapatkan update kegiatan harian jamaah di tanah suci dan informasi promo keberangkatan terbaru.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="bg-white text-brand-green px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-brand-gold hover:text-white transition-all flex items-center gap-3">
                <Play size={16} /> YouTube Channel
              </a>
              <a href="#" className="gold-gradient text-white px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase luxury-shadow">
                Instagram Feed
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
