import React from 'react';
import { Star, ShieldCheck, Quote, MessageSquare } from 'lucide-react';
import { REVIEWS, GYM_INFO } from '../data/gymData';

export const SocialProof: React.FC = () => {
  return (
    <section
      id="reviews"
      className="py-24 bg-[#080808] relative overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">PROOF</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            06 / Member Feedback
          </span>

          <h2 className="font-black text-5xl sm:text-7xl md:text-8xl text-white tracking-tighter uppercase mb-4 leading-[0.9]">
            BUILT FOR PEOPLE WHO <br className="hidden sm:inline" />
            <span className="text-stroke-white text-transparent">TAKE TRAINING SERIOUSLY.</span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-normal max-w-2xl leading-relaxed">
            Real feedback from members who train their boxing technique, cardio, and conditioning at The Fight Zone Egypt in New Cairo.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-6 sm:p-8 rounded-sm bg-[#121216] border border-white/10 hover:border-[#DC2626]/40 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Rating stars & verified tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-xs">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{review.date}</span>
                  </span>
                </div>

                {/* Highlight Title */}
                <h3 className="font-oswald text-lg text-white font-bold uppercase tracking-wide mb-3">
                  "{review.highlight}"
                </h3>

                {/* Content */}
                <p className="text-neutral-300 text-sm leading-relaxed mb-6 italic">
                  "{review.content}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-sm bg-[#1D1D22] border border-white/15 flex items-center justify-center font-bebas text-lg text-white">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-oswald text-sm font-bold text-white uppercase tracking-wider">
                      {review.author}
                    </h4>
                    <span className="text-[11px] text-[#DC2626] font-medium block">
                      {review.role}
                    </span>
                  </div>
                </div>

                <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                  New Cairo
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Review Footer with WhatsApp share / feedback */}
        <div className="p-6 rounded-sm bg-[#111115] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <MessageSquare className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
            <span className="text-xs sm:text-sm text-neutral-300 font-medium">
              Want to share your training journey or ask members about their experience?
            </span>
          </div>
          <a
            href={GYM_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-wider text-[#DC2626] hover:text-red-400 transition-colors underline"
          >
            Connect With The Fight Zone Team →
          </a>
        </div>

      </div>
    </section>
  );
};
