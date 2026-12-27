import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ALL_SHADES, PRODUCTS } from '../data/cosmeticsData';
import {
  SKIN_CONCERN_GUIDES,
  STUDIO_PRACTICAL_BENEFITS,
  SkinConcernGuide,
} from '../data/studioGuidanceData';
import { STUDIO_GUIDE_IMAGES } from '../data/studioGuidanceImages';
import { Shade, Product } from '../types';
import { YouTubeCoverPlayer } from '../components/YouTubeCoverPlayer';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { STUDIO_SUB_NAV } from '../utils/navigation';
import {
  Sparkles,
  ShieldCheck,
  Gift,
  Droplets,
  Check,
  ArrowRight,
  Info,
  Sparkle,
  Leaf,
  Recycle,
  PackageCheck,
  FlaskConical
} from 'lucide-react';

interface ComplexionStudioPageProps {
  onAddToCart: (product: Product, shade: Shade) => void;
  onOpenQuizModal: () => void;
  onQuickView?: (product: Product) => void;
}

const GUIDE_ACCENT_STYLES: Record<
  SkinConcernGuide['accentTheme'],
  { panel: string; badge: string; eyebrow: string; stepBadge: string }
> = {
  blush: {
    panel: 'bg-[#FDF1F5] border-[#EED8E1]',
    badge: 'bg-[#FDF1F5] text-[#8C4B5E] border-[#EED8E1]',
    eyebrow: 'text-[#8C4B5E]',
    stepBadge: 'bg-[#FDF1F5] text-[#8C4B5E] border-[#EED8E1]',
  },
  peach: {
    panel: 'bg-[#FEF4EC] border-[#EEDAC9]',
    badge: 'bg-[#FEF4EC] text-[#8E5240] border-[#EEDAC9]',
    eyebrow: 'text-[#8E5240]',
    stepBadge: 'bg-[#FEF4EC] text-[#8E5240] border-[#EEDAC9]',
  },
  lavender: {
    panel: 'bg-[#F5F0FA] border-[#E2D6EE]',
    badge: 'bg-[#F5F0FA] text-[#5D4B7A] border-[#E2D6EE]',
    eyebrow: 'text-[#5D4B7A]',
    stepBadge: 'bg-[#F5F0FA] text-[#5D4B7A] border-[#E2D6EE]',
  },
  sage: {
    panel: 'bg-[#EDF6F0] border-[#D4E7DA]',
    badge: 'bg-[#EDF6F0] text-[#3F6451] border-[#D4E7DA]',
    eyebrow: 'text-[#3F6451]',
    stepBadge: 'bg-[#EDF6F0] text-[#3F6451] border-[#D4E7DA]',
  },
};

const BENEFIT_CARD_STYLES: Record<
  'blush' | 'lavender' | 'sage',
  { card: string; badge: string; accent: string }
> = {
  blush: {
    card: 'bg-gradient-to-b from-white to-[#FDF4F7] border-[#EED8E1]',
    badge: 'bg-[#FDF1F5] text-[#8C4B5E] border-[#EED8E1]',
    accent: 'text-[#8C4B5E]',
  },
  lavender: {
    card: 'bg-gradient-to-b from-white to-[#F7F3FB] border-[#E2D6EE]',
    badge: 'bg-[#F5F0FA] text-[#5D4B7A] border-[#E2D6EE]',
    accent: 'text-[#5D4B7A]',
  },
  sage: {
    card: 'bg-gradient-to-b from-white to-[#F1F8F3] border-[#D4E7DA]',
    badge: 'bg-[#EDF6F0] text-[#3F6451] border-[#D4E7DA]',
    accent: 'text-[#3F6451]',
  },
};

