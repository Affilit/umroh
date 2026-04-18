import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Paket', href: '/paket' },
    { name: 'Tentang', href: '/tentang' },
    { name: 'Galeri', href: '/galeri' },
    { name: 'Kontak', href: '/kontak' },
  ];

  const textColor = (isHome && !scrolled) ? 'text-white' : 'text-brand-green';

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-brand-cream/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-green flex items-center justify-center rounded-lg shadow-lg">
            <span className="text-brand-gold font-serif text-2xl font-bold">NI</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-serif text-xl font-bold leading-none tracking-tight transition-colors duration-500 ${textColor}`}>Nurul Iman</span>
            <span className="text-brand-gold font-sans text-[10px] uppercase tracking-widest font-medium">Travel & Services</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`font-sans text-sm font-medium hover:text-brand-gold transition-colors duration-500 relative group ${textColor}`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href="/kontak"
            className="bg-brand-green text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-brand-gold transition-colors shadow-lg shadow-brand-green/10"
          >
            Hubungi Kami
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden transition-colors duration-500 ${textColor}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>


      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-cream border-t border-brand-gold/10 p-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-brand-green font-serif text-2xl font-medium hover:text-brand-gold transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-6 border-t border-brand-gold/10 flex justify-center gap-6 text-brand-green/60">
                <Instagram size={20} />
                <Facebook size={20} />
                <Phone size={20} />
                <Mail size={20} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
