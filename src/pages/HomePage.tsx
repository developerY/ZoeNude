import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { RainbowSpectrumSection } from '../components/RainbowSpectrumSection';
import { QuietConfidenceSection } from '../components/QuietConfidenceSection';
import { YouTubeCoverPlayer } from '../components/YouTubeCoverPlayer';
import { PRODUCTS, ALL_SHADES } from '../data/cosmeticsData';
import { JOURNAL_ARTICLES, QUICK_BEAUTY_TIPS } from '../data/journalData';
import { Product, Shade } from '../types';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Gift, Droplets, Star, BookOpen, Leaf, Recycle } from 'lucide-react';

interface HomePageProps {
  onAddToCart: (product: Product, shade: Shade) => void;
  onQuickView: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onAddToCart,
  onQuickView,
}) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-0 animate-fadeIn">
      {/* 1. Hero Cover Art & Philosophy No. 01 with KoColor / ZoeWear / ZoeWave */}
      <HeroSection
        onExploreComplexion={() => navigate('/shop?category=COMPLEXION VEIL')}
        onOpenQuiz={() => navigate('/shade-finder')}
        onQuickViewProduct={onQuickView}
        featuredProduct={PRODUCTS[0]}
      />


      {/* 3. The Rainbow of Living Skin & Botanical Color Spectrum */}
      <RainbowSpectrumSection
        onAddToCart={onAddToCart}
        onQuickView={onQuickView}
      />

      {/* 3. Philosophy & Manifesto Teaser Section (Soft Petal Blush & Wisteria Wash) */}
      <section className="bg-gradient-to-br from-[#FCEFF4] via-[#FDF6F9] to-[#F5EFFA] py-20 border-b border-[#E9D9E4] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F2B5C7]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Dedicated Philosophy Centerpiece: Beautifully You. Naturally Free. + Manifesto Video */}
          <div className="bg-gradient-to-r from-[#FDF3F7] via-[#FFFFFF] to-[#F6F0FA] rounded-3xl p-8 sm:p-12 border border-[#EBDCE6] shadow-sm relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
              {/* Left: Brand Philosophy & Quote */}
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center space-x-2 text-[10px] font-sans font-semibold tracking-[0.24em] text-[#8C4B5E] uppercase bg-white/95 px-4 py-1.5 rounded-full border border-[#EED9E2] shadow-2xs">
                  <span>ZOE · NUDE COSMETICS</span>
                  <span>·</span>
                  <span className="text-[#261E24]">THE BRAND PHILOSOPHY</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#261E24] tracking-tight font-normal leading-tight">
                  Beautifully You. Naturally Free.
                </h3>

                <div className="p-6 bg-[#FDF6F9]/95 rounded-2xl border border-[#E9D1DC] shadow-xs">
                  <p className="font-serif italic text-base sm:text-lg text-[#261E24] leading-relaxed">
                    &ldquo;Cosmetics should never make someone feel that their natural self isn&rsquo;t enough. They should make someone feel even more comfortable, confident, and free to be themselves.&rdquo;
                  </p>
                  <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-[#8C4B5E] uppercase block mt-3">
                    — CELEBRATE YOUR NATURAL BEAUTY
                  </span>
                </div>
              </div>

              {/* Right: The Video next to the Lower Words */}
              <div className="lg:col-span-7">
                <YouTubeCoverPlayer
                  videoId="EzTReAG2Ctk"
                  title="Zoe · Nude Cosmetics Manifesto Cinema"
                  quote="“Naturally Free.”"
                />
              </div>
            </div>

            {/* 4 Thematic Mode Cards in Soft Harmonious Pastels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Pillar 1 — Rose Quartz */}
              <div className="bg-[#FDF4F7] rounded-2xl p-6 border border-[#EED7E0] space-y-3 shadow-2xs hover:border-[#D497AA] transition-all">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-bold text-[#261E24]">
                    Feel Free & Comfortable in Your Own Skin
                  </h4>
                  <span className="text-[10px] bg-white/90 text-[#8C4B5E] px-2.5 py-0.5 rounded-full font-semibold uppercase border border-[#EED7E0]">
                    Mantra 01
                  </span>
                </div>
                <div className="h-[2px] w-12 bg-[#E399AF] rounded-full" />
                <p className="text-xs text-[#4E444B] leading-relaxed font-light">
                  Feel free. Feel beautiful. Feel like you. Feel comfortable in your own skin. Be free. Be natural. Be you. Love your skin. Embrace your beauty. Confidence begins in your own skin.
                </p>
              </div>

              {/* Pillar 2 — Apricot Peach */}
              <div className="bg-[#FEF5EE] rounded-2xl p-6 border border-[#F0DCCB] space-y-3 shadow-2xs hover:border-[#DCA689] transition-all">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-bold text-[#261E24]">
                    Nothing to Hide. Everything to Love.
                  </h4>
                  <span className="text-[10px] bg-white/90 text-[#8E5240] px-2.5 py-0.5 rounded-full font-semibold uppercase border border-[#F0DCCB]">
                    Mantra 02
                  </span>
                </div>
                <div className="h-[2px] w-12 bg-[#ECB091] rounded-full" />
                <p className="text-xs text-[#4E444B] leading-relaxed font-light">
                  Your beauty. Your way. Enhance your beauty. Never hide it. Beauty that feels like you. Reveal your natural beauty. Simply you. Naturally beautiful. Let your natural beauty shine.
                </p>
              </div>

              {/* Pillar 3 — Wisteria Lavender */}
              <div className="bg-[#F6F1FA] rounded-2xl p-6 border border-[#E2D6EE] space-y-3 shadow-2xs hover:border-[#B69FD4] transition-all">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-bold text-[#261E24]">
                    Beauty Begins With Being Yourself
                  </h4>
                  <span className="text-[10px] bg-white/90 text-[#5D4B7A] px-2.5 py-0.5 rounded-full font-semibold uppercase border border-[#E2D6EE]">
                    Mantra 03
                  </span>
                </div>
                <div className="h-[2px] w-12 bg-[#BCA9DA] rounded-full" />
                <p className="text-xs text-[#4E444B] leading-relaxed font-light">
                  Be comfortable. Be confident. Be beautiful. Your skin. Your beauty. Your freedom. Own your beauty. Own your confidence. Celebrate the beauty of being you. Feel good in the skin you&rsquo;re in.
                </p>
              </div>

              {/* Pillar 4 — Celadon Sage */}
              <div className="bg-[#F0F7F2] rounded-2xl p-6 border border-[#D4E6D9] space-y-3 shadow-2xs hover:border-[#94BF9F] transition-all">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-bold text-[#261E24]">
                    Beauty Without Boundaries
                  </h4>
                  <span className="text-[10px] bg-white/90 text-[#3F6451] px-2.5 py-0.5 rounded-full font-semibold uppercase border border-[#D4E6D9]">
                    Mantra 04
                  </span>
                </div>
                <div className="h-[2px] w-12 bg-[#9AC4A6] rounded-full" />
                <p className="text-xs text-[#4E444B] leading-relaxed font-light">
                  Naturally beautiful. Unapologetically you. The freedom to be beautiful. Less hiding. More shining. Beauty, without pretending. Simply beautiful. Completely you. Uncover confidence. Embrace beauty.
                </p>
              </div>
            </div>
          </div>

          {/* Zoe Nude Brand Philosophy Ribbon */}
          <div className="mt-10 bg-white/95 rounded-2xl p-6 sm:p-8 border border-[#E9D9E4] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-[#8C4B5E] uppercase">
                THE PHILOSOPHY OF ZOE · NUDE COSMETICS
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#261E24]">
                Confidence Begins in Your Own Skin
              </h3>
              <p className="text-xs text-[#5E525A] max-w-xl">
                Cosmetics should make you feel even more comfortable, confident, and free to be yourself. Discover lightweight second-skin veils, lip cashmeres, and living cheek glazes.
              </p>
            </div>
            <Link
              to="/manifesto"
              className="bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA] text-xs font-semibold px-6 py-3 rounded tracking-wider uppercase transition-colors whitespace-nowrap inline-flex items-center space-x-2"
            >
              <span>Read The Manifesto</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Bespoke Essentials Showcase (Celadon Sage Botanical Pastel Wash) */}
      <section className="bg-gradient-to-br from-[#EFF7F2] via-[#F6FAF7] to-[#EDF5F4] py-20 border-b border-[#D7E6DC] relative overflow-hidden">
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#A7CEB4]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header Row: Atelier Staples / Bespoke Essentials + First Cinema Video */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Section Title & Navigation */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-[#6E625D] uppercase block">
                ATELIER STAPLES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2B211E] font-normal leading-tight">
                Bespoke Essentials
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#4E4542] leading-relaxed font-light">
                Handcrafted formulations engineered with second-skin breathability, bio-identical lipids, and living mineral undertones to enhance your authentic radiance.
              </p>
              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center space-x-2 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#2B211E] hover:text-[#85513f] transition-colors group"
                >
                  <span>VIEW ALL FORMULATIONS IN SHOP</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right: The First Video (OPj5GAZ3v5I) in this Header */}
            <div className="lg:col-span-7">
              <YouTubeCoverPlayer
                videoId="OPj5GAZ3v5I"
                title="Zoe · Nude Cosmetics Bespoke Essentials Cinema"
                quote="“Enhance your beauty. Never hide it.”"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Adaptive Skin Intelligence Teaser Banner (Apricot Peach & Rose Pastel Glow) */}
      <section className="bg-gradient-to-br from-[#FEF3EA] via-[#FDF5F6] to-[#F6EFFA] py-16 border-b border-[#EBDCE5] relative overflow-hidden">
        <div className="absolute top-0 right-1/3 w-80 h-80 bg-[#F4C2A2]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/95 rounded-2xl p-8 sm:p-12 border border-[#EBDCE5] shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8E5240] flex items-center space-x-1.5">
                <Sparkles size={12} />
                <span>ADAPTIVE SKIN INTELLIGENCE</span>
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#261E24]">
                Find Your True Match in 90 Seconds.
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#4E444B] leading-relaxed">
                Take our 4-point undertone assessment. We analyze lipid density and vascular reflection to pair you with your exact biomimetic shade profile.
              </p>
              <div className="flex items-center space-x-6 text-xs text-[#6B5B66] pt-2">
                <span className="flex items-center space-x-1">
                  <ShieldCheck size={13} className="text-[#3F6451]" />
                  <span>100% Shade Guarantee</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Gift size={13} className="text-[#8C4B5E]" />
                  <span>Trio Card Included</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/studio"
                className="bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA] text-xs font-sans font-semibold tracking-[0.14em] uppercase px-7 py-4 rounded shadow transition-all whitespace-nowrap inline-flex items-center justify-center space-x-2"
              >
                <span>COMPLEXION STUDIO</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/studio/shade-finder"
                className="bg-[#FDF4F7] hover:bg-[#F8E7EE] text-[#261E24] border border-[#E9D5DF] text-xs font-sans font-semibold tracking-[0.14em] uppercase px-5 py-4 rounded transition-all whitespace-nowrap inline-flex items-center justify-center space-x-1"
              >
                <span>TAKE QUIZ</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. The Editorial Teaser: Soft Wisteria Lavender & Powder Sky Wash */}
      <section className="bg-gradient-to-br from-[#F4EEFA] via-[#FAF7FC] to-[#EFF5FB] py-20 border-b border-[#E3D8EB] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-[#85513f] uppercase block">
                THE ZOE EDITORIAL · ARTICLES &amp; TIPS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E] font-normal">
                Atelier Guides &amp; Living-Skin Craft
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/editorial"
                className="inline-flex items-center space-x-2 text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#2B211E] hover:text-[#85513f] transition-colors group"
              >
                <span>ALL {JOURNAL_ARTICLES.length} ARTICLES</span>
                <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/editorial/tips"
                className="inline-flex items-center space-x-2 text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D] hover:text-[#85513f] transition-colors group"
              >
                <span>{QUICK_BEAUTY_TIPS.length} DAILY RULES</span>
                <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/editorial/codex"
                className="inline-flex items-center space-x-2 text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D] hover:text-[#85513f] transition-colors group"
              >
                <span>INCI CODEX</span>
                <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/editorial/science"
                className="inline-flex items-center space-x-2 text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D] hover:text-[#85513f] transition-colors group"
              >
                <span>10-LEVEL SCIENCE BLOG</span>
                <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[JOURNAL_ARTICLES[0], JOURNAL_ARTICLES[1], JOURNAL_ARTICLES[4]].map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#E8DFD5] hover:border-[#85513f] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <Link
                    to={`/editorial/articles/${article.slug}`}
                    aria-label={`Read guide: ${article.title}`}
                    className="block w-full text-left aspect-[4/3] overflow-hidden bg-[#F2EDE4]"
                  >
                    <img
                      src={article.heroImage}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${article.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700`}
                    />
                  </Link>
                  <div className="p-6 space-y-2.5">
                    <div className="text-xs font-sans text-[#6E625D] flex items-center space-x-2">
                      <span className="font-mono text-[11px] text-[#85513f] font-semibold tabular-nums">
                        {article.monographNumber || '01'}
                      </span>
                      <span aria-hidden="true" className="text-[#D4C5B9]">·</span>
                      <span>{article.categoryLabel}</span>
                    </div>
                    <h3 className="font-serif text-xl text-[#2B211E] font-normal leading-snug">
                      <Link
                        to={`/editorial/articles/${article.slug}`}
                        className="hover:text-[#85513f] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="font-sans text-xs text-[#5C504A] leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#F0EEE8] bg-[#FAF6F0] flex items-center justify-between text-xs font-sans">
                  <span className="text-[#6E625D] tabular-nums">{article.readTime}</span>
                  <Link
                    to={`/editorial/articles/${article.slug}`}
                    className="text-[#85513f] hover:text-[#2B211E] font-semibold inline-flex items-center space-x-1 transition-colors"
                  >
                    <span>Read Guide</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEW PACKAGING TECHNOLOGY: REUSABLE, MODULAR & COMPOSTABLE BAMBOO (Celadon Sage Pastel Wash) */}
      <section className="bg-gradient-to-br from-[#EDF6F0] via-[#F6FAF7] to-[#E9F3EE] py-20 border-b border-[#D5E5DA] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Explanatory Copy */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <span className="text-[11px] font-sans font-semibold tracking-[0.18em] text-[#3F6451] uppercase block">
                  New Packaging Technology · Nude by Nature
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#261E24] font-normal leading-tight text-balance">
                  Reusable, Modular &amp; Compostable Bamboo Tech
                </h2>
                <p className="font-sans text-sm text-[#4E444B] leading-relaxed font-light">
                  Our next-generation vessel architecture rethinks cosmetic hardware from the inside out. Rather than sealing formulas inside single-use plastics, each bamboo tube is engineered as a reusable, composable system—separating cleanly into a bamboo cap, precision dispenser, durable outer tube, and removable base for effortless refill cycles.
                </p>
                <p className="font-sans text-xs text-[#594E55] leading-relaxed font-light">
                  Crafted from natural bamboo fiber where packaging components meet applicable compostability requirements, this lighter-footprint structure keeps precision dosing intact while eliminating excess waste.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-white/95 rounded-xl p-4 border border-[#D4E5D9] space-y-1.5">
                  <div className="flex items-center space-x-2 text-[#3F6451]">
                    <Recycle size={15} />
                    <span className="text-xs font-sans font-semibold text-[#261E24]">
                      Reusable &amp; Composable
                    </span>
                  </div>
                  <p className="text-xs text-[#645960] leading-relaxed font-light">
                    Modular four-part architecture—cap, dispenser, tube, and base—built for simple refilling and long-term reuse.
                  </p>
                </div>

                <div className="bg-white/95 rounded-xl p-4 border border-[#D4E5D9] space-y-1.5">
                  <div className="flex items-center space-x-2 text-[#3F6451]">
                    <Leaf size={15} />
                    <span className="text-xs font-sans font-semibold text-[#261E24]">
                      Compostable Bamboo
                    </span>
                  </div>
                  <p className="text-xs text-[#645960] leading-relaxed font-light">
                    Unbleached botanical bamboo parts designed for a lower carbon footprint where compostability criteria are met.
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to="/about/tech/packaging"
                  className="bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA] text-xs font-sans font-semibold tracking-[0.14em] uppercase px-6 py-3.5 rounded-lg transition-colors inline-flex items-center space-x-2 whitespace-nowrap shrink-0"
                >
                  <span>Explore Packaging Tech</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/about/tech"
                  className="bg-white hover:bg-[#EFF7F2] text-[#261E24] border border-[#CFE2D5] text-xs font-sans font-semibold tracking-[0.14em] uppercase px-5 py-3.5 rounded-lg transition-colors inline-flex items-center space-x-2 whitespace-nowrap shrink-0"
                >
                  <span>View Tech Hub</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right: Infographic Visual */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-[#D4E5D9] bg-[#F2F8F4] shadow-lg">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/image_e2ccaccb.png`}
                  alt="Zoe Nude Cosmetics reusable and compostable bamboo packaging tube exploded architecture showing bamboo cap, precision dispenser, bamboo tube, and bamboo base"
                  className="w-full h-auto block object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Quiet Confidence Pastel Dusk Velvet Banner */}
      <QuietConfidenceSection
        onShopCollection={() => navigate('/shop')}
        onOpenQuiz={() => navigate('/shade-finder')}
      />

      {/* 9. AT THE VERY BOTTOM: AI BIO-COSMETOLOGY LAB INNOVATION (Twilight Lavender-Slate) */}
      <section className="bg-gradient-to-b from-[#2E2636] via-[#372D41] to-[#2B3140] text-[#FDF7FA] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#4B3E57] relative overflow-hidden">
        {/* Subtle pastel twilight ambient glow */}
        <div className="absolute top-0 right-1/4 w-[420px] h-[220px] bg-[#E8A5B8]/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[220px] bg-[#A8C4DF]/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="bg-white/[0.06] rounded-3xl p-8 sm:p-12 border border-[#E8D5E6]/15 backdrop-blur-sm flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-4 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E8A5B8]/20 border border-[#F1C4D2]/30 text-[#F6D3DF] text-[10px] font-sans font-semibold tracking-[0.2em] uppercase">
                <Sparkles size={12} className="text-[#F6D3DF]" />
                <span>INNOVATION &amp; FORMULATION &middot; LOS ANGELES &amp; SAN FRANCISCO</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#FDF7FA] leading-snug">
                Where Artificial Intelligence Meets the Science of Beauty.
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#DFD5E2] leading-relaxed">
                Behind Zoe &ndash; Nude Cosmetics is our AI-powered Bio-Cosmetology Lab with research and development in Los Angeles and San Francisco. We leverage computational intelligence and advanced bioscience to formulate second-skin cosmetics that enhance rather than mask your natural beauty.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-[11px] font-sans">
                <span className="text-[#F3C2D1]">1. AI Bio-Cosmetology</span>
                <span className="text-[#8E7C99]">&middot;</span>
                <span className="text-[#C7DDF0]">2. Advanced Bioscience</span>
                <span className="text-[#8E7C99]">&middot;</span>
                <span className="text-[#C1E2CB]">3. Natural Beauty</span>
              </div>
            </div>

            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              <Link
                to="/about"
                className="bg-[#FDF4F7] hover:bg-white text-[#2A202B] text-xs font-sans font-bold tracking-[0.16em] uppercase px-8 py-4 rounded transition-all shadow-md hover:shadow-xl inline-flex items-center space-x-2"
              >
                <span>DISCOVER THE AI BIO-LAB</span>
                <ArrowRight size={14} />
              </Link>
              <span className="text-[10px] text-[#C8BACD] uppercase tracking-wider font-light">
                The Future of Beauty Is Being Formulated
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
