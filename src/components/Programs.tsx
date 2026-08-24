import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowUpRight, Check, ShieldAlert, Sparkles, Activity } from 'lucide-react';
import { BOXING_PROGRAMS } from '../data/gymData';
import { ProgramItem } from '../types';

interface ProgramsProps {
  onSelectProgram: (program: ProgramItem) => void;
  onInquire: (programId: string) => void;
}

export const Programs: React.FC<ProgramsProps> = ({ onSelectProgram, onInquire }) => {
  return (
    <section
      id="boxing-training"
      className="py-28 bg-[#080808] relative overflow-hidden border-t border-white/5"
    >
      {/* Background Lighting Accents */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#DC2626]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-red-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">FIGHT</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            01 / The Programs
          </span>

          <h2 className="font-black text-5xl sm:text-7xl md:text-8xl text-white tracking-tighter uppercase mb-4 leading-[0.9]">
            LEARN TO BOX. <br className="hidden sm:inline" />
            <span className="text-stroke-white text-transparent">TRAIN TO PERFORM.</span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-normal max-w-2xl leading-relaxed">
            Our training pathways are structured around real boxing mechanics and high-output conditioning, catering to complete newcomers through seasoned athletes.
          </p>
        </div>

        {/* Large Visual Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {BOXING_PROGRAMS.map((program, index) => (
            <div
              key={program.id}
              className="group relative rounded-sm bg-[#101014] border border-white/10 hover:border-[#DC2626]/60 transition-all duration-300 flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Card Image Header with Cinematic Overlay */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#18181C]">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover object-center filter contrast-125 grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-[#101014]/60 to-transparent" />
                
                {/* Badges on top */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-xs bg-[#DC2626] text-white text-[11px] font-bold uppercase tracking-wider">
                    {program.tag}
                  </span>
                  <span className="px-2.5 py-1 rounded-xs bg-black/70 backdrop-blur-md border border-white/15 text-neutral-300 text-[11px] font-medium uppercase tracking-wider">
                    Intensity: {program.intensity}
                  </span>
                </div>

                {/* Index Watermark */}
                <div className="absolute bottom-2 right-4 font-bebas text-5xl text-white/10 font-bold select-none group-hover:text-red-500/20 transition-colors">
                  0{index + 1}
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#DC2626] font-semibold mb-1">
                    {program.subtitle}
                  </div>
                  
                  <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide uppercase mb-3 group-hover:text-red-400 transition-colors">
                    {program.title}
                  </h3>

                  <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    "{program.description}"
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2.5 mb-8 border-t border-white/5 pt-5">
                    <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                      Core Curriculum & Focus:
                    </span>
                    {program.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="mt-1 w-3.5 h-3.5 rounded-full bg-red-900/40 border border-[#DC2626] flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                        <span className="text-xs sm:text-sm text-neutral-300 font-light">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => onInquire(program.id)}
                    className="flex-1 py-3 px-4 rounded-sm bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold uppercase tracking-wider transition-all text-center shadow-md shadow-red-950/40"
                  >
                    Inquire on WhatsApp
                  </button>
                  <button
                    onClick={() => onSelectProgram(program)}
                    className="py-3 px-4 rounded-sm bg-[#1E1E22] hover:bg-[#28282E] border border-white/10 text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5"
                    title="View Details"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Training Guarantee Banner */}
        <div className="rounded-sm bg-[#121216] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-sm bg-[#DC2626]/20 border border-[#DC2626]/40 text-[#DC2626] flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-oswald text-xl text-white font-bold uppercase tracking-wide">
                Unsure which program matches your goals?
              </h4>
              <p className="text-neutral-400 text-xs sm:text-sm mt-1 max-w-xl">
                Speak directly with our coaching team in New Cairo. We will assess your current fitness level and recommend the best training schedule for you.
              </p>
            </div>
          </div>

          <button
            onClick={() => onInquire('general')}
            className="w-full md:w-auto px-6 py-3.5 rounded-sm bg-white hover:bg-neutral-200 text-black text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Consult Coaching Team</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
