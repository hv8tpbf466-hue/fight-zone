import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ShieldCheck, Flame, Phone, MessageSquare, ChevronRight } from 'lucide-react';
import { ProgramItem } from '../types';
import { GYM_INFO } from '../data/gymData';

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onInquire: (programId: string) => void;
}

export const ProgramDetailModal: React.FC<ProgramDetailModalProps> = ({
  program,
  onClose,
  onInquire,
}) => {
  if (!program) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-2xl w-full bg-[#121216] border border-white/15 rounded-sm overflow-hidden shadow-2xl my-8"
        >
          {/* Header Image with Overlay */}
          <div className="relative h-56 sm:h-64 w-full bg-[#1A1A20] overflow-hidden">
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-full object-cover filter contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/60 to-transparent" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-sm bg-black/70 hover:bg-[#DC2626] text-white border border-white/10 transition-colors z-10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-6 right-6">
              <span className="px-2.5 py-1 rounded-xs bg-[#DC2626] text-white text-[11px] font-bold uppercase tracking-wider mb-2 inline-block">
                {program.tag}
              </span>
              <h3 className="font-bebas text-3xl sm:text-4xl text-white uppercase tracking-wide">
                {program.title}
              </h3>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-bold mb-1">
                Overview & Purpose
              </h4>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                "{program.description}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-sm bg-[#18181F] border border-white/5">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-neutral-500 font-bold block">
                  Intensity Level
                </span>
                <span className="font-oswald text-base text-white font-bold uppercase">
                  {program.intensity}
                </span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-neutral-500 font-bold block">
                  Primary Focus
                </span>
                <span className="font-oswald text-base text-[#DC2626] font-bold uppercase">
                  {program.focus}
                </span>
              </div>
            </div>

            {/* Curriculum Highlights */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-bold mb-3">
                Key Training Components
              </h4>
              <div className="space-y-2">
                {program.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="mt-1 w-3.5 h-3.5 rounded-full bg-red-900/40 border border-[#DC2626] flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                    <span className="text-xs sm:text-sm text-neutral-300">
                      {h}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gear Required */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-bold mb-2">
                Recommended Gear
              </h4>
              <div className="flex flex-wrap gap-2">
                {program.gearRequired.map((gear, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xs bg-[#1E1E26] border border-white/10 text-neutral-300 text-xs"
                  >
                    {gear}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onInquire(program.id);
                }}
                className="w-full sm:flex-1 py-3.5 px-4 rounded-sm bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-950/50"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Inquire About This Program on WhatsApp</span>
              </button>

              <a
                href={GYM_INFO.phoneHref}
                className="w-full sm:w-auto py-3.5 px-5 rounded-sm bg-[#1E1E24] hover:bg-[#282830] border border-white/10 text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#DC2626]" />
                <span>Call Gym</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
