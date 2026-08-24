import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, ChevronRight, Shield } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface NavbarProps {
  onOpenInquiry: (programId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Boxing Training', href: '#boxing-training' },
    { name: 'Conditioning', href: '#conditioning' },
    { name: 'Who Can Train', href: '#who-can-train' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
          : 'bg-gradient-to-b from-[#080808]/90 via-[#080808]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-red-600 rounded-xs"
          id="nav-logo"
        >
          <div className="w-10 h-10 bg-black border border-white/20 flex items-center justify-center relative overflow-hidden group-hover:border-red-600 transition-colors">
            <div className="absolute inset-0 bg-red-600/10 group-hover:bg-red-600/20 transition-colors" />
            <span className="font-black text-2xl text-white tracking-tighter relative z-10 font-bebas">
              FZ
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-black tracking-tighter leading-none text-white uppercase group-hover:text-red-500 transition-colors">
              THE FIGHT ZONE
            </span>
            <span className="text-[10px] tracking-[0.4em] uppercase text-red-600 font-bold mt-0.5">
              Egypt • New Cairo
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center ml-auto mr-8 2xl:mr-12 gap-6 2xl:gap-8 text-[11px] font-bold tracking-widest uppercase text-white/60">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-white transition-colors relative py-1 hover:border-b hover:border-red-600 whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Direct Action CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={GYM_INFO.phoneHref}
            id="nav-call-btn"
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-widest text-white transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-red-600" />
            <span>Call</span>
          </a>

          <a
            href={GYM_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-whatsapp-btn"
            className="flex items-center gap-2 px-4 py-2 bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/40 text-[11px] font-bold uppercase tracking-widest text-emerald-400 hover:text-white transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={() => onOpenInquiry()}
            id="nav-start-training-btn"
            className="flex items-center gap-2 px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold uppercase tracking-widest shadow-lg shadow-red-950/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start Training</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            onClick={() => onOpenInquiry()}
            className="px-3 py-1.5 rounded-sm bg-[#DC2626] text-white text-xs font-bold uppercase tracking-wider mr-1 sm:mr-2"
          >
            Train
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-sm bg-[#18181A] border border-white/10 text-white hover:text-[#DC2626] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0D0D0E]/98 border-b border-white/10 px-6 py-6 transition-all">
          <nav className="flex flex-col gap-4 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold tracking-wider uppercase text-neutral-300 hover:text-[#DC2626] py-2 border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-neutral-600" />
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={GYM_INFO.phoneHref}
              className="flex items-center justify-center gap-2 py-3 rounded-sm bg-[#1A1A1C] border border-white/10 text-xs font-bold uppercase tracking-wider text-white"
            >
              <Phone className="w-4 h-4 text-[#DC2626]" />
              <span>Call Now</span>
            </a>
            <a
              href={GYM_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-sm bg-[#128C7E]/30 border border-[#128C7E]/50 text-xs font-bold uppercase tracking-wider text-emerald-300"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInquiry();
            }}
            className="w-full mt-3 py-3.5 rounded-sm bg-[#DC2626] text-white text-sm font-bold uppercase tracking-wider shadow-lg shadow-red-900/40 text-center"
          >
            Start Training Now
          </button>
        </div>
      )}
    </header>
  );
};
