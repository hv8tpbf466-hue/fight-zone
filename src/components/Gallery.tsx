import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, Maximize2, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gymData';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = ['ALL', 'BOXING', 'TRAINING', 'FITNESS', 'THE GYM', 'COMMUNITY'];

  const filteredItems =
    selectedCategory === 'ALL'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1
      );
    }
  };

  return (
    <section
      id="gallery"
      className="py-28 bg-[#0A0A0D] relative overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 select-none pointer-events-none">
            <span className="font-black text-9xl text-white tracking-tighter uppercase">ARCHIVE</span>
          </div>

          <span className="text-xs font-bold tracking-[0.3em] uppercase text-red-600 mb-3 block">
            05 / Visual Archive
          </span>

          <h2 className="font-black text-5xl sm:text-7xl md:text-8xl text-white tracking-tighter uppercase mb-4 leading-tight">
            INSIDE <span className="text-stroke-white text-transparent">THE FIGHT ZONE.</span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-normal max-w-2xl leading-relaxed">
            Take a look inside our New Cairo training grounds. Heavy bags, focus mitts, conditioning gear, and daily rounds.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-[#DC2626] text-white shadow-lg shadow-red-950/50'
                  : 'bg-[#15151A] text-neutral-400 hover:text-white hover:bg-[#1E1E26] border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-Style Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveLightboxIndex(index)}
                className="group relative rounded-sm bg-[#121216] border border-white/10 overflow-hidden cursor-pointer shadow-xl h-72 sm:h-80"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover filter contrast-125 grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Category Pill */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 rounded-xs bg-black/70 backdrop-blur-sm border border-white/10 text-[10px] font-bold text-white uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>

                {/* Zoom Icon Button */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-xs bg-black/60 border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5 text-white" />
                </div>

                {/* Caption & Title */}
                <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-1 group-hover:translate-y-0 transition-transform">
                  <h3 className="font-oswald text-lg sm:text-xl text-white font-bold uppercase tracking-wide group-hover:text-red-400 transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-300 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightboxIndex !== null && filteredItems[activeLightboxIndex] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLightboxIndex(null)}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-5xl w-full max-h-[90vh] flex flex-col bg-[#111115] border border-white/15 rounded-sm overflow-hidden shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveLightboxIndex(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-sm bg-black/80 text-white hover:text-[#DC2626] border border-white/10 transition-colors"
                  aria-label="Close image preview"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Image Container */}
                <div className="relative flex-grow flex items-center justify-center bg-black/40 overflow-hidden min-h-[350px] sm:min-h-[500px]">
                  <img
                    src={filteredItems[activeLightboxIndex].imageUrl}
                    alt={filteredItems[activeLightboxIndex].title}
                    className="max-h-[65vh] w-auto max-w-full object-contain filter contrast-110"
                  />

                  {/* Navigation Arrows */}
                  <button
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-sm bg-black/70 hover:bg-[#DC2626] text-white border border-white/10 transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-sm bg-black/70 hover:bg-[#DC2626] text-white border border-white/10 transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Lightbox Footer Caption */}
                <div className="p-4 sm:p-6 bg-[#141418] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-xs bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-wider">
                        {filteredItems[activeLightboxIndex].category}
                      </span>
                      <h4 className="font-oswald text-xl text-white font-bold uppercase tracking-wide">
                        {filteredItems[activeLightboxIndex].title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-300">
                      {filteredItems[activeLightboxIndex].caption}
                    </p>
                  </div>
                  
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest whitespace-nowrap">
                    {activeLightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
