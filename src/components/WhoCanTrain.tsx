import React from 'react';
import { motion } from 'motion/react';
import { Users, Check, ArrowRight } from 'lucide-react';
import { WHO_CAN_TRAIN } from '../data/gymData';

interface WhoCanTrainProps {
  onStartTraining: () => void;
}

export const WhoCanTrain: React.FC<WhoCanTrainProps> = ({ onStartTraining }) => {
  return (
    <section
      id="who-can-train"
      className="py-24 bg-[#080808] relative overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">FIGHTERS</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            03 / Who Can Train
          </span>

          <h2 className="font-black text-5xl sm:text-7xl md:text-8xl text-white tracking-tighter uppercase mb-4 leading-tight">
            WHO CAN <span className="text-stroke-white text-transparent">TRAIN?</span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-normal max-w-2xl leading-relaxed">
            Whether it's your first time wrapping your hands or you are sharpening ring performance, The Fight Zone provides the coaching and environment to excel.
          </p>
        </div>

        {/* 3 Large Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {WHO_CAN_TRAIN.map((persona, index) => (
            <div
              key={persona.id}
              className="rounded-sm bg-[#111115] border border-white/10 hover:border-[#DC2626]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-2xl"
            >
              {/* Image Preview with Dark Gradient */}
              <div className="relative h-60 w-full overflow-hidden bg-[#18181D]">
                <img
                  src={persona.image}
                  alt={persona.title}
                  className="w-full h-full object-cover object-center filter contrast-125 grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/50 to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-xs bg-[#DC2626] text-white text-xs font-bold uppercase tracking-wider">
                    {persona.tagline}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-bebas text-3xl sm:text-4xl text-white uppercase tracking-wide mb-3 group-hover:text-red-400 transition-colors">
                    {persona.title}
                  </h3>

                  <p className="text-neutral-300 text-sm leading-relaxed mb-6 font-normal">
                    "{persona.description}"
                  </p>

                  <div className="space-y-2.5 mb-8 border-t border-white/5 pt-5">
                    <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                      Ideal For:
                    </span>
                    {persona.idealFor.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="mt-1 w-3.5 h-3.5 rounded-full bg-red-900/30 border border-[#DC2626]/60 flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                        <span className="text-xs sm:text-sm text-neutral-300 font-light">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <button
                  onClick={onStartTraining}
                  className="w-full py-3 px-4 rounded-sm bg-[#1A1A20] hover:bg-[#DC2626] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-white/10 group-hover:border-[#DC2626]"
                >
                  <span>Train As {persona.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Motivation Callout */}
        <div className="text-center p-8 rounded-sm bg-[#131318] border border-white/10">
          <p className="font-oswald text-lg sm:text-xl text-white uppercase tracking-wider mb-2">
            NO EXPERIENCE REQUIRED • ALL FITNESS LEVELS WELCOME
          </p>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto">
            You don't need to be in shape to start boxing — you box to get in fight-ready shape.
          </p>
        </div>

      </div>
    </section>
  );
};
