import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-green text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-lg shadow-lg">
              <span className="text-brand-green font-serif text-2xl font-bold">NI</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-serif text-xl font-bold leading-none tracking-tight">Nurul Iman</span>
              <span className="text-brand-gold font-sans text-[10px] uppercase tracking-widest font-medium">Travel & Services</span>
            </div>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Melayani dengan setulus hati, membawa Anda menuju baitullah dengan pelayanan premium dan bimbingan ibadah yang sesuai sunnah.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-xl font-bold mb-6 text-brand-gold">Layanan Kami</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li><a href="/paket" className="hover:text-brand-gold transition-colors">Paket Umrah Reguler</a></li>
            <li><a href="/paket" className="hover:text-brand-gold transition-colors">Paket Umrah Plus</a></li>
            <li><a href="/paket" className="hover:text-brand-gold transition-colors">Haji Furoda & Khusus</a></li>
            <li><a href="/paket" className="hover:text-brand-gold transition-colors">Wisata Religi Mancanegara</a></li>
            <li><a href="/paket" className="hover:text-brand-gold transition-colors">Badal Umrah & Haji</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl font-bold mb-6 text-brand-gold">Bantuan</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li><a href="/tentang" className="hover:text-brand-gold transition-colors">Tentang Kami</a></li>
            <li><a href="/kontak" className="hover:text-brand-gold transition-colors">Syarat & Ketentuan</a></li>
            <li><a href="/kontak" className="hover:text-brand-gold transition-colors">Kebijakan Privasi</a></li>
            <li><a href="/kontak" className="hover:text-brand-gold transition-colors">Hubungi Kami</a></li>
            <li><a href="/galeri" className="hover:text-brand-gold transition-colors">Galeri Kegiatan</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl font-bold mb-6 text-brand-gold">Kontak Info</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-gold shrink-0 mt-1" />
              <span>Jl. Madinah No. 7, Kebayoran Baru, Jakarta Selatan, 12110</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-gold shrink-0" />
              <span>+62 123 4567 890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-gold shrink-0" />
              <span>info@nurulimantravel.co.id</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-gray-400">
          &copy; {currentYear} Nurul Iman Travel & Services. Hak Cipta Dilindungi.
        </p>
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-gray-500 font-medium">
          <span>KEMENAG PPIU NO. 123/2023</span>
          <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
          <span>HIMPU MEMBER</span>
        </div>
      </div>
    </footer>
  );
}
