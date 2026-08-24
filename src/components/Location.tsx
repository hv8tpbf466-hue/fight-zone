import React from 'react';
import { MapPin, Phone, MessageSquare, Navigation, Clock, Shield } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

export const Location: React.FC = () => {
  return (
    <section
      id="location"
      className="py-28 bg-[#080808] relative overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">CAIRO</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            08 / Location & Access
          </span>

          <h2 className="font-black text-5xl sm:text-7xl md:text-8xl text-white tracking-tighter uppercase mb-4 leading-tight">
            VISIT <span className="text-stroke-white text-transparent">US.</span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-normal max-w-2xl leading-relaxed">
            Located in New Cairo / Fifth Settlement, Egypt. Contact us directly to book a session, check training timings, or receive direct driving directions.
          </p>
        </div>

        {/* Location & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left Details Card */}
          <div className="lg:col-span-5 rounded-sm bg-[#121216] border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="border-b border-white/10 pb-6 mb-6">
                <span className="text-xs uppercase tracking-widest text-[#DC2626] font-bold block mb-1">
                  Boxing & Fitness Facility
                </span>
                <h3 className="font-bebas text-3xl sm:text-4xl text-white uppercase tracking-wide">
                  {GYM_INFO.name}
                </h3>
                <p className="text-sm text-neutral-300 mt-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#DC2626] flex-shrink-0" />
                  <span>{GYM_INFO.location}</span>
                </p>
              </div>

              {/* Info Items */}
              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xs bg-[#1A1A20] border border-white/10 text-[#DC2626] flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                      Direct Phone
                    </span>
                    <a
                      href={GYM_INFO.phoneHref}
                      className="font-oswald text-lg text-white font-bold tracking-wider hover:text-red-400 transition-colors"
                    >
                      {GYM_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xs bg-[#128C7E]/20 border border-[#128C7E]/40 text-emerald-400 flex-shrink-0 mt-0.5">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                      Official WhatsApp Inquiry
                    </span>
                    <a
                      href={GYM_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-oswald text-lg text-emerald-400 font-bold tracking-wider hover:underline"
                    >
                      +20 128 700 5222
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xs bg-[#1A1A20] border border-white/10 text-[#DC2626] flex-shrink-0 mt-0.5">
                    <Navigation className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold block">
                      Region
                    </span>
                    <span className="text-sm text-neutral-300">
                      New Cairo / Fifth Settlement, Cairo Governorate, Egypt
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Three Large Action Buttons as required */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <a
                href={GYM_INFO.phoneHref}
                id="location-call-now-btn"
                className="w-full py-3.5 px-4 rounded-sm bg-[#1A1A20] hover:bg-[#25252E] text-white text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-white/15"
              >
                <Phone className="w-4 h-4 text-[#DC2626]" />
                <span>CALL NOW</span>
              </a>

              <a
                href={GYM_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="location-whatsapp-btn"
                className="w-full py-3.5 px-4 rounded-sm bg-[#128C7E] hover:bg-[#0f7a6e] text-white text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WHATSAPP</span>
              </a>

              <a
                href={GYM_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="location-get-directions-btn"
                className="w-full py-3.5 px-4 rounded-sm bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-950/50"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
              </a>
            </div>
          </div>

          {/* Right Map Card */}
          <div className="lg:col-span-7 rounded-sm bg-[#121216] border border-white/10 overflow-hidden relative min-h-[420px] shadow-2xl flex flex-col">
            <div className="p-4 bg-[#18181D] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] animate-ping" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  New Cairo / Fifth Settlement Location
                </span>
              </div>
              <a
                href={GYM_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-[#DC2626] hover:underline uppercase tracking-wider flex items-center gap-1"
              >
                <span>Open in Google Maps</span>
                <Navigation className="w-3 h-3" />
              </a>
            </div>

            {/* Embedded Interactive Map */}
            <div className="relative flex-grow w-full min-h-[350px]">
              <iframe
                title="The Fight Zone Egypt Location in New Cairo"
                src={GYM_INFO.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
