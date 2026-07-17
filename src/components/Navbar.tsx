import { useState, useEffect } from 'react';
import { Menu, X, Shield, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certificates', id: 'certifications' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate scroll progress bar
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }

      // 2. Add header background styling after scrolling a bit
      setIsScrolled(window.scrollY > 20);

      // 3. Highlight current section in viewport
      const scrollPos = window.scrollY + 200; // offset for triggers
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80, // offset header height
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_30px_rgba(0,0,0,0.03)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-slate-200/40">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple origin-left"
          style={{ scaleX: scrollProgress }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('home')} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-brand-blue/5 border border-brand-blue/10 group-hover:border-brand-blue/35 transition-all">
            <Shield className="w-5 h-5 text-brand-blue absolute transition-transform group-hover:scale-0 duration-300" />
            <Terminal className="w-5 h-5 text-brand-blue scale-0 transition-transform group-hover:scale-100 duration-300" />
          </div>
          <span className="font-display font-bold text-lg tracking-wider text-slate-800 group-hover:text-brand-blue transition-colors">
            BHUMIKA<span className="text-brand-blue">.</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/60 p-1.5 rounded-full border border-slate-200/40 backdrop-blur-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-xs font-semibold font-display tracking-wider rounded-full transition-all duration-300 uppercase ${
                  isActive 
                    ? 'text-brand-blue' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white rounded-full border border-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* CTA/Resume button (Desktop Only) */}
        <div className="hidden md:block">
          <button 
            onClick={() => scrollToSection('contact')}
            className="px-5 py-2.5 rounded-full border border-brand-blue/20 bg-brand-blue/5 text-brand-blue hover:bg-brand-blue hover:text-white font-semibold font-display tracking-wider text-xs uppercase transition-all duration-300 hover:shadow-[0_4px_15px_rgba(37,99,235,0.15)] cursor-pointer"
          >
            Contact Me
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-500 hover:text-brand-blue hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-b border-slate-200 backdrop-blur-lg overflow-hidden shadow-lg"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`py-3 px-4 text-left font-display text-sm font-semibold rounded-lg uppercase transition-all ${
                      isActive
                        ? 'bg-brand-blue/5 text-brand-blue border-l-4 border-brand-blue'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => scrollToSection('contact')}
                className="mt-2 w-full py-3 text-center rounded-lg bg-brand-blue text-white font-semibold font-display tracking-wider hover:bg-brand-blue/90 transition-all shadow-[0_4px_15px_rgba(37,99,235,0.2)] cursor-pointer text-sm uppercase"
              >
                Get In Touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
