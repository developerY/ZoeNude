import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface QuietConfidenceSectionProps {
  onShopCollection: () => void;
  onOpenQuiz: () => void;
}

export const QuietConfidenceSection: React.FC<QuietConfidenceSectionProps> = ({
  onShopCollection,
  onOpenQuiz,
}) => {
  return (
    <section className="bg-gradient-to-br from-[#3A2B37] via-[#463445] to-[#342C3D] text-white py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
      {/* Dreamy pastel dusk atmospheric light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[520px] h-[280px] bg-[#E8A5B8]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[460px] h-[260px] bg-[#A8C4DF]/18 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-6">
        <span className="inline-flex items-center space-x-1.5 text-[11px] font-sans font-semibold tracking-[0.24em] uppercase text-[#F1C4D2]">
          <Sparkles size={13} />
          <span>CELEBRATE YOUR NATURAL BEAUTY</span>
        </span>

        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#FDF7FA] font-normal tracking-[-0.01em]">
          Beautifully You. Naturally Free.
        </h2>

        <p className="font-sans text-sm sm:text-base text-[#EAE0E7] max-w-2xl mx-auto leading-relaxed font-light">
          Cosmetics should never make someone feel that their natural self isn&rsquo;t enough. They should make you feel even more comfortable, confident, and free to be yourself.
        </p>

        {/* 4 Affirmations Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto text-left">
          <div className="p-3.5 rounded-xl bg-[#FDF1F5]/10 border border-[#F1C4D2]/25 space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#F4C2D0] block">Mantra 01</span>
            <p className="text-xs text-[#FDF7FA] font-serif leading-snug">Feel free. Feel beautiful. Feel like you.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FEF4EC]/10 border border-[#F6CFAF]/25 space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#F8D0B2] block">Mantra 02</span>
            <p className="text-xs text-[#FDF7FA] font-serif leading-snug">Nothing to hide. Everything to love.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#EFF7F1]/10 border border-[#BBDCC6]/25 space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#C2E2CC] block">Mantra 03</span>
            <p className="text-xs text-[#FDF7FA] font-serif leading-snug">Enhance your beauty. Never hide it.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F5F0FA]/10 border border-[#D4C3EC]/25 space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#D8C8F0] block">Mantra 04</span>
            <p className="text-xs text-[#FDF7FA] font-serif leading-snug">Less hiding. More shining.</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onShopCollection}
            className="bg-[#FDF4F7] hover:bg-white text-[#2E212B] text-xs font-sans font-semibold tracking-[0.14em] uppercase px-8 py-4 rounded-[4px] shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            SHOP THE COLLECTION
          </button>

          <button
            onClick={onOpenQuiz}
            className="bg-white/5 hover:bg-white/15 text-[#FDF7FA] border border-[#EBC6D3]/60 text-xs font-sans font-semibold tracking-[0.14em] uppercase px-8 py-4 rounded-[4px] transition-all duration-200 cursor-pointer"
          >
            TAKE SHADE QUIZ
          </button>
        </div>
      </div>
    </section>
  );
};
