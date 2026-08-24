import React from 'react';
import { Phone, MessageSquare, MapPin, ArrowUp, Shield } from 'lucide-react';
import { GYM_INFO, BOXING_PROGRAMS } from '../data/gymData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050507] border-t border-white/10 text-neutral-400 relative">
      {/* Signature Bold Red Quick Bar from Theme */}
      <div className="bg-red-600 text-white py-6 px-4 sm:px-8 border-b border-red-700/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12 text-center sm:text-left">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/70">Location</span>
              <span className="text-xs sm:text-sm font-bold tracking-wider">Fifth Settlement, New Cairo</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/70">Contact</span>
              <span className="text-xs sm:text-sm font-bold tracking-wider">+20 128 700 5222</span>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GYM_INFO.phoneHref}
              className="bg-black hover:bg-white hover:text-black text-white px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all shadow-md"
            >
              Call Now
            </a>
            <a
              href={GYM_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black hover:bg-white hover:text-black text-white px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all shadow-md"
            >
              WhatsApp
            </a>
            <a
              href={GYM_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-black hover:text-white text-black px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all shadow-md"
            >
              Directions
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pb-16">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#111] border border-[#DC2626] flex items-center justify-center font-bebas text-2xl text-white font-bold">
                FZ
              </div>
              <div className="flex flex-col">
                <span className="font-oswald text-xl font-bold tracking-wider text-white uppercase">
                  THE FIGHT ZONE
                </span>
                <span className="text-[10px] tracking-[0.2em] text-[#DC2626] font-semibold uppercase">
                  EGYPT • NEW CAIRO
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              The Fight Zone is a premier boxing and fitness training facility in New Cairo, Egypt. Dedicated to boxing technique, conditioning, athletic performance, and discipline.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={GYM_INFO.phoneHref}
                className="p-2.5 rounded-sm bg-[#121216] border border-white/10 text-neutral-300 hover:text-white hover:border-[#DC2626] transition-colors"
                aria-label="Call gym"
              >
                <Phone className="w-4 h-4 text-[#DC2626]" />
              </a>
              <a
                href={GYM_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-sm bg-[#121216] border border-white/10 text-neutral-300 hover:text-white hover:border-emerald-500 transition-colors"
                aria-label="WhatsApp gym"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
              </a>
              <a
                href={GYM_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-sm bg-[#121216] border border-white/10 text-neutral-300 hover:text-white hover:border-[#DC2626] transition-colors"
                aria-label="Get directions"
              >
                <MapPin className="w-4 h-4 text-[#DC2626]" />
              </a>
            </div>
          </div>

          {/* Programs Links */}
          <div className="space-y-3">
            <h4 className="font-oswald text-sm font-bold text-white uppercase tracking-wider">
              Training Programs
            </h4>
            <ul className="space-y-2 text-xs">
              {BOXING_PROGRAMS.map((prog) => (
                <li key={prog.id}>
                  <a
                    href="#boxing-training"
                    className="hover:text-white transition-colors block py-0.5"
                  >
                    {prog.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#conditioning" className="hover:text-white transition-colors block py-0.5">
                  Fitness & Conditioning
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-oswald text-sm font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-white transition-colors block py-0.5">
                  About Facility
                </a>
              </li>
              <li>
                <a href="#who-can-train" className="hover:text-white transition-colors block py-0.5">
                  Who Can Train
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors block py-0.5">
                  The Experience
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors block py-0.5">
                  Visual Archive
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors block py-0.5">
                  Member Feedback
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors block py-0.5">
                  Location & Map
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="space-y-3">
            <h4 className="font-oswald text-sm font-bold text-white uppercase tracking-wider">
              New Cairo Training Hub
            </h4>
            <div className="space-y-2.5 text-xs text-neutral-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <span>Fifth Settlement, New Cairo, Cairo Governorate, Egypt</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#DC2626] flex-shrink-0" />
                <a href={GYM_INFO.phoneHref} className="hover:text-white transition-colors">
                  {GYM_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <a
                  href={GYM_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors text-emerald-400 font-semibold"
                >
                  WhatsApp: +20 128 700 5222
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* SEO Tag Bar */}
        <div className="py-6 border-b border-white/5 text-[11px] text-neutral-400 flex flex-wrap items-center justify-between gap-2">
          <span>Search Keywords:</span>
          <div className="flex flex-wrap gap-2 text-neutral-300">
            <span>The Fight Zone Egypt</span> •
            <span>Boxing New Cairo</span> •
            <span>Boxing gym New Cairo</span> •
            <span>Boxing training New Cairo</span> •
            <span>Boxing Cairo</span> •
            <span>Fitness New Cairo</span> •
            <span>Boxing classes New Cairo</span> •
            <span>Fifth Settlement Boxing</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} The Fight Zone Egypt. All rights reserved.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors uppercase text-[11px] tracking-wider"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#DC2626]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
