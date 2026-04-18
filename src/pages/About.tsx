import { motion } from 'motion/react';
import { Target, Eye, Award, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden luxury-shadow">
              <img 
                src="https://images.unsplash.com/photo-1564769625905-50e9363df19a?q=75&w=1000&auto=format&fit=crop" 
                alt="Tentang Kami" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-brand-gold p-8 rounded-3xl luxury-shadow max-w-[240px]">
              <p className="text-white font-serif text-4xl font-bold mb-1">14+</p>
              <p className="text-white/80 text-xs font-medium uppercase tracking-widest">Tahun Melayani Jamaah Indonesia</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-brand-gold font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Siapa Kami</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-green mb-8">Nurul Iman <br /><span className="text-brand-gold italic">Travel</span></h1>
            <p className="text-gray-600 font-light leading-relaxed mb-6">
              Berdiri sejak tahun 2010, Nurul Iman Travel telah menjadi salah satu penyelenggara perjalanan ibadah Umrah dan Haji terpercaya di Indonesia. Kami lahir dari niat tulus untuk membantu kaum muslimin melaksanakan ibadah ke tanah suci dengan bimbingan yang tepat dan fasilitas yang memadai.
            </p>
            <p className="text-gray-600 font-light leading-relaxed mb-10">
              Alhamdulillah, kepercayaan ribuan jamaah telah menjadi energi bagi kami untuk terus meningkatkan kualitas pelayanan, menghadirkan kemudahan, dan memastikan setiap langkah ibadah Anda menjadi kenangan yang berkah.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Berizin Resmi' },
                { label: 'Bimbingan Sunnah' },
                { label: 'Hotel Selektif' },
                { label: 'Layanan 24/7' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-gold" size={24} />
                  <span className="text-brand-green font-bold text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-brand-green py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 L100 50 L50 100 L0 50 Z" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-md p-12 rounded-[2rem] border border-white/10"
          >
            <div className="w-16 h-16 bg-brand-gold/20 flex items-center justify-center rounded-2xl mb-8">
              <Eye className="text-brand-gold" size={32} />
            </div>
            <h2 className="text-white font-serif text-4xl font-bold mb-6 italic text-brand-gold">Visi Kami</h2>
            <p className="text-gray-300 font-light leading-relaxed text-lg italic">
              "Menjadi penyelenggara perjalanan ibadah Umrah dan Haji terbaik di Indonesia yang mengutamakan kekhusyukan ibadah dan kemuliaan pelayanan kepada para tamu Allah."
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-md p-12 rounded-[2rem] border border-white/10"
          >
            <div className="w-16 h-16 bg-brand-gold/20 flex items-center justify-center rounded-2xl mb-8">
              <Target className="text-brand-gold" size={32} />
            </div>
            <h2 className="text-white font-serif text-4xl font-bold mb-6 italic text-brand-gold">Misi Kami</h2>
            <ul className="space-y-4 text-gray-300 font-light text-lg">
              <li className="flex gap-3">
                <span className="text-brand-gold font-serif font-bold">01.</span>
                Memberikan bimbingan ibadah yang intensif sesuai tuntunan Rasulullah ﷺ.
              </li>
              <li className="flex gap-3">
                <span className="text-brand-gold font-serif font-bold">02.</span>
                Menjamin kenyamanan jamaah melalui seleksi akomodasi dan transportasi prima.
              </li>
              <li className="flex gap-3">
                <span className="text-brand-gold font-serif font-bold">03.</span>
                Membangun transparansi dan integritas dalam setiap paket layanan.
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Team/Director */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <span className="text-brand-gold font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Keluarga Kami</span>
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-green mb-16">Dibalik Layanan Prima</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: 'Ust. H. Ahmad Fauzi', role: 'Pembimbing Ibadah Utama', img: 'https://picsum.photos/seed/man1/400/500' },
            { name: 'Dr. Siti Aminah', role: 'Direktur Operasional', img: 'https://picsum.photos/seed/woman1/400/500' },
            { name: 'H. Muhammad Ridwan', role: 'Founder & CEO', img: 'https://picsum.photos/seed/man2/400/500' },
          ].map((member, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 luxury-shadow relative">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-brand-green group-hover:text-brand-gold transition-colors">{member.name}</h3>
              <p className="text-xs text-brand-gold uppercase tracking-widest font-medium mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
