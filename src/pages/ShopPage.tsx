import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/cosmeticsData';
import { Product, Shade } from '../types';
import { ProductCard } from '../components/ProductCard';
import { YouTubeCoverPlayer } from '../components/YouTubeCoverPlayer';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import {
  SHOP_CATEGORIES,
  getShopCategoryBySlug,
  getShopCategoryByValue,
} from '../utils/navigation';
import { Search, ArrowUpDown, ArrowRight, Smartphone, Zap, RotateCw, PackageCheck, Leaf, Recycle, FlaskConical } from 'lucide-react';

interface ShopPageProps {
  onAddToCart: (product: Product, shade: Shade) => void;
  onQuickView: (product: Product) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onAddToCart,
  onQuickView,
}) => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const legacyCategory = searchParams.get('category');
  const activeCategoryMeta = categorySlug
    ? getShopCategoryBySlug(categorySlug)
    : legacyCategory
    ? getShopCategoryByValue(legacyCategory)
    : SHOP_CATEGORIES[0];

  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  useEffect(() => {
    const q = searchParams.get('search');
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  const selectedCategory = activeCategoryMeta.value;

  const shopSubNav = SHOP_CATEGORIES.map((cat) => {
    const count =
      cat.value === 'ALL'
        ? PRODUCTS.length
        : PRODUCTS.filter((p) => p.category === cat.value).length;
    return {
      label: cat.shortLabel,
      to: cat.to,
      end: cat.slug === 'all',
      meta: `${count}`,
    };
  });

  // Filter & Sort logic
  let filtered = PRODUCTS.filter((p) => {
    const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesQuery =
      searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.keyIngredients.some((i) => i.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  if (sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="bg-gradient-to-b from-[#FDF4F7] via-[#FCF8FA] to-[#F3F8F5] min-h-screen pb-24 animate-fadeIn">
      <SectionSubNav
        ariaLabel="Shop collections"
        breadcrumbs={
          activeCategoryMeta.slug === 'all'
            ? [
                { label: 'Home', to: '/' },
                { label: 'Shop All Formulations' },
              ]
            : [
                { label: 'Home', to: '/' },
                { label: 'Shop', to: '/shop' },
                { label: activeCategoryMeta.label },
              ]
        }
        items={shopSubNav}
      />

      {/* Open Testing & Formulation Phase Alert */}
      <section
        role="status"
        aria-label="Open testing and formulation development notice"
        className="bg-gradient-to-r from-[#F4EEFA] via-[#FDF1F5] to-[#FEF4EC] border-b border-[#E5D5E4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6">
            <div className="flex items-start gap-3 max-w-4xl">
              <FlaskConical
                size={18}
                aria-hidden="true"
                className="text-[#6D4E7E] mt-0.5 shrink-0"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-sans font-semibold tracking-[0.14em] uppercase text-[#6D4E7E]">
                  <span>Formulation Phase</span>
                  <span aria-hidden="true">·</span>
                  <span>Open Testing &amp; Active Development</span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-[#261E24] leading-relaxed">
                  All ZoeNude products shown here are currently in open testing and still in development at our California bio-cosmetology labs. Formulas, shade calibrations, and refillable bamboo-and-glass vessels are being refined with early testers ahead of general release.
                </p>
              </div>
            </div>
            <Link
              to="/about/contact"
              className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#261E24] hover:text-[#8C4B5E] transition-colors whitespace-nowrap shrink-0 self-start md:self-center underline underline-offset-4 decoration-[#D4B8C8] hover:decoration-[#8C4B5E]"
            >
              <span>Join Open Testing</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {activeCategoryMeta.slug !== 'all' ? (
        <section className="bg-gradient-to-b from-[#FCEFF4] to-[#FCF8FA] py-12 sm:py-16 border-b border-[#E9D9E4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C4B5E] block">
                Atelier Collection · {filtered.length} {filtered.length === 1 ? 'Formulation' : 'Formulations'}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl text-[#261E24] font-normal leading-tight">
                {activeCategoryMeta.label}
              </h1>
              <p className="font-sans text-sm sm:text-base text-[#4E444B] font-light leading-relaxed">
                {activeCategoryMeta.description}
              </p>
            </div>
            <Link
              to="/shop"
              className="text-xs font-sans font-semibold text-[#8C4B5E] hover:text-[#261E24] inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>View All Formulations</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>
      ) : (
      /* Self-Powered Dispenser Flow Section: Shop, Tap, Turn, Collect */
      <section className="bg-gradient-to-br from-[#FDF1F5] via-[#FAF5FC] to-[#EFF7F2] py-12 sm:py-16 border-b border-[#E9DAE3] relative overflow-hidden">
        <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-[#E8A5B8]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Self-Powered Dispenser Video (fsfoCDkXf80) */}
            <div className="lg:col-span-6">
              <YouTubeCoverPlayer
                videoId="fsfoCDkXf80"
                title="Zoe · Nude Cosmetics Self-Powered Dispenser Experience"
                quote="“Shop. Tap. Turn. Collect.”"
              />
            </div>

            {/* Right: 4-Step Shop, Tap, Turn, Collect Guide */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-[#8C4B5E] uppercase block">
                  ZOE NUDE APP &amp; SELF-POWERED DISPENSER
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl text-[#261E24] font-normal leading-tight">
                  Shop, Tap, Turn &amp; Collect
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="bg-[#FDF4F7]/95 rounded-xl p-4 border border-[#EED8E1] space-y-1.5 shadow-2xs">
                  <div className="flex items-center space-x-2 text-[#8C4B5E]">
                    <Smartphone size={15} />
                    <span className="text-xs font-sans font-semibold tracking-wider uppercase text-[#261E24]">
                      1. SHOP
                    </span>
                  </div>
                  <p className="text-xs text-[#4E444B] leading-relaxed font-light">
                    Open the Zoe Nude app, choose your beauty product and pay.
                  </p>
                </div>

                <div className="bg-[#FEF5EE]/95 rounded-xl p-4 border border-[#F0DCCB] space-y-1.5 shadow-2xs">
                  <div className="flex items-center space-x-2 text-[#8E5240]">
                    <Zap size={15} />
                    <span className="text-xs font-sans font-semibold tracking-wider uppercase text-[#261E24]">
                      2. TAP
                    </span>
                  </div>
                  <p className="text-xs text-[#4E444B] leading-relaxed font-light">
                    Tap your phone on the Zoe Nude dispenser to authorize your purchase.
                  </p>
                </div>

                <div className="bg-[#F5F0FA]/95 rounded-xl p-4 border border-[#E2D6EE] space-y-1.5 shadow-2xs">
                  <div className="flex items-center space-x-2 text-[#5D4B7A]">
                    <RotateCw size={15} />
                    <span className="text-xs font-sans font-semibold tracking-wider uppercase text-[#261E24]">
                      3. TURN
                    </span>
                  </div>
                  <p className="text-xs text-[#4E444B] leading-relaxed font-light">
                    Give the beautiful hand crank a turn and enjoy the music-box moment!
                  </p>
                </div>

                <div className="bg-[#EFF7F1]/95 rounded-xl p-4 border border-[#D4E6D9] space-y-1.5 shadow-2xs">
                  <div className="flex items-center space-x-2 text-[#3F6451]">
                    <PackageCheck size={15} />
                    <span className="text-xs font-sans font-semibold tracking-wider uppercase text-[#261E24]">
                      4. COLLECT
                    </span>
                  </div>
                  <p className="text-xs text-[#4E444B] leading-relaxed font-light">
                    Your product is dispensed. Pick it up and enjoy!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      <div id="shop-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 scroll-mt-24">
        {/* Controls Bar: Search & Sort */}
        <div className="space-y-6 mb-10 pb-6 border-b border-[#E8DFD5]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#85513f]"
              />
              <input
                type="text"
                placeholder="Search formulations or ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#E8DFD5] rounded-xl pl-9 pr-4 py-2.5 text-xs font-sans placeholder-[#807571] focus:outline-none focus:border-[#2B211E]"
              />
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-xs text-[#6E625D] tabular-nums">
                Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'formulation' : 'formulations'}
              </span>
              <div className="flex items-center space-x-1.5 bg-white border border-[#E8DFD5] rounded-lg px-3 py-1.5 text-xs">
                <ArrowUpDown size={13} className="text-[#6E625D]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent border-none text-xs text-[#2B211E] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#E8DFD5] space-y-3">
            <p className="font-serif text-xl text-[#2B211E]">No formulations found</p>
            <p className="font-sans text-xs text-[#6E625D]">
              Try clearing your search filters to explore all essentials.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                navigate('/shop');
              }}
              className="bg-[#2B211E] text-white text-xs font-semibold px-5 py-2.5 rounded-lg tracking-wider uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}

        {/* Complimentary Shade Sample Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#FDF1F5] via-[#F7F1FA] to-[#FEF4EC] p-6 sm:p-8 rounded-2xl border border-[#E8D9E5] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[10px] font-sans font-semibold tracking-wider uppercase text-[#8C4B5E] block">
              100% COMPLEXION CONFIDENCE
            </span>
            <h3 className="font-serif text-xl text-[#261E24]">
              Every order arrives with 3 complimentary adjacent shade cards.
            </h3>
            <p className="text-xs font-sans text-[#5E525A]">
              Test in true daylight before opening your full glass bottle. Free exchanges anytime.
            </p>
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-[#3A2B35] text-white text-xs font-semibold px-6 py-3 rounded tracking-wider uppercase hover:bg-[#523C4B] whitespace-nowrap cursor-pointer"
          >
            Explore Complexion
          </button>
        </div>

        {/* Nude by Nature · Kind to Nature: 100% Bamboo Resin Packaging Section */}
        <section className="mt-16">
          <div className="bg-gradient-to-br from-[#F2F8F4] via-[#FFFFFF] to-[#EEF6F0] border border-[#D4E6D9] rounded-3xl p-6 sm:p-10 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Bamboo Resin Infographic Image */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-[#D4E6D9] bg-[#EFF7F1] shadow-sm">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/image_70549471.png`}
                    alt="Zoe Nude Cosmetics 100% bamboo resin lip vessel with compostable packaging and reusable design"
                    className="w-full h-auto block object-contain"
                  />
                </div>
              </div>

              {/* Right: Explanatory Copy */}
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-2">
                  <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.22em] text-[#3F6451] uppercase block">
                    Nude by Nature · Kind to Nature
                  </span>
                  <h2 className="font-serif text-2xl sm:text-4xl text-[#261E24] font-normal leading-tight text-balance">
                    100% Bamboo Resin: Reusable Design for a Greener Tomorrow
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-[#4E444B] leading-relaxed font-light">
                    True skin-first formulation belongs in vessels that treat the earth with the same respect. Our botanical lip cashmeres and solid complexion sticks are housed in precision-turned <strong>100% bamboo resin</strong> tubes engineered with a modular, reusable design so you keep the outer hardware while replenishing only the inner bullet.
                  </p>
                  <p className="font-sans text-xs text-[#594E55] leading-relaxed font-light">
                    Built to replace conventional single-use petrochemical plastics, our outer casings integrate compostable bamboo packaging components wherever those parts meet applicable compostability requirements—uniting effortless daily beauty with a lighter footprint.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="bg-white/95 rounded-xl p-4 border border-[#D4E6D9] space-y-1">
                    <div className="flex items-center space-x-2 text-[#3F6451]">
                      <Leaf size={14} />
                      <span className="text-xs font-sans font-semibold text-[#261E24]">
                        100% Bamboo Resin &amp; Compostable Packaging
                      </span>
                    </div>
                    <p className="text-[11px] text-[#645960] leading-relaxed font-light">
                      Warm, tactile bamboo construction using compostable materials where component standards apply.
                    </p>
                  </div>

                  <div className="bg-white/95 rounded-xl p-4 border border-[#D4E6D9] space-y-1">
                    <div className="flex items-center space-x-2 text-[#3F6451]">
                      <Recycle size={14} />
                      <span className="text-xs font-sans font-semibold text-[#261E24]">
                        Reusable Design · A Greener Tomorrow
                      </span>
                    </div>
                    <p className="text-[11px] text-[#645960] leading-relaxed font-light">
                      Crafted for lasting refill cycles—helping keep single-use cosmetic clutter out of daily rituals.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => navigate('/about/tech/packaging')}
                    className="bg-[#3A2B35] hover:bg-[#523C4B] text-white px-6 py-3 rounded-lg text-xs font-sans font-semibold tracking-wider uppercase transition-colors inline-flex items-center space-x-2 whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore Packaging Tech</span>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    onClick={() => {
                      const el = document.getElementById('shop-catalog');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-white hover:bg-[#EFF7F2] text-[#261E24] border border-[#CFE2D5] px-5 py-3 rounded-lg text-xs font-sans font-semibold tracking-wider uppercase transition-colors inline-flex items-center space-x-2 whitespace-nowrap cursor-pointer"
                  >
                    <span>Shop Formulations</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
