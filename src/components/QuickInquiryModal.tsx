import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, Phone, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { GYM_INFO, BOXING_PROGRAMS } from '../data/gymData';

interface QuickInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProgramId?: string;
}

export const QuickInquiryModal: React.FC<QuickInquiryModalProps> = ({
  isOpen,
  onClose,
  initialProgramId,
}) => {
  const [selectedGoal, setSelectedGoal] = useState<string>(
    initialProgramId || 'fundamentals'
  );
  const [experienceLevel, setExperienceLevel] = useState<string>('Beginner');
  const [preferredTime, setPreferredTime] = useState<string>('Evening (After 5 PM)');

  if (!isOpen) return null;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const programName =
      BOXING_PROGRAMS.find((p) => p.id === selectedGoal)?.title || 'Boxing Training';
    
    const message = encodeURIComponent(
      `Hi The Fight Zone Egypt! I would like to inquire about training sessions in New Cairo.\n\n` +
      `🥊 Program Focus: ${programName}\n` +
      `⚡ Experience: ${experienceLevel}\n` +
      `🕒 Preferred Time: ${preferredTime}\n\n` +
      `Could you please share your training schedule and intro session details? Thank you!`
    );

    const targetUrl = `https://wa.me/201287005222?text=${message}`;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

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
          className="relative max-w-lg w-full bg-[#121216] border border-white/15 rounded-sm overflow-hidden shadow-2xl my-8"
        >
          {/* Header */}
          <div className="p-6 bg-[#18181F] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xs bg-[#DC2626] flex items-center justify-center font-bebas text-lg text-white">
                FZ
              </div>
              <div>
                <h3 className="font-bebas text-2xl text-white uppercase tracking-wide leading-none">
                  START TRAINING
                </h3>
                <span className="text-[11px] text-neutral-400 font-semibold tracking-wider uppercase">
                  The Fight Zone • New Cairo
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-sm bg-black/50 hover:bg-[#DC2626] text-neutral-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Body */}
          <form onSubmit={handleSendWhatsApp} className="p-6 space-y-5">
            {/* Training Program Selector */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-neutral-300 font-bold mb-2">
                1. Select Training Program
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BOXING_PROGRAMS.map((prog) => (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => setSelectedGoal(prog.id)}
                    className={`p-3 rounded-xs text-left border transition-all ${
                      selectedGoal === prog.id
                        ? 'bg-[#DC2626]/20 border-[#DC2626] text-white'
                        : 'bg-[#18181D] border-white/5 text-neutral-400 hover:text-white hover:bg-[#202028]'
                    }`}
                  >
                    <div className="font-oswald text-xs font-bold uppercase tracking-wider">
                      {prog.title}
                    </div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">
                      {prog.tag}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-neutral-300 font-bold mb-2">
                2. Your Experience Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Beginner', 'Intermediate', 'Experienced'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setExperienceLevel(level)}
                    className={`py-2 px-2 text-center rounded-xs text-xs font-bold uppercase tracking-wider border transition-all ${
                      experienceLevel === level
                        ? 'bg-white text-black border-white'
                        : 'bg-[#18181D] border-white/5 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Time */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-neutral-300 font-bold mb-2">
                3. Preferred Time Window
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full bg-[#18181D] border border-white/10 rounded-xs text-xs text-white p-3 focus:border-[#DC2626] focus:outline-none"
              >
                <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                <option value="Afternoon (1 PM - 5 PM)">Afternoon (1 PM - 5 PM)</option>
                <option value="Evening (After 5 PM)">Evening (After 5 PM)</option>
                <option value="Flexible / Any Time">Flexible / Any Time</option>
              </select>
            </div>

            {/* Submit Buttons */}
            <div className="pt-3 space-y-2.5">
              <button
                type="submit"
                className="w-full py-4 px-4 rounded-sm bg-[#128C7E] hover:bg-[#0f7a6e] text-white text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send WhatsApp Inquiry Now</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-neutral-500 text-xs py-1">
                <span>Or connect via phone:</span>
                <a
                  href={GYM_INFO.phoneHref}
                  className="text-white hover:text-red-400 font-bold transition-colors underline"
                >
                  +20 128 700 5222
                </a>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
