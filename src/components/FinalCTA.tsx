import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, Navigation, Flame } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

export const FinalCTA: React.FC = () => {
  return (
    <section
      id="final-cta"
      className="py-28 relative overflow-hidden bg-[#070709] border-t border-white/10 text-center"
    >
      {/* Cinematic Background Image with Intense Dramatic Red Tone */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1800&auto=format&fit=crop"
          alt="The Fight Zone Boxing"
          className="w-full h-full object-cover opacity-25 filter contrast-150 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-[#070709]" />
        <div className="absolute inset-0 bg-radial-gradient" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-6">
          <span className="text-xs font-black tracking-[0.3em] uppercase text-red-600">
            JOIN THE TRAINING GROUNDS
          </span>
        </div>

        {/* Headline */}
        <h2 className="font-black text-6xl sm:text-8xl md:text-9xl text-white tracking-tighter uppercase leading-[0.9] mb-6">
          READY TO ENTER <br />
          <span className="text-stroke-white text-transparent">THE ZONE?</span>
        </h2>

        {/* Text */}
        <p className="text-xl sm:text-2xl text-white/80 font-light max-w-xl mx-auto mb-10">
          "Your first training session starts here."
        </p>

        {/* 3 Buttons requested */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-2xl">
          <a
            href={GYM_INFO.phoneHref}
            id="final-cta-call-btn"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold uppercase tracking-widest transition-all border border-white/20 shadow-xl"
          >
            <Phone className="w-4 h-4 text-red-600" />
            <span>CALL NOW</span>
          </a>

          <a
            href={GYM_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="final-cta-whatsapp-btn"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-emerald-700 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold uppercase tracking-widest transition-all shadow-xl shadow-emerald-950/40"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WHATSAPP US</span>
          </a>

          <a
            href={GYM_INFO.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="final-cta-directions-btn"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold uppercase tracking-widest transition-all shadow-xl shadow-red-950/60"
          >
            <Navigation className="w-4 h-4" />
            <span>GET DIRECTIONS</span>
          </a>
        </div>

        {/* Footer note */}
        <p className="text-xs text-neutral-400 mt-10 tracking-widest uppercase">
          {GYM_INFO.name} • {GYM_INFO.location}
        </p>

      </div>
    </section>
  );
};
