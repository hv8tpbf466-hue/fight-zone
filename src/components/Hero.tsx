import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Shield, Award, MapPin, Flame, ArrowDown } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface HeroProps {
  onStartTraining: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartTraining }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#080808]"
    >
      {/* Background Cinematic Image with Deep Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=2000&auto=format&fit=crop"
          alt="Boxing training at The Fight Zone Egypt"
          className="w-full h-full object-cover object-center opacity-35 scale-105 filter contrast-125 brightness-90"
        />
        {/* Dark radial and linear gradients for dramatic focus */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-[#080808]/40" />
        <div className="absolute inset-0 bg-radial-gradient" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#080808]/60 to-[#080808]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Giant Watermark Background Typography */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 select-none pointer-events-none z-0">
          <span className="font-black text-[220px] sm:text-[320px] md:text-[400px] leading-none text-white tracking-tighter block">
            BOX
          </span>
        </div>

        {/* Location & Facility Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 inline-flex items-center gap-2 mb-4"
        >
          <span className="text-red-600 font-bold tracking-[0.3em] uppercase text-xs sm:text-sm block">
            Est. New Cairo • The Fight Zone Egypt
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative z-10 font-black text-6xl sm:text-8xl md:text-9xl lg:text-[115px] tracking-tighter text-white uppercase leading-[0.88] mb-6 drop-shadow-2xl"
        >
          TRAIN LIKE A<br />
          <span className="text-stroke-white text-transparent inline-block">
            FIGHTER.
          </span>
        </motion.h1>

        {/* Secondary Headline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative z-10 inline-flex items-center gap-3 mb-6"
        >
          <span className="text-xs sm:text-sm font-bold tracking-[0.35em] text-red-600 uppercase">
            BOXING. FITNESS. DISCIPLINE.
          </span>
        </motion.div>

        {/* Description Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative z-10 max-w-xl text-base sm:text-lg md:text-xl text-white/70 font-normal leading-relaxed mb-10 text-center"
        >
          Push your limits, sharpen your skills and build the fitness, confidence and discipline to become stronger every day.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="relative z-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onStartTraining}
            id="hero-start-training-btn"
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold px-10 py-4 uppercase tracking-widest text-xs sm:text-sm transition-all shadow-2xl shadow-red-950/60 hover:scale-[1.02] active:scale-[0.98]"
          >
            Start Training
          </button>

          <a
            href="#about"
            id="hero-explore-gym-btn"
            className="w-full sm:w-auto border border-white/30 hover:border-white text-white font-bold px-10 py-4 uppercase tracking-widest text-xs sm:text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore Gym
          </a>
        </motion.div>

        {/* Facility Highlights Badge Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-4xl border-t border-white/10 pt-8 text-neutral-400"
        >
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-oswald text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
              NEW CAIRO
            </span>
            <span className="text-xs text-neutral-400">Fifth Settlement, Egypt</span>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-oswald text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
              BOXING FOCUS
            </span>
            <span className="text-xs text-neutral-400">Technique & Conditioning</span>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-oswald text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
              ALL LEVELS
            </span>
            <span className="text-xs text-neutral-400">Beginners to Advanced</span>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-oswald text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
              STRUCTURED
            </span>
            <span className="text-xs text-neutral-400">Performance Training</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-neutral-500 hover:text-white transition-colors hidden md:flex flex-col items-center gap-1 text-[11px] uppercase tracking-widest"
        aria-label="Scroll to about section"
      >
        <span>Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>
    </section>
  );
};
