import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Droplets,
  FlaskConical,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../data/cosmeticsData';
import { INGREDIENT_CODEX, JOURNAL_ARTICLES } from '../data/journalData';
import { Product, Shade } from '../types';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import {
  SHOP_CATEGORIES,
  getShopCategoryByValue,
} from '../utils/navigation';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './NotFoundPage';

interface ProductDetailPageProps {
  onAddToCart: (product: Product, shade: Shade) => void;
  onQuickView: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  onAddToCart,
  onQuickView,
}) => {
  const { productId } = useParams<{ productId: string }>();
  const product = PRODUCTS.find((p) => p.id === productId);

  const [selectedShade, setSelectedShade] = useState<Shade | null>(
    product?.shades[0] || null
  );
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedShade(product.shades[0] || null);
      setAdded(false);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <NotFoundPage
        title="Formulation not found"
        description="That atelier product URL does not exist in our current collection."
      />
    );
  }

  const activeShade = selectedShade || product.shades[0];
  const isTool = product.category === 'BRUSHES & TOOLS';
  const categoryMeta = getShopCategoryByValue(product.category);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const relatedCodex = INGREDIENT_CODEX.filter((entry) =>
    entry.featuredInProducts.some(
      (title) => title.toLowerCase() === product.title.toLowerCase()
    )
  );
  const relatedGuides = JOURNAL_ARTICLES.filter((art) =>
    art.relatedProductIds.includes(product.id)
  ).slice(0, 2);

  const shopSubNav = SHOP_CATEGORIES.map((cat) => ({
    label: cat.shortLabel,
    to: cat.to,
    end: cat.slug === 'all',
  }));

  const handleAddToBag = () => {
    if (!activeShade) return;
    onAddToCart(product, activeShade);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="bg-[#FCF8FA] min-h-screen pb-24 text-[#261E24]">
      <SectionSubNav
        ariaLabel="Shop categories"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          { label: categoryMeta.label, to: categoryMeta.to },
          { label: product.title },
        ]}
        items={shopSubNav}
      />

      {/* Open Testing & Formulation Phase Notice */}
      <div
        role="status"
        aria-label="Open testing and formulation development notice"
        className="bg-gradient-to-r from-[#F4EEFA] via-[#FDF1F5] to-[#FEF4EC] border-b border-[#E8D5E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start sm:items-center gap-2.5 text-xs font-sans text-[#261E24]">
            <FlaskConical size={15} aria-hidden="true" className="text-[#8C4B5E] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="font-semibold text-[#8C4B5E]">Formulation Phase · Open Testing:</strong>{' '}
              This ZoeNude formulation is in open testing and active laboratory development prior to general release.
            </span>
          </div>
          <Link
            to="/about/contact"
            className="text-xs font-sans font-semibold text-[#261E24] hover:text-[#8C4B5E] inline-flex items-center gap-1 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#D4B4C2]"
          >
            <span>Tester Inquiries</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-20">
        {/* Primary Product Architectural Showcase */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/4] sm:aspect-[16/14] rounded-2xl overflow-hidden bg-gradient-to-br from-[#FAF2F6] via-[#FCF8FA] to-[#F1F8F3] border border-[#E9DCE6]">
              <img
                src={product.image}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-white border border-[#E8DDD2] space-y-1">
                <Droplets size={15} className="text-[#85513f]" />
                <div className="text-xs font-sans font-semibold text-[#2B211E]">
                  {isTool ? 'Vegan Micro-Fibers' : '94% Bio-Lipids'}
                </div>
                <p className="text-[11px] font-sans text-[#6E625D]">
                  {isTool ? 'Cloud-soft cruelty-free bristles' : 'Zero cyclic silicones or talc'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E8DDD2] space-y-1">
                <Leaf size={15} className="text-[#55715E]" />
                <div className="text-xs font-sans font-semibold text-[#2B211E]">
                  {isTool ? '100% Bamboo Handles' : 'Refillable Vessel'}
                </div>
                <p className="text-[11px] font-sans text-[#6E625D]">
                  {isTool ? 'Warm brushed brass & linen roll' : 'Modular glass & bamboo hardware'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E8DDD2] space-y-1">
                <ShieldCheck size={15} className="text-[#85513f]" />
                <div className="text-xs font-sans font-semibold text-[#2B211E]">
                  {isTool ? 'Zero-Drag Design' : 'Shade Guarantee'}
                </div>
                <p className="text-[11px] font-sans text-[#6E625D]">
                  {isTool ? 'Calibrated for bio-lipid formulas' : '3-shade sample card included'}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Sticky Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3 border-b border-[#E8DDD2] pb-6">
              <div className="flex items-center justify-between gap-3 text-xs font-sans text-[#6E625D]">
                <Link
                  to={categoryMeta.to}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#85513f] hover:text-[#2B211E] transition-colors"
                >
                  {product.category}
                </Link>
                <div className="flex items-center gap-1 text-[#2B211E]">
                  <Star size={13} className="fill-[#85513f] text-[#85513f]" />
                  <span className="font-semibold tabular-nums">{product.rating}</span>
                  <span className="text-[#7D6E68] tabular-nums">
                    ({product.reviewsCount} reviews)
                  </span>
                </div>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#2B211E] font-normal leading-tight text-balance">
                {product.title}
              </h1>

              <p className="font-sans text-sm text-[#5C4D47] font-light">
                {product.subtitle}
              </p>

              <div className="flex items-baseline justify-between pt-2">
                <span className="font-serif text-3xl text-[#2B211E] tabular-nums">
                  ${product.price}
                </span>
                {product.volume && (
                  <span className="font-mono text-xs text-[#7D6E68] tabular-nums">
                    {product.volume}
                  </span>
                )}
              </div>
            </div>

            {/* Shade Selector */}
            {activeShade && (
              <div className="space-y-3.5">
                <div className="flex items-baseline justify-between gap-2 text-xs font-sans">
                  <span className="font-semibold text-[#2B211E]">
                    {isTool
                      ? `Edition ${activeShade.code} · ${activeShade.name}`
                      : `Shade ${activeShade.code} · ${activeShade.name}`}
                  </span>
                  {!isTool && (
                    <span className="text-[#7D6E68]">
                      {activeShade.spectrum} · {activeShade.undertone}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {product.shades.map((shade) => {
                    const isSelected = shade.id === activeShade.id;
                    return (
                      <button
                        key={shade.id}
                        type="button"
                        onClick={() => setSelectedShade(shade)}
                        title={`${shade.code} — ${shade.name}`}
                        aria-label={`Select shade ${shade.code} ${shade.name}`}
                        aria-pressed={isSelected}
                        className={`w-9 h-9 rounded-full transition-all border ${
                          isSelected
                            ? 'ring-2 ring-[#3A2B35] ring-offset-2 ring-offset-[#FCF8FA] border-[#3A2B35] scale-105'
                            : 'border-black/15 hover:scale-105'
                        }`}
                        style={{ backgroundColor: shade.hex }}
                      />
                    );
                  })}
                </div>

                <p className="text-xs font-sans text-[#6B5B66] leading-relaxed">
                  {activeShade.description}
                </p>
              </div>
            )}

            {/* Primary Add to Bag CTA */}
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={handleAddToBag}
                className={`w-full py-4 px-6 rounded-xl text-xs font-sans font-semibold tracking-[0.16em] uppercase transition-colors flex items-center justify-center gap-2.5 ${
                  added
                    ? 'bg-[#3F6451] text-white'
                    : 'bg-[#3A2B35] hover:bg-[#523C4B] text-[#FDF7FA]'
                }`}
              >
                {added ? <Check size={15} /> : <ShoppingBag size={15} />}
                <span>
                  {added
                    ? `Added ${activeShade?.name} to Bag`
                    : `Add to Bag · $${product.price}`}
                </span>
              </button>

              <Link
                to="/studio/shade-finder"
                className="w-full py-3 px-5 rounded-xl bg-white border border-[#E2D6CA] hover:border-[#85513f] text-xs font-sans font-semibold text-[#2B211E] hover:text-[#85513f] transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles size={14} className="text-[#85513f]" />
                <span>Not sure of your undertone? Open Shade Finder</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* Formulation Narrative */}
            <div className="pt-4 border-t border-[#E8DDD2] space-y-4">
              <p className="font-sans text-sm text-[#362C29] leading-[1.78]">
                {product.longDescription}
              </p>

              <div className="space-y-2">
                <h2 className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#85513f]">
                  Atelier Benefits
                </h2>
                <ul className="space-y-1.5">
                  {product.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-[#4E4542]"
                    >
                      <Check size={14} className="text-[#55715E] mt-0.5 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Key Biomimetic Ingredients / Tool Craftsmanship */}
        <section className="pt-14 border-t border-[#E8DDD2] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#55715E]">
              {isTool ? 'Tool Craftsmanship' : 'Formulation Architecture'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal leading-snug">
              {isTool ? 'Materials & Ergonomics' : 'Key Bio-Lipid Actives'}
            </h2>
            <p className="font-sans text-sm text-[#5C4D47] leading-relaxed font-light">
              {isTool
                ? `Every handle, ferrule, and bristle density in ${product.title} is calibrated to apply ZoeNude bio-lipid formulas smoothly without disrupting delicate skin texture.`
                : `Every pigment and emollient in ${product.title} is calibrated to move with the living lipid mantle rather than suffocating it.`}
            </p>
            <div className="pt-2">
              <Link
                to={isTool ? '/about/tech/packaging' : '/editorial/codex'}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#55715E] hover:text-[#2B211E] transition-colors"
              >
                <FlaskConical size={14} />
                <span>
                  {isTool
                    ? 'Explore Bamboo Hardware Engineering'
                    : 'Inspect Full Biomimetic INCI Codex'}
                </span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.keyIngredients.map((ing) => (
                <div
                  key={ing}
                  className="bg-white border border-[#E8DDD2] rounded-xl p-5 space-y-1.5"
                >
                  <div className="font-serif text-lg text-[#2B211E]">{ing}</div>
                  <p className="text-xs font-sans text-[#6E625D]">
                    {isTool
                      ? 'Sustainably sourced atelier hardware engineered for balanced grip and zero-drag blending.'
                      : 'Biomimetic active calibrated for 37°C epidermal melt and breathable wear.'}
                  </p>
                </div>
              ))}
            </div>

            {relatedCodex.length > 0 && (
              <div className="bg-[#EFF7F2] border border-[#D5E6DA] rounded-2xl p-5 sm:p-6 space-y-3">
                <div className="text-[11px] font-sans font-semibold tracking-[0.14em] uppercase text-[#3F6451]">
                  Verified INCI Codex Dossiers for This Formula
                </div>
                <div className="flex flex-wrap gap-2">
                  {relatedCodex.map((entry) => (
                    <Link
                      key={entry.id}
                      to={`/editorial/codex?ingredient=${encodeURIComponent(entry.id)}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#D5E6DA] hover:border-[#3F6451] text-xs font-sans font-medium text-[#261E24] hover:text-[#3F6451] transition-colors"
                    >
                      <span>{entry.commonName}</span>
                      <ArrowRight size={12} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Companion Atelier Monographs */}
        {relatedGuides.length > 0 && (
          <section className="pt-14 border-t border-[#E8DDD2] space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85513f]">
                  Application Craft
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal">
                  Featured in The ZOE Editorial
                </h2>
              </div>
              <Link
                to="/editorial"
                className="text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E] inline-flex items-center gap-1.5"
              >
                <span>All Guides</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.id}
                  to={`/editorial/articles/${guide.slug}`}
                  className="bg-white border border-[#E8DDD2] hover:border-[#85513f] rounded-2xl p-5 flex items-center gap-5 transition-colors group"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-[#EFE6DC] shrink-0">
                    <img
                      src={guide.heroImage}
                      alt={guide.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <div className="font-mono text-[10px] text-[#85513f] tabular-nums">
                      Monograph {guide.monographNumber} · {guide.readTime}
                    </div>
                    <h3 className="font-serif text-lg text-[#2B211E] group-hover:text-[#85513f] leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs font-sans text-[#6E625D] line-clamp-2">
                      {guide.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Complete Your Ritual: Related Formulations */}
        <section className="pt-14 border-t border-[#E8DDD2] space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85513f]">
                Complete Your Ritual
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal">
                Pairs Effortlessly With
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-sans font-semibold text-[#2B211E] hover:text-[#85513f] inline-flex items-center gap-1.5"
            >
              <span>Shop All Formulations</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
