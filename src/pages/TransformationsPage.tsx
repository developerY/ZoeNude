import React from 'react';
import { SKIN_CONCERN_GUIDES, SkinConcernGuide } from '../data/studioGuidanceData';
import { STUDIO_GUIDE_IMAGES } from '../data/studioGuidanceImages';
import { ALL_SHADES } from '../data/cosmeticsData';
import { Sparkles, Check, ArrowRight, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { STUDIO_SUB_NAV } from '../utils/navigation';

const CARD_THEME: Record<
  SkinConcernGuide['accentTheme'],
  { panel: string; badge: string; eyebrow: string }
> = {
  blush: {
    panel: 'bg-[#FDF1F5] border-[#EED8E1]',
    badge: 'bg-[#FDF1F5] text-[#8C4B5E] border-[#EED8E1]',
    eyebrow: 'text-[#8C4B5E]',
  },
  peach: {
    panel: 'bg-[#FEF4EC] border-[#EEDAC9]',
    badge: 'bg-[#FEF4EC] text-[#8E5240] border-[#EEDAC9]',
    eyebrow: 'text-[#8E5240]',
  },
  lavender: {
    panel: 'bg-[#F5F0FA] border-[#E2D6EE]',
    badge: 'bg-[#F5F0FA] text-[#5D4B7A] border-[#E2D6EE]',
    eyebrow: 'text-[#5D4B7A]',
  },
  sage: {
    panel: 'bg-[#EDF6F0] border-[#D4E7DA]',
    badge: 'bg-[#EDF6F0] text-[#3F6451] border-[#D4E7DA]',
    eyebrow: 'text-[#3F6451]',
  },
};

export const TransformationsPage: React.FC = () => {
  return (
    <div className="bg-[#FCF8FA] min-h-screen pb-24 animate-fadeIn">
      <SectionSubNav
        ariaLabel="Complexion Studio pages"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Complexion Studio', to: '/studio' },
          { label: 'How It Helps' },
        ]}
        items={STUDIO_SUB_NAV}
      />
      {/* Page Banner */}
      <section className="bg-gradient-to-b from-[#F4EEFA] via-[#FDF1F5] to-[#FCF8FA] py-14 sm:py-20 border-b border-[#E9DCE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center space-x-2 text-[10px] font-sans font-semibold tracking-[0.2em] text-[#5D4B7A] uppercase">
            <Sparkles size={14} />
            <span>HOW ZOENUDE FORMULATIONS HELP</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#261E24] font-normal">
            Still You. In Every Light.
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#4E444B] max-w-2xl mx-auto leading-relaxed">
            Practical examples of how our breathable bio-lipid formulas are designed to support common skin needs during open development—without heavy silicone masking or fabricated before-and-after claims.
          </p>
          <div className="pt-3">
            <Link
              to="/studio#interactive-transformations"
              className="inline-flex items-center space-x-2 text-xs font-semibold text-[#8C4B5E] hover:text-[#261E24] bg-white/90 px-4 py-2 rounded-lg border border-[#E8D5E0] transition-colors"
            >
              <span>Open Interactive Complexion Studio &amp; Shade Finder</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* Product-Help Examples Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SKIN_CONCERN_GUIDES.map((guide) => {
            const theme = CARD_THEME[guide.accentTheme];
            const matchedShade = ALL_SHADES.find((s) => s.code === guide.shadeCode);
            return (
              <article
                key={guide.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#E9DCE6] shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#FAF4F7] border-b border-[#E9DCE6]">
                  <img
                    src={STUDIO_GUIDE_IMAGES[guide.imageKey]}
                    alt={guide.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center space-x-1.5 bg-white/92 backdrop-blur-md text-[#261E24] text-[10px] font-sans font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-[#E9DCE6]">
                    <FlaskConical size={11} className="text-[#8C4B5E]" />
                    <span>Example {guide.number} · {guide.category}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${theme.badge}`}>
                        {guide.concern}
                      </span>
                      {matchedShade && (
                        <span className="inline-flex items-center space-x-1.5 text-[11px] font-sans font-medium text-[#4E444B] flex-shrink-0">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: matchedShade.hex }}
                            aria-hidden="true"
                          />
                          <span>Shade {guide.shadeCode}</span>
                        </span>
                      )}
                    </div>

                    <h2 className="font-serif text-2xl text-[#261E24] leading-snug">
                      {guide.title}
                    </h2>

                    <div className="space-y-2.5">
                      <div className="p-3.5 rounded-xl bg-[#FCF8FA] border border-[#E9DCE6]">
                        <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#6B5B66] block mb-0.5">
                          Common Challenge
                        </span>
                        <p className="font-sans text-xs text-[#4E444B] leading-relaxed">
                          {guide.challenge}
                        </p>
                      </div>

                      <div className={`p-3.5 rounded-xl border ${theme.panel}`}>
                        <span className={`text-[10px] font-sans font-bold uppercase tracking-wider block mb-0.5 ${theme.eyebrow}`}>
                          How ZoeNude Helps
                        </span>
                        <p className="font-sans text-xs text-[#261E24] leading-relaxed">
                          {guide.howProductHelps}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#6B5B66] block">
                        Suggested ZoeNude Routine
                      </span>
                      <ol className="space-y-1.5">
                        {guide.routine.map((step, idx) => (
                          <li key={idx} className="text-xs font-sans text-[#4E444B] flex items-start space-x-2">
                            <span className={`font-mono font-bold ${theme.eyebrow}`}>0{idx + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E9DCE6] flex items-center justify-between gap-3">
                    <span className="text-[11px] font-sans text-[#3F6451] font-medium flex items-center space-x-1.5">
                      <Check size={14} className="flex-shrink-0" />
                      <span>{guide.shadeName} · {guide.undertone}</span>
                    </span>
                    <Link
                      to="/studio#interactive-transformations"
                      className="inline-flex items-center space-x-1.5 text-xs font-sans font-semibold text-[#3A2B35] hover:text-[#8C4B5E] transition-colors flex-shrink-0"
                    >
                      <span>View in Studio</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* The Science & Comparative Matrix */}
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-[#E8DFD5] shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#85513f] block">
              CLINICAL BIOMIMETICS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E]">
              Living Skin vs Traditional Masking
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#6E625D]">
              A side-by-side comparison of physiological behavior on epidermal tissue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-[#FDF4F6] border border-[#EED8E1] space-y-4">
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#93000a] block">
                Standard Polymer Foundation
              </span>
              <ul className="space-y-3 text-xs font-sans text-[#4E444B]">
                <li className="flex items-start space-x-2">
                  <span className="text-[#93000a] font-bold">✕</span>
                  <span><strong>Titanium dioxide opacity:</strong> creates a flat, chalky mask that hides bone structure and smiles.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#93000a] font-bold">✕</span>
                  <span><strong>Volatile silicones:</strong> evaporate after 2 hours, leaving concentrated powder clinging to fine crevices.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#93000a] font-bold">✕</span>
                  <span><strong>Occlusive film:</strong> blocks natural perspiration, triggering midday sebum breakthrough and oxidization.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#EFF7F2] border border-[#3F6451] space-y-4">
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#3F6451] block">
                ZOE Biomimetic Formula (Nude Cosmetics)
              </span>
              <ul className="space-y-3 text-xs font-sans text-[#261E24]">
                <li className="flex items-start space-x-2">
                  <Check size={16} className="text-[#3F6451] flex-shrink-0 mt-0.5" />
                  <span><strong>Bio-identical squalane:</strong> dissolves onto contact, fusing with the living lipid mantle with zero white cast.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check size={16} className="text-[#3F6451] flex-shrink-0 mt-0.5" />
                  <span><strong>Tri-ceramide complex:</strong> reinforces epidermal moisture retention over 16 continuous hours.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check size={16} className="text-[#3F6451] flex-shrink-0 mt-0.5" />
                  <span><strong>Micro-ground mineral oxides:</strong> let authentic freckles, expressions, and living skin luminescence breathe.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link
              to="/shade-finder"
              className="bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA] text-xs font-semibold px-8 py-3.5 rounded-lg tracking-wider uppercase transition-colors inline-flex items-center space-x-2"
            >
              <span>Find Your Living Match</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
