import React, { useState } from 'react';
import { PILLARS } from '../data/cosmeticsData';
import { Pillar } from '../types';
import { Sparkles, Check, ArrowRight, Feather, BookOpen, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NudeMagicSection } from '../components/NudeMagicSection';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { HOUSE_SUB_NAV } from '../utils/navigation';

export const ManifestoPage: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<Pillar>(PILLARS[0]);

  return (
    <div className="bg-[#FCF8FA] min-h-screen pb-24 animate-fadeIn">
      <SectionSubNav
        ariaLabel="House & Labs navigation"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'House & Tech', to: '/about' },
          { label: 'The Zoe Manifesto' },
        ]}
        items={HOUSE_SUB_NAV}
      />
      {/* Manifesto Page Banner */}
      <section className="bg-gradient-to-b from-[#FDF1F5] via-[#FAF4F8] to-[#FCF8FA] py-16 sm:py-20 border-b border-[#E9DCE6] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 text-[11px] font-sans font-semibold tracking-[0.2em] text-[#8C4B5E] uppercase">
            <Link to="/about" className="hover:text-[#261E24] transition-colors flex items-center space-x-1">
              <span>ABOUT</span>
            </Link>
            <span className="text-[#A89AA4]">/</span>
            <span className="text-[#261E24]">THE MANIFESTO</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#261E24] font-normal max-w-3xl mx-auto leading-tight">
            Beautifully You. Naturally Free.
          </h1>

          <p className="font-serif text-lg sm:text-xl text-[#8C4B5E] italic max-w-2xl mx-auto font-normal">
            Celebrate Your Natural Beauty.
          </p>

          <div className="p-5 bg-white/95 rounded-2xl border border-[#E8D5E0] shadow-xs max-w-2xl mx-auto mt-4">
            <p className="font-serif italic text-sm sm:text-base text-[#261E24] leading-relaxed">
              &ldquo;Cosmetics should never make someone feel that their natural self isn&rsquo;t enough. They should make someone feel even more comfortable, confident, and free to be themselves.&rdquo;
            </p>
            <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-[#8C4B5E] uppercase block mt-2">
              ZOE · NUDE COSMETICS
            </span>
          </div>

          {/* Official Brand Crest Banner */}
          <div className="pt-6 max-w-md mx-auto">
            <div className="rounded-2xl overflow-hidden border border-[#E9DCE6] shadow-sm bg-[#FAF0F4]">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/image_3527ead4.png`}
                alt="ZOE · Nude Cosmetics Brand Crest"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why We Believe Nude Makeup Is Magic */}
      <NudeMagicSection />

      {/* The 5 Pillars Full Exhibition */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f] block mb-1">
              THE DOCTRINE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E]">
              Five Foundational Truths
            </h2>
          </div>
          <p className="text-xs font-sans text-[#6E625D] max-w-md">
            Click on any pillar to inspect its formulation standard, physiological rationale, and dermatological integrity.
          </p>
        </div>

        {/* Pillars Grid matching Image_8 and Image_9 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Pillar 01 */}
          <div
            onClick={() => setSelectedPillar(PILLARS[0])}
            className={`lg:col-span-7 rounded-2xl p-8 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
              selectedPillar.number === '01'
                ? 'bg-white border-[#2B211E] shadow-xl ring-1 ring-[#2B211E]'
                : 'bg-white border-[#E8DFD5] hover:border-[#85513f] shadow-xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D]">
                  {PILLARS[0].number} / {PILLARS[0].tag}
                </span>
                {PILLARS[0].badge && (
                  <span className="px-2.5 py-0.5 text-[10px] font-sans font-semibold uppercase rounded-full bg-[#EAF2EC] text-[#2F6B43] border border-[#d2e3d7]">
                    {PILLARS[0].badge}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7 space-y-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#2B211E]">
                    {PILLARS[0].title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#4E4542] leading-relaxed">
                    {PILLARS[0].description}
                  </p>
                  <p className="text-xs text-[#6E625D] italic pt-2 border-t border-[#F0EEE8]">
                    {PILLARS[0].extendedStory}
                  </p>
                </div>

                <div className="sm:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF6F0] border border-[#E8DFD5]">
                  <img
                    src={PILLARS[0].image}
                    alt={PILLARS[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 02 */}
          <div
            onClick={() => setSelectedPillar(PILLARS[1])}
            className={`lg:col-span-5 rounded-2xl p-7 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
              selectedPillar.number === '02'
                ? 'bg-white border-[#2B211E] shadow-xl ring-1 ring-[#2B211E]'
                : 'bg-white border-[#E8DFD5] hover:border-[#85513f] shadow-xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D]">
                  {PILLARS[1].number} · {PILLARS[1].tag}
                </span>
                {PILLARS[1].badge && (
                  <span className="px-2.5 py-0.5 text-[10px] font-sans font-semibold uppercase rounded-full bg-[#f4ece7] text-[#85513f]">
                    {PILLARS[1].badge}
                  </span>
                )}
              </div>

              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#FAF6F0] border border-[#E8DFD5] mb-4">
                <img
                  src={PILLARS[1].image}
                  alt={PILLARS[1].title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl text-[#2B211E] mb-2">
                {PILLARS[1].title}
              </h3>
              <p className="font-sans text-xs text-[#4E4542] leading-relaxed">
                {PILLARS[1].description}
              </p>
            </div>
          </div>

          {/* Pillar 03 */}
          <div
            onClick={() => setSelectedPillar(PILLARS[2])}
            className={`lg:col-span-4 rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
              selectedPillar.number === '03'
                ? 'bg-white border-[#2B211E] shadow-xl ring-1 ring-[#2B211E]'
                : 'bg-white border-[#E8DFD5] hover:border-[#85513f] shadow-xs'
            }`}
          >
            <div>
              <span className="text-[11px] font-sans font-semibold tracking-wider uppercase text-[#6E625D] block mb-2">
                {PILLARS[2].number} · {PILLARS[2].tag}
              </span>
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#FAF6F0] border border-[#E8DFD5] mb-4">
                <img
                  src={PILLARS[2].image}
                  alt={PILLARS[2].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-lg text-[#2B211E] mb-2">
                {PILLARS[2].title}
              </h3>
              <p className="font-sans text-xs text-[#4E4542] leading-relaxed">
                {PILLARS[2].description}
              </p>
            </div>
          </div>

          {/* Pillar 04 */}
          <div
            onClick={() => setSelectedPillar(PILLARS[3])}
            className={`lg:col-span-4 rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
              selectedPillar.number === '04'
                ? 'bg-white border-[#2B211E] shadow-xl ring-1 ring-[#2B211E]'
                : 'bg-white border-[#E8DFD5] hover:border-[#85513f] shadow-xs'
            }`}
          >
            <div>
              <span className="text-[11px] font-sans font-semibold tracking-wider uppercase text-[#6E625D] block mb-2">
                {PILLARS[3].number} · {PILLARS[3].tag}
              </span>
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#FAF6F0] border border-[#E8DFD5] mb-4">
                <img
                  src={PILLARS[3].image}
                  alt={PILLARS[3].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-lg text-[#2B211E] mb-2">
                {PILLARS[3].title}
              </h3>
              <p className="font-sans text-xs text-[#4E4542] leading-relaxed">
                {PILLARS[3].description}
              </p>
            </div>
          </div>

          {/* Pillar 05 */}
          <div
            onClick={() => setSelectedPillar(PILLARS[4])}
            className={`lg:col-span-4 rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between bg-gradient-to-br from-[#3A2B37] via-[#463445] to-[#342C3D] text-white ${
              selectedPillar.number === '05'
                ? 'border-[#F0B8C7] shadow-2xl ring-2 ring-[#F0B8C7]'
                : 'border-[#57455A] hover:border-[#E7B5C4]'
            }`}
          >
            <div>
              <span className="text-[11px] font-sans font-semibold tracking-wider uppercase text-[#F0B8C7] block mb-2">
                {PILLARS[4].number} · {PILLARS[4].tag}
              </span>
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#2D2230] border border-[#57455A] mb-4">
                <img
                  src={PILLARS[4].image}
                  alt={PILLARS[4].title}
                  className="w-full h-full object-cover filter brightness-95"
                />
              </div>
              <h3 className="font-serif text-lg text-[#FDF7FA] mb-2">
                {PILLARS[4].title}
              </h3>
              <p className="font-sans text-xs text-[#E7DCEB] leading-relaxed">
                {PILLARS[4].description}
              </p>
            </div>
          </div>
        </div>

        {/* Selected Pillar Detailed Rationale */}
        <div className="mt-14 bg-white rounded-2xl p-8 sm:p-10 border border-[#E9DCE6] shadow-sm">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#8C4B5E] block">
              DETAILED PERSPECTIVE · PILLAR {selectedPillar.number}
            </span>
            <h3 className="font-serif text-3xl text-[#261E24]">
              {selectedPillar.title}
            </h3>
            <p className="font-sans text-sm text-[#4E444B] leading-relaxed">
              {selectedPillar.extendedStory}
            </p>

            <div className="pt-6 border-t border-[#F2E9F0] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs text-[#3F6451]">
                <ShieldCheck size={16} />
                <span>100% Leaping Bunny Certified Vegan & Biomimetic Squalane Base</span>
              </div>
              <Link
                to="/shop"
                className="bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA] text-xs font-semibold px-6 py-2.5 rounded-lg tracking-wider uppercase transition-colors"
              >
                Experience the Formulations →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
