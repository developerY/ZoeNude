import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { MinimalYouTubePlayer } from '../components/MinimalYouTubePlayer';
import { HOUSE_SUB_NAV } from '../utils/navigation';
import imgCheekWarmth from '../assets/images/usecase_cheek_warmth_1798330585267.jpg';
import imgOliveGolden from '../assets/images/usecase_olive_golden_daylight_1798330586052.jpg';
import imgDryHvac from '../assets/images/usecase_dry_hvac_wear_1798330586236.jpg';
import imgDeepTone from '../assets/images/usecase_deep_tone_harmony_1798330587586.jpg';
import imgMatureLuminosity from '../assets/images/usecase_mature_luminosity_1798330587780.jpg';
import imgSilkPowder from '../assets/images/article_silk_powder_1798256208940.jpg';
import imgHumidClimate from '../assets/images/usecase_humid_climate_wear_1798330588164.jpg';
import imgBarrierRecovery from '../assets/images/tip_overnight_barrier_seal_1798258898507.jpg';
import imgMorningRitual from '../assets/images/article_morning_ritual_1798256207184.jpg';
import imgUvReapply from '../assets/images/tip_uv_cushion_reapply_1798258897201.jpg';
import imgMistPalmRevive from '../assets/images/tip_mist_palm_revive_1798258896314.jpg';

type SkinFocusKey =
  | 'all'
  | 'reactive'
  | 'dry-barrier'
  | 'mature'
  | 'combination'
  | 'undertone';

type EnvironmentKey =
  | 'all'
  | 'Natural Daylight'
  | 'Dry Indoor / HVAC'
  | 'Warm & Humid'
  | 'Evening / Transition';

interface FormulationUseCase {
  id: string;
  number: string;
  focusKey: Exclude<SkinFocusKey, 'all'>;
  focusLabel: string;
  environment: Exclude<EnvironmentKey, 'all'>;
  title: string;
  scenario: string;
  challenge: string;
  bioLipidApproach: string;
  applicationNote: string;
  suggestedFormulations: { label: string; to: string }[];
  relatedGuide: { label: string; to: string };
  image: string;
  imageAlt: string;
}

