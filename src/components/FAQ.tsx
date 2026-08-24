import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/gymData';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#0A0A0D] relative overflow-hidden border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">FAQS</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            07 / Training Preparation
          </span>

          <h2 className="font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tighter uppercase mb-4">
            TRAINING PREPARATION <span className="text-stroke-white text-transparent">& FAQS</span>
          </h2>

          <p className="text-white/70 text-sm sm:text-base max-w-xl">
            Everything you need to know before stepping into your first boxing training session in New Cairo.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className="rounded-sm bg-[#121216] border border-white/10 overflow-hidden transition-colors"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-[#18181F] transition-colors focus:outline-none"
              >
                <span className="font-oswald text-base sm:text-lg text-white font-bold uppercase tracking-wide">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#DC2626] transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-5 sm:px-6 pb-6 pt-2 text-sm text-neutral-300 leading-relaxed border-t border-white/5 bg-[#0E0E12]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