export const ComplexionStudioPage: React.FC<ComplexionStudioPageProps> = ({
  onAddToCart,
  onOpenQuizModal,
  onQuickView
}) => {
  // Shade Selector State
  const [selectedSpectrum, setSelectedSpectrum] = useState<'Fair' | 'Light-Med' | 'Tan' | 'Deep'>('Light-Med');
  const [selectedUndertone, setSelectedUndertone] = useState<string>('ALL');
  const [selectedShade, setSelectedShade] = useState<Shade>(
    ALL_SHADES.find((s) => s.code === '04') || ALL_SHADES[4]
  );
  const [addedToast, setAddedToast] = useState(false);
  const [sampleTrioToast, setSampleTrioToast] = useState(false);

  // Product Guidance Example State
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [guideAddedShadeCode, setGuideAddedShadeCode] = useState<string | null>(null);

  // Routine Matrix Step Selections
  const [selectedPrimer] = useState(PRODUCTS[4]); // Primer
  const [selectedFoundation] = useState(PRODUCTS[0]); // Skin Veil
  const [selectedLip] = useState(PRODUCTS[1]); // Lip Cashmere
  const [routineAddedToast, setRoutineAddedToast] = useState(false);

  const spectrums: ('Fair' | 'Light-Med' | 'Tan' | 'Deep')[] = ['Fair', 'Light-Med', 'Tan', 'Deep'];
  const undertones = ['ALL', 'Warm', 'Neutral', 'Cool', 'Olive'];

  const location = useLocation();

  // Handle URL query parameter or hash deep linking
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const view = params.get('view') || params.get('tab');
    if (view === 'shade-finder' || view === 'shades') {
      const el = document.getElementById('shade-finder-matrix');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (view === 'transformations' || view === 'before-after') {
      const el = document.getElementById('interactive-transformations');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (view === 'trio' || view === 'sample') {
      const el = document.getElementById('sample-trio-builder');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (view === 'ritual') {
      const el = document.getElementById('ritual-matrix');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.search]);

  // Filtered shades
  const visibleShades = ALL_SHADES.filter((s) => {
    const matchesSpectrum = s.spectrum === selectedSpectrum;
    const matchesUndertone = selectedUndertone === 'ALL' || s.undertone === selectedUndertone;
    return matchesSpectrum && matchesUndertone;
  });

  // Calculate adjacent trio shades for the customizer
  const currentShadeIndex = ALL_SHADES.findIndex((s) => s.id === selectedShade.id);
  const prevShade = currentShadeIndex > 0 ? ALL_SHADES[currentShadeIndex - 1] : ALL_SHADES[1];
  const nextShade = currentShadeIndex < ALL_SHADES.length - 1 ? ALL_SHADES[currentShadeIndex + 1] : ALL_SHADES[ALL_SHADES.length - 2];
  const sampleTrio = [prevShade, selectedShade, nextShade];

  const handleAddFullBottle = () => {
    onAddToCart(selectedFoundation, selectedShade);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2400);
  };

  const handleAddSampleTrio = () => {
    onAddToCart(
      {
        ...selectedFoundation,
        id: `trio-${selectedShade.id}`,
        title: `Atelier Shade Trio Card (${selectedShade.code} + Sisters)`,
        price: 12
      },
      selectedShade
    );
    setSampleTrioToast(true);
    setTimeout(() => setSampleTrioToast(false), 2400);
  };

  const handleAddCompleteRoutine = () => {
    onAddToCart(selectedPrimer, selectedPrimer.shades[0]);
    onAddToCart(selectedFoundation, selectedShade);
    onAddToCart(selectedLip, selectedLip.shades[0]);
    setRoutineAddedToast(true);
    setTimeout(() => setRoutineAddedToast(false), 2600);
  };

  const currentGuide = SKIN_CONCERN_GUIDES[activeCaseIndex];
  const currentGuideShade =
    ALL_SHADES.find((s) => s.code === currentGuide.shadeCode) || ALL_SHADES[0];
  const currentGuideTheme = GUIDE_ACCENT_STYLES[currentGuide.accentTheme];

  const handleAddGuideShade = () => {
    onAddToCart(selectedFoundation, currentGuideShade);
    setGuideAddedShadeCode(currentGuideShade.code);
    setTimeout(() => setGuideAddedShadeCode(null), 2400);
  };

  const handleLoadGuideShadeInFinder = () => {
    setSelectedSpectrum(currentGuideShade.spectrum);
    setSelectedUndertone('ALL');
    setSelectedShade(currentGuideShade);
    const finderEl = document.getElementById('shade-finder-matrix');
    if (finderEl) {
      finderEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#FEF6F2] via-[#FCF8FA] to-[#F3F8F5] min-h-screen animate-fadeIn text-[#261E24] relative">
      <SectionSubNav
        ariaLabel="Complexion Studio pages"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Complexion Studio' },
        ]}
        items={STUDIO_SUB_NAV}
      />
      {/* Oceanic Shell & Shore Muse Ambient Fixed Background */}
      <div
        className="fixed inset-0 pointer-events-none -z-10 bg-cover bg-center opacity-[0.06] filter saturate-[1.25]"
        style={{
          backgroundImage: `url('${import.meta.env.BASE_URL}assets/aistudio/image_3527ead4.png')`,
        }}
      />

      {/* Editorial Hero Header with Seashell Mermaid Background */}
      <section
        className="relative py-20 sm:py-28 border-b border-[#E9DCE6] overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${import.meta.env.BASE_URL}assets/aistudio/image_3527ead4.png')`,
        }}
      >
        {/* Editorial Ambient Scrim Overlay for optimal contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FEF3EC]/88 via-[#FDF1F5]/84 to-[#F5F0FA]/92 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-white/20 to-white/60 pointer-events-none" />

        {/* Ambient color blooms */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E6A4B4]/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#B9D8C2]/22 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.25em] text-[#85513f] uppercase bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#d8a48f]/40 shadow-xs">
              <Sparkles size={13} className="text-[#85513f]" />
              <span>THE ATELIER COMPLEXION STUDIO · 2027</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#261E24] font-normal leading-[1.12]">
              Shade Intelligence &amp; How ZoeNude Formulations Help
            </h1>

            <p className="font-sans text-xs sm:text-sm text-[#4E444B] leading-relaxed max-w-2xl mx-auto">
              Welcome to the ZOE Complexion Atelier. Explore our 24 biomimetic living skin shades, see practical examples of how ZoeNude formulations support common skin needs, and build your home swatch trio.
            </p>

            {/* Quick studio action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={onOpenQuizModal}
                className="bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA] text-xs font-semibold px-7 py-3.5 rounded-lg tracking-wider uppercase transition-all shadow-sm flex items-center space-x-2 group"
              >
                <Sparkle size={14} className="text-[#F0B8C7]" />
                <span>Launch 90-Sec Shade Diagnostic</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#interactive-transformations"
                className="bg-white/95 hover:bg-[#FAF0F4] text-[#261E24] border border-[#E7DAE2] text-xs font-semibold px-6 py-3.5 rounded-lg tracking-wider uppercase transition-colors shadow-xs"
              >
                Explore How ZoeNude Helps ↓
              </a>
            </div>

            {/* Value guarantees */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-[11px] font-sans text-[#6E625D]">
              <span className="flex items-center space-x-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-[#E8DFD5]/60 shadow-2xs">
                <ShieldCheck size={15} className="text-[#85513f]" />
                <span>Free Shade Exchange Guarantee</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-[#E8DFD5]/60 shadow-2xs">
                <Gift size={15} className="text-[#85513f]" />
                <span>Complimentary Trio Swatch Card</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-[#E8DFD5]/60 shadow-2xs">
                <Droplets size={15} className="text-[#85513f]" />
                <span>94% Bio-Identical Lipid Mantle</span>
              </span>
            </div>

            {/* Studio Artwork Attribution Badge */}
            <div className="pt-2">
              <span className="inline-flex items-center space-x-1.5 text-[10px] font-sans text-[#85513f] bg-white/70 backdrop-blur-xs px-3 py-0.5 rounded-full border border-[#E8DFD5]/70">
                <Sparkles size={10} className="text-[#85513f]" />
                <span>Atelier Muse &middot; Living Vitality Emerging From Seashell</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Studio On-Page Jump Bar */}
      <nav aria-label="On-page studio sections" className="sticky top-[76px] z-30 bg-[#FCF8FA]/95 backdrop-blur-md border-b border-[#E9DCE6] py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto scrollbar-none py-0.5">
            {[
              { id: 'shade-finder-matrix', label: '01 · Shade Finder' },
              { id: 'interactive-transformations', label: '02 · How It Helps' },
              { id: 'sample-trio-builder', label: '03 · Swatch Trio Builder' },
              { id: 'ritual-matrix', label: '04 · Living Skin Ritual' },
              { id: 'clinical-study', label: '05 · Biomimetic Science' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="whitespace-nowrap px-3.5 py-1.5 rounded-lg text-[11px] font-sans font-medium text-[#4E444B] hover:text-[#261E24] hover:bg-[#FAF0F4] transition-colors border border-[#E9DCE6] hover:border-[#C98DA0]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-20">

        {/* SECTION 1: INTERACTIVE SHADE FINDER & TONE MATRIX */}
        <section id="shade-finder-matrix" className="scroll-mt-24">
          <div className="bg-white rounded-2xl p-6 sm:p-10 lg:p-12 border border-[#E8DFD5] shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-[#F0EEE8] gap-4">
              <div>
                <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#85513f] block mb-1">
                  MODULE 01 · COLOR SCIENCE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E] font-normal">
                  The 24 Biomimetic Shade Matrix
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#6E625D] mt-1 max-w-xl">
                  Formulated without chalky titanium dioxide. Select your depth spectrum and filter by vascular undertone to discover your living skin match.
                </p>
              </div>

              <button
                onClick={onOpenQuizModal}
                className="inline-flex items-center space-x-2 text-xs font-semibold text-[#85513f] hover:text-[#2B211E] tracking-wider uppercase transition-colors self-start md:self-auto py-1"
              >
                <span>Prefer a guided diagnosis?</span>
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Filter Controls and Interactive Swatch Palette */}
              <div className="lg:col-span-7 space-y-7">
                {/* 1. Depth Spectrum Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[#6E625D]">
                      1. SELECT SKIN DEPTH SPECTRUM:
                    </label>
                    <span className="text-[11px] font-medium text-[#85513f]">
                      Current: {selectedSpectrum}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 p-1.5 bg-[#FAF6F0] rounded-xl border border-[#E8DFD5]">
                    {spectrums.map((spectrum) => (
                      <button
                        key={spectrum}
                        onClick={() => {
                          setSelectedSpectrum(spectrum);
                          const first = ALL_SHADES.find((s) => s.spectrum === spectrum);
                          if (first) setSelectedShade(first);
                        }}
                        className={`py-2.5 text-xs font-sans font-semibold tracking-wider rounded-lg transition-all ${
                          selectedSpectrum === spectrum
                            ? 'bg-[#2B211E] text-white shadow-sm'
                            : 'text-[#4E4542] hover:text-[#2B211E] hover:bg-white/60'
                        }`}
                      >
                        {spectrum}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Undertone Filter */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[#6E625D]">
                      2. FILTER BY VASCULAR UNDERTONE:
                    </label>
                    <span className="text-[11px] text-[#6E625D]">
                      {visibleShades.length} shades visible
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {undertones.map((tone) => (
                      <button
                        key={tone}
                        onClick={() => setSelectedUndertone(tone)}
                        className={`px-3.5 py-1.5 text-xs font-sans rounded-full border transition-all ${
                          selectedUndertone === tone
                            ? 'bg-[#85513f] text-white border-[#85513f]'
                            : 'bg-white text-[#4E4542] border-[#E8DFD5] hover:border-[#85513f]'
                        }`}
                      >
                        {tone === 'ALL' ? 'All Undertones' : `${tone} Tone`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Interactive Swatches Display */}
                <div className="p-6 bg-[#FAF6F0] rounded-2xl border border-[#E8DFD5] space-y-4">
                  <div className="flex items-center justify-between text-xs font-sans border-b border-[#E8DFD5]/60 pb-3">
                    <span className="text-[#2B211E]">
                      Inspecting:{' '}
                      <strong className="text-[#85513f] font-semibold">
                        Shade {selectedShade.code} · {selectedShade.name}
                      </strong>
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white text-[#85513f] border border-[#E8DFD5]">
                      {selectedShade.undertone} undertone
                    </span>
                  </div>

                  <div className="flex items-center space-x-3.5 overflow-x-auto py-2.5 px-1">
                    {visibleShades.map((shade) => {
                      const isSelected = selectedShade.id === shade.id;
                      return (
                        <button
                          key={shade.id}
                          onClick={() => setSelectedShade(shade)}
                          aria-label={`Select shade ${shade.code} ${shade.name}`}
                          className="group relative flex flex-col items-center flex-shrink-0 focus:outline-none"
                        >
                          <div
                            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full transition-all duration-200 shadow-inner flex items-center justify-center ${
                              isSelected
                                ? 'ring-2 ring-[#2B211E] ring-offset-2 ring-offset-white scale-110'
                                : 'hover:scale-105 border border-black/10'
                            }`}
                            style={{ backgroundColor: shade.hex }}
                          >
                            {isSelected && (
                              <Check size={16} className="text-[#2B211E] drop-shadow-sm" />
                            )}
                          </div>
                          <span className="text-[10px] font-sans font-medium text-[#6E625D] mt-2 group-hover:text-[#2B211E]">
                            {shade.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-[11px] font-sans text-[#6E625D] italic">
                    &ldquo;{selectedShade.description}&rdquo;
                  </p>
                </div>

                {/* Micro Shade Advisory Callout */}
                <div className="p-4 bg-[#FAF0E6]/50 rounded-xl border border-[#d8a48f]/30 flex items-start space-x-3 text-xs">
                  <Info size={16} className="text-[#85513f] flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="font-semibold text-[#2B211E]">The ZOE Melt Test:</span>
                    <p className="text-[#6E625D] text-[11px] leading-relaxed">
                      Our organic squalane base adapts by 0.5 tone within 90 seconds as it absorbs your skin temperature. When in doubt between two shades, both will blend harmoniously.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Selected Shade Profile & Action Card */}
              <div className="lg:col-span-5 bg-[#FAF6F0] rounded-2xl p-6 sm:p-8 border border-[#E8DFD5] space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans font-semibold tracking-wider uppercase text-[#85513f]">
                    COMPLEXION PROFILE
                  </span>
                  <span className="text-[10px] font-sans uppercase tracking-wider text-[#6E625D] bg-white px-2 py-0.5 rounded border border-[#E8DFD5]">
                    30 ml Refillable Glass
                  </span>
                </div>

                {/* Big Swatch Preview with product thumbnail */}
                <div className="flex items-center space-x-4">
                  <div
                    className="w-20 h-20 rounded-2xl border-2 border-white shadow-md flex-shrink-0 relative overflow-hidden"
                    style={{ backgroundColor: selectedShade.hex }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/20 pointer-events-none"></div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#85513f]">
                      SHADE N-{selectedShade.code}
                    </span>
                    <h3 className="font-serif text-2xl text-[#2B211E] leading-snug">
                      {selectedShade.name}
                    </h3>
                    <p className="text-xs font-sans text-[#6E625D]">
                      {selectedShade.spectrum} Depth · {selectedShade.undertone} Undertone
                    </p>
                  </div>
                </div>

                {/* Product formulation summary */}
                <div className="space-y-2 bg-white p-4 rounded-xl border border-[#E8DFD5] text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#F0EEE8]">
                    <span className="text-[#6E625D]">Formulation:</span>
                    <span className="font-medium text-[#2B211E]">94% Bio-Lipid Serum</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#F0EEE8]">
                    <span className="text-[#6E625D]">Finish:</span>
                    <span className="font-medium text-[#2B211E]">Living Second-Skin Dew</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6E625D]">Coverage:</span>
                    <span className="font-medium text-[#2B211E]">Sheer to Buildable Medium</span>
                  </div>
                </div>

                {/* Two Action Buttons: Full Bottle vs $12 Trio */}
                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={handleAddFullBottle}
                    className="w-full bg-[#2B211E] hover:bg-[#433430] text-white text-xs font-semibold py-3.5 rounded tracking-wider uppercase transition-all flex items-center justify-center space-x-2 shadow-sm"
                  >
                    {addedToast ? (
                      <>
                        <Check size={14} className="text-[#d8a48f]" />
                        <span>Added Shade {selectedShade.code} to Bag!</span>
                      </>
                    ) : (
                      <span>Add Full Bottle to Bag · $48</span>
                    )}
                  </button>

                  <button
                    onClick={handleAddSampleTrio}
                    className="w-full bg-white hover:bg-[#F2EDE4] text-[#2B211E] border border-[#E8DFD5] text-xs font-semibold py-3 rounded tracking-wider uppercase transition-colors flex items-center justify-center space-x-2"
                  >
                    {sampleTrioToast ? (
                      <>
                        <Check size={14} className="text-[#85513f]" />
                        <span>Trio Card Added to Bag!</span>
                      </>
                    ) : (
                      <>
                        <Gift size={13} className="text-[#85513f]" />
                        <span>Order Home Sample Trio · $12 (Refundable)</span>
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-center text-[#6E625D] pt-1">
                    *The $12 sample trio price is 100% credited toward your full bottle purchase.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: HOW ZOENUDE FORMULATIONS HELP */}
        <section id="interactive-transformations" className="scroll-mt-24 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8C4B5E] block">
              MODULE 02 · HOW ZOENUDE FORMULATIONS HELP
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#261E24] font-normal leading-tight">
              Targeted Product Guidance Across Skin Needs
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#4E444B] leading-relaxed">
              Every ZoeNude formula is currently in open formulation testing. Below are illustrative product-application examples showing how our bio-lipid textures are engineered to support four everyday skin concerns—without fabricated client claims.
            </p>
          </div>

          {/* Skin Concern Tab Switcher */}
          <div
            role="tablist"
            aria-label="Skin concern product examples"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {SKIN_CONCERN_GUIDES.map((guide, index) => {
              const isSelected = activeCaseIndex === index;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCaseIndex(index)}
                  className={`px-4 py-2 rounded-full text-xs font-sans font-semibold transition-all border ${
                    isSelected
                      ? 'bg-[#3A2B35] text-[#FDF7FA] border-[#3A2B35] shadow-sm'
                      : 'bg-white text-[#4E444B] border-[#E9DCE6] hover:border-[#C98DA0] hover:bg-[#FDF4F7]'
                  }`}
                >
                  {guide.category}
                </button>
              );
            })}
          </div>

          {/* Main Product-Help Showcase Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#E9DCE6] shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Matching Bespoke Formulation Photography */}
              <div className="lg:col-span-7 space-y-3">
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#E9DCE6] bg-[#FAF4F7] shadow-inner">
                  <img
                    src={STUDIO_GUIDE_IMAGES[currentGuide.imageKey]}
                    alt={currentGuide.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center space-x-1.5 bg-white/92 backdrop-blur-md text-[#261E24] text-[10px] font-sans uppercase font-semibold tracking-wider px-3 py-1 rounded-full border border-[#E9DCE6] shadow-2xs">
                    <FlaskConical size={11} className="text-[#8C4B5E]" />
                    <span>Formulation Example {currentGuide.number}</span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-[#261E24]/82 backdrop-blur-md text-[#FDF7FA] text-[11px] font-sans px-3.5 py-2 rounded-lg flex items-center justify-between gap-3">
                    <span className="truncate">{currentGuide.imageCaption}</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#F0B8C7] font-semibold flex-shrink-0">
                      Illustrative Guide
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans text-[#6B5B66] px-1">
                  <span>ZoeNude Bio-Lipid Formulation Study</span>
                  <span className="font-medium text-[#8C4B5E]">
                    Focus: {currentGuide.concern}
                  </span>
                </div>
              </div>

              {/* Right Column: How the Product Helps & Suggested ZoeNude Routine */}
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1.5">
                  <div className={`flex items-center space-x-2 text-[10px] font-sans font-semibold tracking-wider uppercase ${currentGuideTheme.eyebrow}`}>
                    <span>EXAMPLE {currentGuide.number}</span>
                    <span>·</span>
                    <span>{currentGuide.category}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-[28px] text-[#261E24] leading-snug">
                    {currentGuide.title}
                  </h3>
                </div>

                {/* Suggested Shade Example Badge */}
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-[#FCF8FA] border border-[#E9DCE6]">
                  <span
                    className="w-8 h-8 rounded-full border-2 border-white shadow-xs flex-shrink-0"
                    style={{ backgroundColor: currentGuideShade.hex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[#6B5B66] block">
                      Example Shade Pairing
                    </span>
                    <span className="text-xs font-sans font-semibold text-[#261E24]">
                      Shade {currentGuide.shadeCode} · {currentGuide.shadeName} ({currentGuide.undertone})
                    </span>
                  </div>
                </div>

                {/* Common Challenge & How ZoeNude Helps */}
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[#FCF8FA] border border-[#E9DCE6] space-y-1">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#6B5B66] block">
                      Common Challenge
                    </span>
                    <p className="font-sans text-xs text-[#4E444B] leading-relaxed">
                      {currentGuide.challenge}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border space-y-1 ${currentGuideTheme.panel}`}>
                    <span className={`text-[10px] font-sans font-bold uppercase tracking-wider block ${currentGuideTheme.eyebrow}`}>
                      How ZoeNude Helps
                    </span>
                    <p className="font-sans text-xs text-[#261E24] leading-relaxed">
                      {currentGuide.howProductHelps}
                    </p>
                  </div>
                </div>

                {/* Formulation Design Highlight */}
                <div className="p-3.5 rounded-xl bg-[#EDF6F0] border border-[#D4E7DA] text-xs flex items-start space-x-2.5">
                  <Check size={16} className="text-[#3F6451] flex-shrink-0 mt-0.5" />
                  <span className="text-[#3F6451] font-medium text-[11px] leading-relaxed">
                    {currentGuide.keyBenefit}
                  </span>
                </div>

                {/* Suggested ZoeNude Routine */}
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#6B5B66] block">
                    SUGGESTED ZOENUDE ROUTINE:
                  </span>
                  <ol className="space-y-2">
                    {currentGuide.routine.map((step, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs font-sans text-[#261E24]">
                        <span
                          className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center border flex-shrink-0 mt-0.5 ${currentGuideTheme.stepBadge}`}
                        >
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Interactive Actions */}
                <div className="pt-1 space-y-2.5">
                  <button
                    type="button"
                    onClick={handleAddGuideShade}
                    className="w-full bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA] text-xs font-semibold py-3.5 px-4 rounded-lg tracking-wider uppercase transition-colors flex items-center justify-center space-x-2 shadow-xs"
                  >
                    {guideAddedShadeCode === currentGuideShade.code ? (
                      <>
                        <Check size={14} className="text-[#F0B8C7]" />
                        <span>Added Shade {currentGuideShade.code} to Bag</span>
                      </>
                    ) : (
                      <>
                        <span>Add Suggested Shade ({currentGuide.shadeCode}) to Bag</span>
                        <ArrowRight size={13} />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleLoadGuideShadeInFinder}
                    className="w-full bg-white hover:bg-[#FDF4F7] text-[#261E24] border border-[#E9DCE6] text-xs font-semibold py-2.5 px-4 rounded-lg tracking-wider uppercase transition-colors"
                  >
                    Load Shade {currentGuide.shadeCode} in Finder
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: COMPLIMENTARY ATELIER TRIO SWATCH BUILDER */}
        <section id="sample-trio-builder" className="scroll-mt-24">
          <div className="bg-[#FAF6F0] rounded-2xl p-6 sm:p-10 lg:p-12 border border-[#E8DFD5]">
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
              <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#85513f] block">
                MODULE 03 · ZERO RISK SAMPLING
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E] font-normal">
                Build Your Complimentary Home Swatch Trio
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#4E4542]">
                Test your prospective shade alongside its lighter and deeper sister hues in morning, midday, and ambient evening light before unsealing your full bottle.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {sampleTrio.map((shade, idx) => {
                const isTarget = idx === 1;
                return (
                  <div
                    key={shade.id}
                    onClick={() => setSelectedShade(shade)}
                    className={`cursor-pointer rounded-2xl p-6 transition-all duration-200 border flex flex-col justify-between ${
                      isTarget
                        ? 'bg-white border-[#85513f] shadow-md ring-1 ring-[#85513f]'
                        : 'bg-white/80 border-[#E8DFD5] hover:border-[#85513f]'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                          isTarget
                            ? 'bg-[#85513f] text-white'
                            : 'bg-[#FAF6F0] text-[#6E625D]'
                        }`}>
                          {idx === 0 ? 'Step Lighter' : idx === 1 ? 'Primary Focus' : 'Step Deeper'}
                        </span>
                        <span className="text-xs font-mono font-bold text-[#85513f]">
                          {shade.code}
                        </span>
                      </div>

                      <div
                        className="w-full h-24 rounded-xl shadow-inner border border-black/10 flex items-center justify-center relative overflow-hidden"
                        style={{ backgroundColor: shade.hex }}
                      >
                        {isTarget && (
                          <div className="bg-[#2B211E]/80 backdrop-blur-sm text-white text-[10px] font-sans font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Selected
                          </div>
                        )}
                      </div>

                      <div>
                        <h4 className="font-serif text-lg text-[#2B211E]">
                          {shade.name}
                        </h4>
                        <p className="text-xs font-sans text-[#6E625D]">
                          {shade.undertone} undertone · {shade.spectrum}
                        </p>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#6E625D] italic mt-4 pt-3 border-t border-[#F0EEE8]">
                      {shade.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="max-w-md mx-auto pt-8 text-center space-y-3">
              <button
                onClick={handleAddSampleTrio}
                className="w-full bg-[#2B211E] hover:bg-[#433430] text-white text-xs font-semibold py-4 rounded tracking-wider uppercase transition-all shadow-sm flex items-center justify-center space-x-2"
              >
                <Gift size={15} className="text-[#d8a48f]" />
                <span>Add Custom Trio Card to Bag ($12)</span>
              </button>
              <p className="text-[11px] text-[#6E625D]">
                Includes 3 × 3ml sample droppers + $12 digital credit towards full bottle.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: THE 3-STEP BIOMIMETIC LIVING SKIN RITUAL */}
        <section id="ritual-matrix" className="scroll-mt-24">
          <div className="bg-white rounded-2xl p-6 sm:p-10 lg:p-12 border border-[#E8DFD5] shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-[#F0EEE8] gap-4">
              <div>
                <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#85513f] block mb-1">
                  MODULE 04 · DERMATOLOGICAL HARMONY
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E] font-normal">
                  The 3-Minute Living Skin Morning Ritual
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#6E625D] mt-1 max-w-xl">
                  Formulated to synergize at a cellular level. Prep the lipid mantle, unify tone, and drape lips in cashmere cushion.
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-[#6E625D] block">Ritual Bundle Total:</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm line-through text-[#6E625D]">$126</span>
                  <span className="font-serif text-2xl font-bold text-[#2B211E]">$107</span>
                  <span className="text-[10px] bg-[#EAF2EC] text-[#2F6B43] px-2 py-0.5 rounded font-bold uppercase">
                    Save 15%
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Step 1: Primer */}
              <div className="p-6 bg-[#FAF6F0] rounded-2xl border border-[#E8DFD5] space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#85513f] bg-white px-2.5 py-0.5 rounded border border-[#E8DFD5]">
                      STEP 1 · PREP
                    </span>
                    <span className="text-xs font-semibold text-[#2B211E]">$42</span>
                  </div>

                  <div className="w-full h-36 rounded-xl overflow-hidden bg-white border border-[#E8DFD5]">
                    <img
                      src={selectedPrimer.image}
                      alt={selectedPrimer.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h4 className="font-serif text-lg text-[#2B211E]">
                      {selectedPrimer.title}
                    </h4>
                    <p className="text-xs text-[#6E625D] mt-0.5">
                      {selectedPrimer.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-[#4E4542] leading-relaxed pt-2 border-t border-[#E8DFD5]">
                  Fuses squalane with epidermal ceramides to smooth flakiness before pigment application.
                </p>
              </div>

              {/* Step 2: Foundation */}
              <div className="p-6 bg-white rounded-2xl border-2 border-[#85513f] shadow-md space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-white bg-[#85513f] px-2.5 py-0.5 rounded">
                      STEP 2 · UNIFY (HERO)
                    </span>
                    <span className="text-xs font-semibold text-[#2B211E]">$48</span>
                  </div>

                  <div className="w-full h-36 rounded-xl overflow-hidden bg-[#FAF6F0] border border-[#E8DFD5] relative">
                    <img
                      src={selectedFoundation.image}
                      alt={selectedFoundation.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute bottom-2 right-2 w-7 h-7 rounded-full border-2 border-white shadow"
                      style={{ backgroundColor: selectedShade.hex }}
                    />
                  </div>

                  <div>
                    <h4 className="font-serif text-lg text-[#2B211E]">
                      Skin Veil N-{selectedShade.code}
                    </h4>
                    <p className="text-xs text-[#85513f] font-medium mt-0.5">
                      {selectedShade.name} · {selectedShade.undertone}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-[#4E4542] leading-relaxed pt-2 border-t border-[#F0EEE8]">
                  Suspends iron oxides in lipid squalane for breathable, crease-free true skin harmony.
                </p>
              </div>

              {/* Step 3: Lip Cashmere */}
              <div className="p-6 bg-[#FAF6F0] rounded-2xl border border-[#E8DFD5] space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#85513f] bg-white px-2.5 py-0.5 rounded border border-[#E8DFD5]">
                      STEP 3 · ENHANCE
                    </span>
                    <span className="text-xs font-semibold text-[#2B211E]">$36</span>
                  </div>

                  <div className="w-full h-36 rounded-xl overflow-hidden bg-white border border-[#E8DFD5]">
                    <img
                      src={selectedLip.image}
                      alt={selectedLip.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h4 className="font-serif text-lg text-[#2B211E]">
                      Lip Cashmere &lsquo;Raw Sand&rsquo;
                    </h4>
                    <p className="text-xs text-[#6E625D] mt-0.5">
                      Ceramide-Infused Conditioning Nude
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-[#4E4542] leading-relaxed pt-2 border-t border-[#E8DFD5]">
                  Botanical waxes and moringa butter cushion lips in featherlight, non-drying warmth.
                </p>
              </div>
            </div>

            {/* Bundle Action Bar */}
            <div className="mt-8 pt-6 border-t border-[#F0EEE8] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs text-[#6E625D]">
                <ShieldCheck size={16} className="text-[#85513f]" />
                <span>Includes complimentary silk application brush with the 3-step ritual.</span>
              </div>

              <button
                onClick={handleAddCompleteRoutine}
                className="w-full sm:w-auto bg-[#2B211E] hover:bg-[#433430] text-white text-xs font-semibold px-8 py-4 rounded tracking-wider uppercase transition-all shadow-sm flex items-center justify-center space-x-2"
              >
                {routineAddedToast ? (
                  <>
                    <Check size={14} className="text-[#d8a48f]" />
                    <span>Added Complete 3-Step Ritual to Bag!</span>
                  </>
                ) : (
                  <span>Add Complete 3-Step Ritual · $107</span>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 5: CLINICAL SCIENCE COMPARISON */}
        <section id="clinical-study" className="scroll-mt-24 bg-[#FAF6F0] rounded-2xl p-8 sm:p-12 border border-[#E8DFD5] space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#85513f] block">
              CELLULAR BIOMIMETICS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E]">
              Living Skin vs Traditional Masking
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#6E625D]">
              A physiological analysis of biomimetic lipid suspension versus traditional synthetic foundations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-7 rounded-2xl bg-white border border-[#E8DFD5] space-y-4">
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#93000a] block">
                Traditional High-Coverage Polymer
              </span>
              <ul className="space-y-3 text-xs font-sans text-[#4E4542]">
                <li className="flex items-start space-x-2.5">
                  <span className="text-[#93000a] font-bold text-sm leading-none mt-0.5">✕</span>
                  <span><strong>Heavy titanium dioxide opacity:</strong> creates a flat, artificial mask that washes away authentic facial dimension.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-[#93000a] font-bold text-sm leading-none mt-0.5">✕</span>
                  <span><strong>Volatile dimethicone silicones:</strong> evaporate after 2 hours, trapping concentrated powder in pores and expression lines.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-[#93000a] font-bold text-sm leading-none mt-0.5">✕</span>
                  <span><strong>Occlusive film formation:</strong> blocks dermal perspiration, provoking midday sebum breakthrough and oxidization.</span>
                </li>
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-[#EFF7F2] border-2 border-[#3F6451] space-y-4">
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#3F6451] block">
                ZOE Biomimetic Lipid Fusion (BLF™)
              </span>
              <ul className="space-y-3 text-xs font-sans text-[#2B211E]">
                <li className="flex items-start space-x-2.5">
                  <Check size={16} className="text-[#2F6B43] flex-shrink-0 mt-0.5" />
                  <span><strong>Plant squalane fusion:</strong> dissolves on contact, matching the refractive index of living skin for zero white cast.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Check size={16} className="text-[#2F6B43] flex-shrink-0 mt-0.5" />
                  <span><strong>Micro-ground mineral oxides:</strong> equalize vascular redness and melasma while letting natural freckles shine through.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Check size={16} className="text-[#2F6B43] flex-shrink-0 mt-0.5" />
                  <span><strong>Tri-ceramide barrier repair:</strong> seals cellular hydration for 16 hours without cracking along smile lines.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 6: FORMULATION DESIGN IN PRACTICE */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#5D4B7A] block">
              FORMULATION DESIGN · OPEN TESTING
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#261E24]">
              How ZoeNude Supports Everyday Skin
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#4E444B]">
              Because ZoeNude is still in open formulation development, we focus on clear product mechanics rather than invented customer reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDIO_PRACTICAL_BENEFITS.map((benefit) => {
              const style = BENEFIT_CARD_STYLES[benefit.accentTheme];
              return (
                <div
                  key={benefit.id}
                  className={`rounded-2xl p-7 border shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${style.card}`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${style.badge}`}
                      >
                        {benefit.label}
                      </span>
                      <span className={`font-mono text-xs font-bold ${style.accent}`}>
                        {benefit.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl text-[#261E24] leading-snug">
                      {benefit.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-[#4E444B]">
                      {benefit.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E9DCE6]/80 space-y-1">
                    <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[#6B5B66] block">
                      ZoeNude Focus
                    </span>
                    <p className={`font-serif font-semibold text-sm ${style.accent}`}>
                      {benefit.productFocus}
                    </p>
                    <p className="font-sans text-[11px] text-[#6B5B66]">
                      Best for: {benefit.skinNeed}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 7: FINAL CTA BANNER */}
        <section className="bg-gradient-to-br from-[#3A2B37] via-[#463445] to-[#342C3D] text-[#FDF7FA] rounded-3xl p-8 sm:p-14 text-center space-y-5 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="text-[10px] font-sans font-semibold tracking-[0.25em] text-[#F0B8C7] uppercase block">
              BESPOKE CONCIERGE · EST. 2027
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
              Begin Your Living Complexion Journey
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#EAE0EC] max-w-lg mx-auto leading-relaxed">
              Take the 90-second diagnostic or receive personal advice from our AI bio-cosmetology specialists. Free exchanges on every bottle.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={onOpenQuizModal}
                className="bg-white hover:bg-[#FAF0F4] text-[#261E24] text-xs font-semibold px-8 py-4 rounded-lg tracking-wider uppercase transition-all shadow-md"
              >
                Launch Diagnostic Quiz →
              </button>
              <button
                onClick={handleAddSampleTrio}
                className="bg-white/10 hover:bg-white/15 text-white border border-white/25 text-xs font-semibold px-6 py-4 rounded-lg tracking-wider uppercase transition-colors"
              >
                Order $12 Swatch Trio
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* Naturally Nude. Thoughtfully Packaged. Section (Placed just above Join The Circle Footer) */}
      <section className="mt-20 bg-gradient-to-br from-[#EDF6F0] via-[#F4FAF6] to-[#EFF5FB] py-14 sm:py-18 border-t border-[#D5E6DA] relative overflow-hidden">
        <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-[#9FC5AE]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Packaging Video (Or0n2PGVh14) */}
            <div className="lg:col-span-6">
              <YouTubeCoverPlayer
                videoId="Or0n2PGVh14"
                title="Zoe · Nude Cosmetics Reusable & Compostable Packaging"
                quote="“Bare Beauty. A Lighter Footprint.”"
              />
            </div>

            {/* Right: Reusable & Compostable Packaging Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2.5">
                <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-[#55715E] uppercase block">
                  NUDE BY NATURE · KIND TO NATURE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E] font-normal leading-tight">
                  Naturally Nude. Thoughtfully Packaged.
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#4E4542] leading-relaxed font-light">
                  Beauty in its natural form deserves packaging in harmony with nature. Every order ships in reusable containers and compostable tubs crafted so nothing unnecessary stands between your skin and the earth.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                <div className="bg-white/90 rounded-xl p-4 border border-[#E8DFD5] space-y-1.5 shadow-2xs">
                  <div className="flex items-center space-x-2 text-[#55715E]">
                    <Recycle size={15} />
                    <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-[#2B211E]">
                      Reusable Containers
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6E625D] leading-relaxed font-light">
                    Refillable atelier jars and durable tubs designed to be kept, rinsed, and reused again.
                  </p>
                </div>

                <div className="bg-white/90 rounded-xl p-4 border border-[#E8DFD5] space-y-1.5 shadow-2xs">
                  <div className="flex items-center space-x-2 text-[#55715E]">
                    <Leaf size={15} />
                    <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-[#2B211E]">
                      Compostable Tubs
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6E625D] leading-relaxed font-light">
                    From nature, with nature, back to nature—plant-fiber shipping tubs break down cleanly.
                  </p>
                </div>

                <div className="bg-white/90 rounded-xl p-4 border border-[#E8DFD5] space-y-1.5 shadow-2xs">
                  <div className="flex items-center space-x-2 text-[#55715E]">
                    <PackageCheck size={15} />
                    <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-[#2B211E]">
                      Zero Excess
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6E625D] leading-relaxed font-light">
                    Nothing to hide, nothing unnecessary—less waste, more beauty, and a lighter footprint.
                  </p>
                </div>
              </div>

              <p className="font-serif italic text-sm text-[#85513f] pt-1">
                &ldquo;Less Waste. More Beauty. Closer to Nature.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
