import React from 'react';
import { Phone, MessageSquare, Navigation } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

export const MobileStickyBar: React.FC = () => {
  return (
    <div
      id="mobile-sticky-bar"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0C0C0F]/95 backdrop-blur-lg border-t border-white/15 p-2.5 px-3 shadow-[0_-10px_25px_rgba(0,0,0,0.8)]"
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* CALL */}
        <a
          href={GYM_INFO.phoneHref}
          id="mobile-sticky-call"
          className="flex flex-col items-center justify-center py-2.5 px-1 rounded-sm bg-[#1A1A20] active:bg-[#25252E] border border-white/10 text-white transition-colors"
        >
          <Phone className="w-4 h-4 text-[#DC2626] mb-1" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider">
            CALL
          </span>
        </a>

        {/* WHATSAPP */}
        <a
          href={GYM_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="mobile-sticky-whatsapp"
          className="flex flex-col items-center justify-center py-2.5 px-1 rounded-sm bg-[#128C7E] active:bg-[#0f7a6e] text-white transition-colors shadow-md shadow-emerald-950/50"
        >
          <MessageSquare className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider">
            WHATSAPP
          </span>
        </a>

        {/* DIRECTIONS */}
        <a
          href={GYM_INFO.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="mobile-sticky-directions"
          className="flex flex-col items-center justify-center py-2.5 px-1 rounded-sm bg-[#DC2626] active:bg-[#b91c1c] text-white transition-colors shadow-md shadow-red-950/60"
        >
          <Navigation className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider">
            DIRECTIONS
          </span>
        </a>
      </div>
    </div>
  );
};