const USE_CASES: FormulationUseCase[] = [
  {
    id: 'uc-01',
    number: '01',
    focusKey: 'reactive',
    focusLabel: 'Reactive & Redness-Prone Skin',
    environment: 'Natural Daylight',
    title: 'Diffusing Cheek Warmth Without Masking Natural Tone',
    scenario:
      'Skin that flushes across the cheek apples or nose bridge due to temperature shifts, mild sensitivity, or surface capillary visibility.',
    challenge:
      'High-opacity matte foundations flatten living dimension and often require thick green correctors or heavy layers that irritate sensitive skin barriers.',
    bioLipidApproach:
      'A sheer 94% bio-lipid serum base softly evens overall tone while letting natural skin texture stay visible, avoiding heavy fragrance or occlusive synthetic silicones.',
    applicationNote:
      'Match shade to the lower neck or collarbone in window light rather than flushed cheeks, then stamp half a pump gently with warm fingertips.',
    suggestedFormulations: [
      { label: 'Skin Veil Luminous Tint', to: '/product/skin-veil-luminous-tint' },
    ],
    relatedGuide: {
      label: 'Read Vascular Undertone Guide',
      to: '/editorial/articles/vascular-undertone-vs-surface-flush',
    },
    image: imgCheekWarmth,
    imageAlt:
      'Translucent bio-lipid skin tint swatch and clear botanical squalane droplets beside a frosted glass dropper bottle with bamboo cap on travertine in soft morning window light',
  },
  {
    id: 'uc-02',
    number: '02',
    focusKey: 'undertone',
    focusLabel: 'Olive & Golden Undertones',
    environment: 'Natural Daylight',
    title: 'Preventing Ashy or Chalky Cast Outdoors',
    scenario:
      'Medium, olive, and golden complexions that frequently turn pink, grey, or orange once stepped out of indoor lighting into natural sunlight.',
    challenge:
      'Conventional base makeup relies heavily on high titanium dioxide loads that reflect cool white light and clash with green-gold or golden-brown melanin.',
    bioLipidApproach:
      'Translucent mineral pigments suspended in plant squalane allow underlying skin tone to participate in the final shade rather than painting over it.',
    applicationNote:
      'Test three adjacent sister shades along the side of the neck in natural daylight and let the emulsion self-level for 90 seconds before choosing.',
    suggestedFormulations: [
      { label: 'Skin Veil Luminous Tint', to: '/product/skin-veil-luminous-tint' },
    ],
    relatedGuide: {
      label: 'Open 24-Shade Finder',
      to: '/studio/shade-finder',
    },
    image: imgOliveGolden,
    imageAlt:
      'Three adjacent warm olive, golden sand, and neutral honey bio-lipid mineral tint swatches brushed side-by-side on sunlit cream travertine stone',
  },
  {
    id: 'uc-03',
    number: '03',
    focusKey: 'dry-barrier',
    focusLabel: 'Dry Indoor Air & Long Days',
    environment: 'Dry Indoor / HVAC',
    title: 'Maintaining Flexible Wear Through 12-Hour Climate-Controlled Shifts',
    scenario:
      'Extended workdays under dry office air conditioning, hospital ventilation, or cabin air where skin loses moisture steadily from morning to night.',
    challenge:
      'Volatile silicone foundations evaporate their carrier fluids within hours, leaving dry pigment patches that separate around the nose and mouth.',
    bioLipidApproach:
      'Non-volatile sugarcane squalane and cold-pressed meadowfoam esters stay pliable on the skin surface, supporting barrier comfort instead of drying down tight.',
    applicationNote:
      'Apply over moisturized, damp-sealed skin and wait 10 minutes after sunscreen before pressing complexion tint into place.',
    suggestedFormulations: [
      { label: 'Skin Veil Luminous Tint', to: '/product/skin-veil-luminous-tint' },
      { label: 'Bio-Lipid Restorative Primer', to: '/product/bio-lipid-restorative-primer' },
    ],
    relatedGuide: {
      label: 'Read 3-Minute Morning Ritual',
      to: '/editorial/articles/three-minute-second-skin-ritual',
    },
    image: imgDryHvac,
    imageAlt:
      'Frosted glass bio-lipid primer pump bottle with bamboo collar beside a glossy ribbon of sugarcane squalane and meadowfoam serum on honed stone in architectural indoor daylight',
  },
  {
    id: 'uc-04',
    number: '04',
    focusKey: 'undertone',
    focusLabel: 'Deep Complexions & Uneven Tone',
    environment: 'Natural Daylight',
    title: 'Seamless Tone Harmonizing With Zero Jawline Demarcation',
    scenario:
      'Rich brown and deep complexions dealing with subtle perimeter shadowing or post-blemish hyperpigmentation while wanting an undetectable finish.',
    challenge:
      'Many clean tints skew overly red-orange or leave a dusty grey cast on deep skin due to imbalanced iron-oxide and white-base ratios.',
    bioLipidApproach:
      'Deep shades are calibrated across neutral, warm, and red-violet undertones in a sheer lipid carrier that melts cleanly into the jawline without hard edges.',
    applicationNote:
      'Warm a small amount between ring and middle fingertips before pressing outward from the center of the face; spot-tap extra coverage only where needed.',
    suggestedFormulations: [
      { label: 'Skin Veil Luminous Tint', to: '/product/skin-veil-luminous-tint' },
      { label: 'Lip Cashmere Satin', to: '/product/lip-cashmere-satin-lipstick' },
    ],
    relatedGuide: {
      label: 'Read Fingertip Melt Protocol',
      to: '/editorial/articles/art-of-epidermal-melt',
    },
    image: imgDeepTone,
    imageAlt:
      'Three rich luminous mineral bio-lipid tint ribbons in warm mocha, deep cocoa, and espresso alongside a natural bamboo lipstick tube on travertine stone in daylight',
  },
  {
    id: 'uc-05',
    number: '05',
    focusKey: 'mature',
    focusLabel: 'Mature & Expression-Line Skin',
    environment: 'Evening / Transition',
    title: 'Lightweight Luminosity That Moves With Facial Expression',
    scenario:
      'Dehydrated or mature skin where fine lines around the eyes, cheeks, and mouth easily trap dense liquid concealers or heavy loose powders.',
    challenge:
      'Thick talc-based powders and rigid film-formers settle into mobile creases within an hour, accentuating texture rather than softening it.',
    bioLipidApproach:
      'Flexible botanical lipids and multi-use cream cheek sticks keep high planes supple, allowing facial movement without cracking or powdery buildup.',
    applicationNote:
      'Skip under-eye baking completely; trace translucent warmth along the high cheekbone arch and press gently upward with a clean finger.',
    suggestedFormulations: [
      { label: 'Radiant Glaze Dew Multi-Stick', to: '/product/radiant-glaze-dew-multi-stick' },
      { label: 'Skin Veil Luminous Tint', to: '/product/skin-veil-luminous-tint' },
    ],
    relatedGuide: {
      label: 'Read Fine Lines & Powder Guide',
      to: '/editorial/articles/fine-lines-and-setting-powders',
    },
    image: imgMatureLuminosity,
    imageAlt:
      'Natural bamboo multi-use cheek balm stick with translucent warm terracotta-peach bullet next to a dewy champagne-peach glaze streak in soft golden-hour light',
  },
  {
    id: 'uc-06',
    number: '06',
    focusKey: 'combination',
    focusLabel: 'Combination Skin & Active T-Zone',
    environment: 'Dry Indoor / HVAC',
    title: 'Targeted Shine Diffusion Without Flattening Cheek Radiance',
    scenario:
      'Complexions that produce midday sebum along the nose, forehead, and chin while remaining normal or dry across the outer cheeks.',
    challenge:
      'All-over mattifying primers and heavy talc sweeps dry out the cheeks while causing oily zones to break down unevenly by mid-afternoon.',
    bioLipidApproach:
      'Squalane-coated spherical rice starch powder selectively diffuses shine in the T-zone without wicking away water or leaving white flashback.',
    applicationNote:
      'Pause 90 seconds after applying tint, then roll-press a light veil of finishing powder strictly beside the nostrils, center brow, and chin.',
    suggestedFormulations: [
      { label: 'Alabaster Silk Finishing Powder', to: '/product/alabaster-silk-finishing-powder' },
      { label: 'Skin Veil Luminous Tint', to: '/product/skin-veil-luminous-tint' },
    ],
    relatedGuide: {
      label: 'Read 12-Rule Beauty Tips Playbook',
      to: '/editorial/tips',
    },
    image: imgSilkPowder,
    imageAlt:
      'Ultra-fine squalane-coated translucent rice starch silk finishing powder texture styled for targeted T-zone shine diffusion',
  },
  {
    id: 'uc-07',
    number: '07',
    focusKey: 'combination',
    focusLabel: 'Warm & High-Humidity Climates',
    environment: 'Warm & Humid',
    title: 'Breathable Wear in Heat Without Heavy Silicone Slip',
    scenario:
      'Humid summer days, coastal weather, or warm travel climates where layered foundation feels suffocating and tends to slide.',
    challenge:
      'Occlusive petrochemical films trap heat and sweat beneath the makeup layer, accelerating breakdown and midday congestion.',
    bioLipidApproach:
      'Ultra-thin biomimetic oil-compatible layers stay weightless and breathable, allowing easy midday blotting and palm re-melting instead of stacking fresh powder.',
    applicationNote:
      'Use minimal product pressed directly into skin; at 4 PM blot shine lightly with paper, mist with an alcohol-free humectant, and press warm palms over cheeks.',
    suggestedFormulations: [
      { label: 'Skin Veil Luminous Tint', to: '/product/skin-veil-luminous-tint' },
      { label: 'Alabaster Silk Finishing Powder', to: '/product/alabaster-silk-finishing-powder' },
    ],
    relatedGuide: {
      label: 'Read Bio-Lipids vs. Silicones',
      to: '/editorial/articles/micro-algae-vs-synthetic-silicones',
    },
    image: imgHumidClimate,
    imageAlt:
      'Sheer bio-lipid skin tint swirl paired with a clean unbleached linen blotting sheet and fine mist droplets on coastal sunlit limestone',
  },
  {
    id: 'uc-08',
    number: '08',
    focusKey: 'dry-barrier',
    focusLabel: 'Post-Active & Barrier-Recovery Mornings',
    environment: 'Evening / Transition',
    title: 'Cushioning Flaking Patches After Retinoids or Seasonal Dryness',
    scenario:
      'Mornings following retinoid nights, winter wind exposure, or mild barrier disruption when dry corneocyte edges catch on standard makeup.',
    challenge:
      'Dragging brushes or dry sponges across compromised skin lifts micro-flakes and creates visible patchiness around the mouth and nose.',
    bioLipidApproach:
      'Ceramide-compatible botanical lipids paired with zero-friction fingertip pressing lay lifted edges flat rather than buffing them up.',
    applicationNote:
      'Seal damp skin with moisturizer within 60 seconds of cleansing, allow UV protection to set, and stamp tint vertically with fingertips instead of swirling a brush.',
    suggestedFormulations: [
      { label: 'Bio-Lipid Restorative Primer', to: '/product/bio-lipid-restorative-primer' },
      { label: 'Skin Veil Luminous Tint', to: '/product/skin-veil-luminous-tint' },
    ],
    relatedGuide: {
      label: 'Read Night-Before Lipid Reset',
      to: '/editorial/articles/night-before-prep-lipid-reset',
    },
    image: imgBarrierRecovery,
    imageAlt:
      'Rich ceramide-compatible botanical bio-lipid balm and restorative skincare vessels prepared for barrier-recovery mornings',
  },
];

