import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye, ShieldCheck, Flame } from 'lucide-react';
import { EXPERIENCE_ASPECTS, GYM_INFO } from '../data/gymData';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-28 bg-[#0A0A0D] relative overflow-hidden border-t border-white/5"
    >
      {/* Cinematic Red Fog Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#DC2626]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">ZONE</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            04 / The Experience
          </span>

          <h2 className="font-black text-5xl sm:text-7xl md:text-8xl text-white tracking-tighter uppercase mb-4 leading-tight">
            STEP INTO <span className="text-stroke-white text-transparent">THE ZONE.</span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-normal max-w-2xl leading-relaxed">
            An authentic, purpose-built boxing training facility in New Cairo. High-energy atmosphere, quality equipment, dedicated coaches, and athletes putting in real work.
          </p>
        </div>

        {/* 6 Visual Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {EXPERIENCE_ASPECTS.map((item, index) => (
            <div
              key={item.title}
              className="group relative rounded-sm bg-[#121216] border border-white/10 overflow-hidden hover:border-[#DC2626]/50 transition-all duration-300 shadow-xl flex flex-col"
            >
              <div className="relative h-60 w-full overflow-hidden bg-[#1A1A20]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover filter contrast-125 grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/50 to-transparent" />
                <span className="absolute top-3 right-3 text-xs font-mono font-bold text-white/50 bg-black/60 px-2 py-1 rounded-xs border border-white/10">
                  0{index + 1}
                </span>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-oswald text-xl sm:text-2xl text-white font-bold uppercase tracking-wide mb-2 group-hover:text-red-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Atmosphere Quote Banner */}
        <div className="relative rounded-sm overflow-hidden border border-white/15 bg-radial-gradient p-8 sm:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="font-bebas text-6xl text-[#DC2626]/40 leading-none select-none block mb-2">
              “
            </span>
            <p className="font-oswald text-2xl sm:text-3xl md:text-4xl text-white uppercase tracking-wider leading-snug mb-4">
              WE LEAVE EGO AT THE DOOR. WE BRING FOCUS, SWEAT, AND DISCIPLINE TO EVERY ROUND.
            </p>
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-neutral-400 font-semibold">
              <span>{GYM_INFO.name}</span>
              <span className="text-[#DC2626]">•</span>
              <span>{GYM_INFO.location}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
