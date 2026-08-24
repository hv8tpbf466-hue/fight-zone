import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Programs } from './components/Programs';
import { Conditioning } from './components/Conditioning';
import { WhoCanTrain } from './components/WhoCanTrain';
import { Experience } from './components/Experience';
import { SocialProof } from './components/SocialProof';
import { Gallery } from './components/Gallery';
import { FAQ } from './components/FAQ';
import { Location } from './components/Location';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { QuickInquiryModal } from './components/QuickInquiryModal';
import { ProgramDetailModal } from './components/ProgramDetailModal';
import { ProgramItem } from './types';
import { GYM_INFO, BOXING_PROGRAMS } from './data/gymData';

export default function App() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState<string>('fundamentals');
  const [detailedProgram, setDetailedProgram] = useState<ProgramItem | null>(null);

  const handleOpenInquiry = (programId?: string) => {
    if (programId && programId !== 'general') {
      setSelectedProgramId(programId);
    }
    setInquiryModalOpen(true);
  };

  const handleSelectProgramDetail = (program: ProgramItem) => {
    setDetailedProgram(program);
  };

  const handleDirectProgramInquiry = (programId: string) => {
    const prog = BOXING_PROGRAMS.find((p) => p.id === programId);
    const title = prog ? prog.title : 'Boxing Training';
    const text = encodeURIComponent(
      `Hi The Fight Zone Egypt! I would like to inquire about the ${title} program in New Cairo.`
    );
    window.open(`https://wa.me/201287005222?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F7] flex flex-col font-sans selection:bg-[#DC2626] selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenInquiry={handleOpenInquiry} />

      {/* Main Page Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onStartTraining={() => handleOpenInquiry()} />

        {/* 2. About Section ("MORE THAN A GYM.") */}
        <About onStartTraining={() => handleOpenInquiry()} />

        {/* 3. Boxing Training Section (Main section - "LEARN TO BOX. TRAIN TO PERFORM.") */}
        <Programs
          onSelectProgram={handleSelectProgramDetail}
          onInquire={handleDirectProgramInquiry}
        />

        {/* 4. Fitness & Conditioning ("BUILD THE ENGINE.") */}
        <Conditioning onStartTraining={() => handleOpenInquiry()} />

        {/* 5. Who Can Train? */}
        <WhoCanTrain onStartTraining={() => handleOpenInquiry()} />

        {/* 6. The Fight Zone Experience ("STEP INTO THE ZONE.") */}
        <Experience />

        {/* 7. Gallery (Masonry with categories & Lightbox) */}
        <Gallery />

        {/* 8. Social Proof & Reviews ("BUILT FOR PEOPLE WHO TAKE TRAINING SERIOUSLY.") */}
        <SocialProof />

        {/* 9. FAQ / Training Preparation */}
        <FAQ />

        {/* 10. Location ("VISIT US") */}
        <Location />

        {/* 11. Final Dramatic CTA ("READY TO ENTER THE ZONE?") */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile Quick Actions Bar (CALL, WHATSAPP, DIRECTIONS) */}
      <MobileStickyBar />

      {/* Interactive Inquiries & Details Modals */}
      <QuickInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        initialProgramId={selectedProgramId}
      />

      <ProgramDetailModal
        program={detailedProgram}
        onClose={() => setDetailedProgram(null)}
        onInquire={handleDirectProgramInquiry}
      />
    </div>
  );
}
