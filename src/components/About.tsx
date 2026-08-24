import React from 'react';
import { motion } from 'motion/react';
import { Shield, Flame, Activity, Dumbbell, Zap, Target, Trophy, CheckCircle2 } from 'lucide-react';
import { ABOUT_PILLARS, GYM_INFO } from '../data/gymData';

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-5 h-5 text-[#DC2626]" />,
  Flame: <Flame className="w-5 h-5 text-[#DC2626]" />,
  Activity: <Activity className="w-5 h-5 text-[#DC2626]" />,
  Dumbbell: <Dumbbell className="w-5 h-5 text-[#DC2626]" />,
  Zap: <Zap className="w-5 h-5 text-[#DC2626]" />,
  Target: <Target className="w-5 h-5 text-[#DC2626]" />,
  Trophy: <Trophy className="w-5 h-5 text-[#DC2626]" />,
};

interface AboutProps {
  onStartTraining: () => void;
}

export const About: React.FC<AboutProps> = ({ onStartTraining }) => {
  return (
    <section id="about" className="py-24 bg-[#0A0A0C] relative overflow-hidden border-t border-white/5">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neutral-900/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">GYM</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            00 / About The Fight Zone
          </span>

          <h2 className="font-black text-5xl sm:text-6xl md:text-7xl text-white tracking-tighter uppercase mb-6 leading-tight">
            MORE THAN A <span className="text-stroke-white text-transparent">GYM.</span>
          </h2>

          <p className="text-lg sm:text-xl text-white/70 font-normal leading-relaxed">
            The Fight Zone is a boxing and fitness training facility built for people who want serious training in a motivating environment.
          </p>
        </div>

        {/* Core Value Statement Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Left Column: Visual Image with Atmospheric Frame */}
          <div className="lg:col-span-5 relative group">
            <div className="relative rounded-sm overflow-hidden border border-white/15 bg-[#121214] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=900&auto=format&fit=crop"
                alt="Boxing training atmosphere at The Fight Zone Egypt"
                className="w-full h-[420px] object-cover object-center filter contrast-120 grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent opacity-90" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="font-oswald text-xs uppercase tracking-widest text-[#DC2626] font-semibold block mb-1">
                  Location Focus
                </span>
                <p className="font-oswald text-xl text-white font-bold tracking-wide uppercase">
                  {GYM_INFO.location}
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  Dedicated boxing & functional athletic conditioning space.
                </p>
              </div>
            </div>

            {/* Accent Red corner bar */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-[#DC2626]" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-[#DC2626]" />
          </div>

          {/* Right Column: Training Pillars Breakdown */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="font-oswald text-2xl sm:text-3xl text-white font-bold uppercase tracking-wider mb-4">
              A Dedicated Approach to Boxing & Fitness
            </h3>
            
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-8">
              Whether you step through our doors to learn authentic boxing fundamentals, shred cardio with heavy bag combinations, or build athletic power, every workout is structured to deliver genuine physical and mental progress.
            </p>

            {/* 7 Core Focus Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.name}
                  className="p-4 rounded-sm bg-[#121215] border border-white/5 hover:border-[#DC2626]/40 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-sm bg-[#1A1A1E] border border-white/10 group-hover:border-[#DC2626]/40 transition-colors">
                      {iconMap[pillar.iconName] || <CheckCircle2 className="w-4 h-4 text-[#DC2626]" />}
                    </div>
                    <h4 className="font-oswald text-base text-white font-bold uppercase tracking-wide group-hover:text-red-400 transition-colors">
                      {pillar.name}
                    </h4>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed pl-1">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="p-6 sm:p-8 rounded-sm bg-gradient-to-r from-[#141418] via-[#1A1A20] to-[#141418] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-oswald text-xl sm:text-2xl text-white font-bold uppercase tracking-wide">
              Ready to Experience The Difference?
            </h4>
            <p className="text-neutral-400 text-xs sm:text-sm mt-1">
              Join a motivating boxing training atmosphere in New Cairo.
            </p>
          </div>
          <button
            onClick={onStartTraining}
            className="w-full sm:w-auto px-6 py-3 rounded-sm bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shadow-lg shadow-red-950/40"
          >
            Start Your Training
          </button>
        </div>

      </div>
    </section>
  );
};