const SKIN_FOCUS_FILTERS: { key: SkinFocusKey; label: string }[] = [
  { key: 'all', label: 'All Use Cases' },
  { key: 'reactive', label: 'Reactive & Redness' },
  { key: 'dry-barrier', label: 'Dry & Barrier Care' },
  { key: 'mature', label: 'Mature & Fine Lines' },
  { key: 'combination', label: 'Combination & Humid' },
  { key: 'undertone', label: 'Olive & Deep Tones' },
];

const DAILY_SCENARIOS = [
  {
    index: '01',
    context: '60-Second Minimalist Morning',
    title: 'Fast Weekday Prep Without Tools',
    summary:
      'Designed for mornings when speed and bare-skin comfort matter most. Press half a pump of tinted bio-lipid veil with fingertips, add a single swipe of cheek-and-lip color along the high cheekbone, and comb brows into place.',
    linkLabel: 'View 3-Minute Ritual Guide',
    to: '/editorial/articles/three-minute-second-skin-ritual',
    image: imgMorningRitual,
    imageAlt:
      'Minimalist morning bio-lipid skincare and tinted veil setup bathed in natural early-day window light',
  },
  {
    index: '02',
    context: 'Indoor-to-Outdoor Transitions',
    title: 'Layered UV & Daylight Reapplication',
    summary:
      'Built for schedules moving between office lighting and direct sun. Let broad-spectrum sunscreen set into an even film for 10 minutes before pressing tint on top, and use vertical cushion stamping for midday UV top-ups without disturbing pigment.',
    linkLabel: 'Read Level 05 UV Photobiology',
    to: '/editorial/science/why-korean-sunscreens-feel-like-serums',
    image: imgUvReapply,
    imageAlt:
      'Lightweight serum sunscreen and cushion reapplication ritual arranged on warm travertine stone in bright daylight',
  },
  {
    index: '03',
    context: 'Desk-to-Evening Refresh',
    title: 'Re-Melting Instead of Stacking Powder',
    summary:
      'Rather than adding chalky powder layers over end-of-day sebum, blot the T-zone once, mist lightly with a humectant essence, press clean warm palms over the cheeks for five seconds to re-level the lipids, and add satin lip color.',
    linkLabel: 'Explore Beauty Tips Playbook',
    to: '/editorial/tips',
    image: imgMistPalmRevive,
    imageAlt:
      'Fine humectant botanical mist bottle and warm afternoon refresh setup for re-melting bio-lipid complexion wear',
  },
];

