import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Heart, Gauge, Flame, Wind, Repeat, ArrowRight } from 'lucide-react';
import { CONDITIONING_PILLARS } from '../data/gymData';

interface ConditioningProps {
  onStartTraining: () => void;
}

export const Conditioning: React.FC<ConditioningProps> = ({ onStartTraining }) => {
  const [activeTab, setActiveTab] = useState(0);

  const workouts = [
    {
      title: 'Heavy Bag Intervals',
      rounds: '6-10 Rounds',
      focus: 'Rotational Power & Anaerobic Lactic Capacity',
      description: 'Structured interval rounds alternating power punches, rapid straight flurries, and continuous combinations on heavy leather bags.',
      image: 'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Athletic Conditioning & Sleds',
      rounds: 'Full Body Circuit',
      focus: 'Kinetic Chain Power & Lower Body Drive',
      description: 'Prowler sled pushes, kettlebell cleans, battle ropes, and explosive medicine ball slams engineered to build combat-specific athletic output.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Speed, Agility & Footwork Drills',
      rounds: 'Multi-Directional',
      focus: 'Footwork Speed, Dynamic Balance & Coordination',
      description: 'Agility ladder drills, cone pivots, jump rope rhythms, and level changes designed to keep you light on your feet and explosive.',
      image: 'https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Core & Kinetic Chain Stability',
      rounds: 'Targeted Core Rounds',
      focus: 'Rotational Torque, Anti-Rotation & Resilience',
      description: 'Plank variations, Russian twists, hanging leg raises, and rotational cable work to transfer power seamlessly from the feet through the fists.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop',
    },
  ];

  return (
    <section
      id="conditioning"
      className="py-28 bg-[#0B0B0E] relative overflow-hidden border-t border-white/5"
    >
      {/* Cinematic Red Ambient Light */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#DC2626]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">ENGINE</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            02 / Build The Engine
          </span>

          <h2 className="font-black text-5xl sm:text-7xl md:text-8xl text-white tracking-tighter uppercase mb-6 leading-tight">
            BUILD THE <span className="text-stroke-white text-transparent">ENGINE.</span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white">Cardio</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white">Strength</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white">Endurance</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white">Speed</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white">Agility</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white">Power</span>
          </div>

          <p className="text-base sm:text-lg text-white/70 italic leading-relaxed max-w-2xl">
            "Boxing isn't only about technique. Build the strength and conditioning needed to perform at the highest level."
          </p>
        </div>

        {/* 6 Key Pillars Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-20">
          {CONDITIONING_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="p-5 rounded-sm bg-[#131317] border border-white/10 hover:border-[#DC2626]/50 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-mono text-[#DC2626] uppercase tracking-wider mb-2 font-bold">
                  0{idx + 1}
                </div>
                <h3 className="font-bebas text-2xl text-white uppercase tracking-wider mb-2 group-hover:text-red-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                {pillar.stat}
              </div>
            </div>
          ))}
        </div>

        {/* Cinematic Conditioning Showcase Interactive Box */}
        <div className="rounded-sm bg-[#121216] border border-white/10 overflow-hidden shadow-2xl">
          <div className="p-6 sm:p-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#DC2626] font-bold block mb-1">
                Training Methodology
              </span>
              <h3 className="font-oswald text-2xl sm:text-3xl text-white font-bold uppercase tracking-wide">
                Fight-Ready Conditioning Protocols
              </h3>
            </div>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-md">
              Every conditioning session is engineered around authentic fight timing, interval pacing, and high-velocity recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left selector menu */}
            <div className="lg:col-span-5 p-4 sm:p-6 flex flex-col gap-2 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0E0E12]">
              {workouts.map((workout, index) => (
                <button
                  key={workout.title}
                  onClick={() => setActiveTab(index)}
                  className={`text-left p-4 rounded-sm transition-all flex items-center justify-between group ${
                    activeTab === index
                      ? 'bg-[#1C1C22] border-l-4 border-[#DC2626] text-white shadow-lg'
                      : 'hover:bg-[#16161B] text-neutral-400 hover:text-white'
                  }`}
                >
                  <div>
                    <div className="font-oswald text-base sm:text-lg font-bold uppercase tracking-wide">
                      {workout.title}
                    </div>
                    <div className="text-xs text-[#DC2626] font-medium mt-0.5">
                      {workout.rounds}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      activeTab === index
                        ? 'text-[#DC2626] translate-x-1'
                        : 'text-neutral-600 group-hover:text-neutral-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Right Active Workout Visual Details */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-radial-gradient relative">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-xs bg-[#DC2626]/20 border border-[#DC2626]/40 text-[#DC2626] text-xs font-bold uppercase tracking-wider">
                    {workouts[activeTab].rounds}
                  </span>
                  <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold">
                    Focus: {workouts[activeTab].focus}
                  </span>
                </div>

                <h4 className="font-bebas text-3xl sm:text-4xl text-white uppercase tracking-wide mb-4">
                  {workouts[activeTab].title}
                </h4>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6">
                  {workouts[activeTab].description}
                </p>

                <div className="relative rounded-sm overflow-hidden h-52 sm:h-64 border border-white/10 shadow-xl mb-6">
                  <img
                    src={workouts[activeTab].image}
                    alt={workouts[activeTab].title}
                    className="w-full h-full object-cover filter contrast-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-transparent to-transparent opacity-80" />
                </div>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                <span className="text-xs text-neutral-400">
                  Ready to test your engine in New Cairo?
                </span>
                <button
                  onClick={onStartTraining}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-sm bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Book Conditioning Session
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