const UseCaseMedia: React.FC<{
  src: string;
  alt: string;
  fallbackLabel: string;
  borderClassName?: string;
}> = ({ src, alt, fallbackLabel, borderClassName = 'border-b border-[#EFE6DC]' }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#F3ECE2] via-[#ECE2D6] to-[#E2D4C4] ${borderClassName}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#7D6E68]">
          <span className="font-serif text-lg text-[#4E4542]">{fallbackLabel}</span>
          <span className="mt-1 text-xs font-sans text-[#7D6E68]">ZOE Formulation Visual</span>
        </div>
      )}
    </div>
  );
};

export const UseCasesPage: React.FC = () => {
  const [focusFilter, setFocusFilter] = useState<SkinFocusKey>('all');
  const [envFilter, setEnvFilter] = useState<EnvironmentKey>('all');

  const filteredUseCases = useMemo(() => {
    return USE_CASES.filter((uc) => {
      const matchesFocus = focusFilter === 'all' || uc.focusKey === focusFilter;
      const matchesEnv = envFilter === 'all' || uc.environment === envFilter;
      return matchesFocus && matchesEnv;
    });
  }, [focusFilter, envFilter]);

  const hasActiveFilters = focusFilter !== 'all' || envFilter !== 'all';

  return (
    <div className="bg-[#FCF8FA] min-h-screen pb-24 text-[#261E24]">
      <SectionSubNav
        ariaLabel="House & Use Cases navigation"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Use Cases' },
        ]}
        items={HOUSE_SUB_NAV}
      />

      {/* Masthead */}
      <section className="border-b border-[#E5D8E5] bg-gradient-to-br from-[#EFF5FB] via-[#FAF2F7] to-[#FCF8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-12 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Masthead Copy */}
            <div className="lg:col-span-6 space-y-3.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-sans text-[#6B5B66]">
                <span className="font-semibold tracking-[0.18em] uppercase text-[#3E5A75] text-[11px]">
                  Formulation Scenarios
                </span>
                <span aria-hidden="true" className="text-[#D4C5D3]">
                  ·
                </span>
                <span className="tabular-nums">{USE_CASES.length} Intended Applications</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#261E24] font-normal leading-[1.08] tracking-tight text-balance">
                Real-World Use Cases
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-[#4E444B] leading-relaxed font-light max-w-xl">
                Practical formulation scenarios outlining the skin conditions, lighting environments, and climates ZOE bio-lipid products are engineered for—along with why conventional makeup often falls short and how to apply each formula.
              </p>
            </div>

            {/* Right: Distraction-Free Featured Video (Play / Stop Only) */}
            <div className="lg:col-span-6">
              <MinimalYouTubePlayer
                videoId="7FI9H68_urE"
                title="Zoe Nude Cosmetics Use Cases Film"
                enableEnglishCaptions
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-16">
        {/* SECTION 1: Filterable Use Cases Directory */}
        <section aria-label="Formulation use cases directory" className="space-y-8">
          {/* Filter Bar */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-[#E9DCE4]">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter use cases by skin focus"
            >
              {SKIN_FOCUS_FILTERS.map((item) => {
                const isSelected = focusFilter === item.key;
                const count =
                  item.key === 'all'
                    ? USE_CASES.length
                    : USE_CASES.filter((u) => u.focusKey === item.key).length;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFocusFilter(item.key)}
                    aria-pressed={isSelected}
                    className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4B5E]/50 ${
                      isSelected
                        ? 'bg-[#3A2B35] text-[#FDF7FA] font-medium'
                        : 'bg-[#FAF1F5] text-[#4E444B] hover:bg-[#F3E4EC] border border-[#EBD8E2]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                        isSelected ? 'text-[#EBBBC9]' : 'text-[#84747E]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="use-case-environment"
                  className="text-xs font-sans text-[#6E625D] whitespace-nowrap"
                >
                  Environment
                </label>
                <select
                  id="use-case-environment"
                  value={envFilter}
                  onChange={(e) => setEnvFilter(e.target.value as EnvironmentKey)}
                  className="bg-white border border-[#E2D6CA] rounded-lg px-2.5 py-1.5 text-xs font-sans text-[#2B211E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/40 focus:border-[#85513f]"
                >
                  <option value="all">All Environments</option>
                  <option value="Natural Daylight">Natural Daylight</option>
                  <option value="Dry Indoor / HVAC">Dry Indoor / HVAC</option>
                  <option value="Warm & Humid">Warm &amp; Humid</option>
                  <option value="Evening / Transition">Evening / Transition</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setFocusFilter('all');
                    setEnvFilter('all');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[#85513f] hover:text-[#2B211E] whitespace-nowrap shrink-0"
                >
                  <RotateCcw size={13} />
                  <span>
                    Showing <span className="tabular-nums">{filteredUseCases.length}</span> · Reset
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Empty State */}
          {filteredUseCases.length === 0 ? (
            <div className="py-16 px-6 text-center space-y-4 border border-[#E8DDD2] rounded-2xl bg-white">
              <h2 className="font-serif text-2xl text-[#2B211E] font-normal">
                No use cases match that combination
              </h2>
              <p className="font-sans text-sm text-[#6E625D] max-w-md mx-auto">
                Try clearing the environment filter or viewing all skin focus scenarios.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFocusFilter('all');
                  setEnvFilter('all');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2B211E] text-[#FCF9F3] text-xs font-sans font-medium hover:bg-[#433430] transition-colors"
              >
                <RotateCcw size={13} />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {filteredUseCases.map((uc) => (
                <article
                  key={uc.id}
                  className="group bg-white rounded-2xl border border-[#E8DDD2] overflow-hidden flex flex-col"
                >
                  <UseCaseMedia
                    src={uc.image}
                    alt={uc.imageAlt}
                    fallbackLabel={uc.focusLabel}
                  />

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      {/* Clean Unboxed Metadata Line */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-sans text-[#6E625D]">
                        <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums whitespace-nowrap">
                          Use Case {uc.number}
                        </span>
                        <span aria-hidden="true" className="text-[#D4C5B9]">
                          ·
                        </span>
                        <span>{uc.focusLabel}</span>
                        <span aria-hidden="true" className="text-[#D4C5B9]">
                          ·
                        </span>
                        <span className="whitespace-nowrap">{uc.environment}</span>
                      </div>

                      <h2 className="font-serif text-2xl text-[#2B211E] font-normal leading-snug text-balance">
                        {uc.title}
                      </h2>

                      <p className="font-sans text-sm text-[#4E4542] leading-relaxed">
                        {uc.scenario}
                      </p>

                      {/* Structured Breakdown */}
                      <dl className="pt-4 border-t border-[#EFE6DC] space-y-3 text-xs font-sans leading-relaxed">
                        <div>
                          <dt className="font-semibold text-[#2B211E] mb-0.5">
                            Why conventional formulas struggle
                          </dt>
                          <dd className="text-[#5C504A]">{uc.challenge}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#2B211E] mb-0.5">
                            Bio-lipid formulation approach
                          </dt>
                          <dd className="text-[#5C504A]">{uc.bioLipidApproach}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#85513f] mb-0.5">
                            Recommended application
                          </dt>
                          <dd className="text-[#4E4542]">{uc.applicationNote}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-4 border-t border-[#EFE6DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-[#7D6E68]">Suggested:</span>
                        {uc.suggestedFormulations.map((prod, idx) => (
                          <React.Fragment key={prod.to}>
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-[#D4C5B9]">
                                ·
                              </span>
                            )}
                            <Link
                              to={prod.to}
                              className="font-medium text-[#2B211E] hover:text-[#85513f] underline underline-offset-4 decoration-[#D4C5B9] hover:decoration-[#85513f] transition-colors"
                            >
                              {prod.label}
                            </Link>
                          </React.Fragment>
                        ))}
                      </div>

                      <Link
                        to={uc.relatedGuide.to}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#85513f] hover:text-[#2B211E] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{uc.relatedGuide.label}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* SECTION 2: Daily Timing & Context Workflows */}
        <section
          aria-label="Daily routine workflows"
          className="pt-12 border-t border-[#E6D9E3] space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#3F6451]">
              Routine Workflows
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#261E24] font-normal">
              Three Everyday Application Scenarios
            </h2>
            <p className="font-sans text-sm text-[#4E444B] leading-relaxed">
              Practical step sequences matched to time available and daily environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DAILY_SCENARIOS.map((item) => (
              <div
                key={item.index}
                className="group bg-[#F3F9F5] rounded-2xl border border-[#D5E6DA] overflow-hidden flex flex-col"
              >
                <UseCaseMedia
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.context}
                  borderClassName="border-b border-[#D5E6DA]"
                />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-sans text-[#5A6B61]">
                      <span className="font-mono text-[11px] font-semibold text-[#3F6451] tabular-nums">
                        {item.index}
                      </span>
                      <span aria-hidden="true" className="text-[#C2D7C8]">
                        ·
                      </span>
                      <span>{item.context}</span>
                    </div>
                    <h3 className="font-serif text-xl text-[#261E24] font-normal leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-[13px] text-[#4E444B] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D5E6DA]">
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#261E24] hover:text-[#3F6451] transition-colors"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: Formulation Guidance CTA */}
        <section className="rounded-2xl bg-gradient-to-r from-[#F5EFFA] via-[#FDF2F6] to-[#FEF4EC] border border-[#E6D6E4] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#6D4E7E]">
              Formulation Guidance
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#261E24] font-normal">
              Have a Specific Skin Condition or Climate Question?
            </h2>
            <p className="font-sans text-sm text-[#4E444B] leading-relaxed">
              Explore our shade depth matrix or reach out directly to our Los Angeles and San Francisco formulation team with questions about ingredient compatibility.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/studio/shade-finder"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA] text-xs font-sans font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap"
            >
              <span>Open Shade Finder</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/about/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#E2D0DE] hover:border-[#8C4B5E] text-xs font-sans font-semibold text-[#261E24] hover:text-[#8C4B5E] transition-colors whitespace-nowrap"
            >
              <span>Ask the Lab</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export const CommunityPage = UseCasesPage;
