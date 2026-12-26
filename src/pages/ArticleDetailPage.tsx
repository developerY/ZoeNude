import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  FlaskConical,
  Link2,
  ShoppingBag,
} from 'lucide-react';
import {
  INGREDIENT_CODEX,
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
  SKIN_CLIMATE_FILTERS,
  SKIN_CONCERN_FILTERS,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { PRODUCTS } from '../data/cosmeticsData';
import { Product, Shade } from '../types';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { getArticleNeighbors } from '../utils/editorialFilters';
import { getEditorialSubNav } from '../utils/navigation';
import { useSavedEditorial } from '../hooks/useSavedEditorial';
import { NotFoundPage } from './NotFoundPage';

interface ArticleDetailPageProps {
  onAddToCart: (product: Product, shade: Shade) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  onAddToCart,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const { savedIds, toggleSave } = useSavedEditorial();

  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  const [readProgress, setReadProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [capsuleAdded, setCapsuleAdded] = useState(false);

  const capsuleProducts = article?.routineCapsule
    ? PRODUCTS.filter((p) => article.routineCapsule!.productIds.includes(p.id))
    : [];

  const [selectedShades, setSelectedShades] = useState<Record<string, Shade>>({});

  useEffect(() => {
    const initial: Record<string, Shade> = {};
    capsuleProducts.forEach((p) => {
      if (p.shades[0]) initial[p.id] = p.shades[0];
    });
    setSelectedShades(initial);
    setCapsuleAdded(false);
  }, [article?.id]);

  // Live window scroll reading progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setReadProgress(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  if (!article) {
    return (
      <NotFoundPage
        title="Monograph not found"
        description="That editorial guide could not be located in The ZOE Editorial archive."
      />
    );
  }

  const isSaved = savedIds.includes(article.id);
  const neighbors = getArticleNeighbors(JOURNAL_ARTICLES, article.id);
  const relatedProducts = PRODUCTS.filter((p) =>
    article.relatedProductIds.includes(p.id)
  );
  const displayNumber =
    article.monographNumber ||
    (neighbors.index >= 0 ? String(neighbors.index + 1).padStart(2, '0') : '01');

  const concernLabels = (article.skinConcerns || [])
    .map((id) => SKIN_CONCERN_FILTERS.find((c) => c.id === id)?.label)
    .filter(Boolean) as string[];

  const climateLabels = (article.climateFit || [])
    .map((id) =>
      id === 'TEMPERATE'
        ? 'Temperate'
        : SKIN_CLIMATE_FILTERS.find((c) => c.id === id)?.label
    )
    .filter(Boolean) as string[];

  const editorialSubNav = getEditorialSubNav({
    articles: JOURNAL_ARTICLES.length,
    tips: QUICK_BEAUTY_TIPS.length,
    codex: INGREDIENT_CODEX.length,
    science: BLOG_POSTS.length,
  });

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddCapsule = () => {
    capsuleProducts.forEach((prod) => {
      const shade = selectedShades[prod.id] || prod.shades[0];
      if (shade) onAddToCart(prod, shade);
    });
    setCapsuleAdded(true);
    setTimeout(() => setCapsuleAdded(false), 2500);
  };

  return (
    <div className="bg-[#FCF9F3] min-h-screen text-[#2B211E] pb-24">
      {/* Live Reading Progress Hairline pinned beneath global header */}
      <div className="sticky top-[76px] z-30 h-[2px] w-full bg-[#EFE6DC]">
        <div
          className="h-full bg-[#85513f] transition-[width] duration-100"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <SectionSubNav
        ariaLabel="Editorial sections"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Editorial', to: '/editorial' },
          { label: 'Articles', to: '/editorial' },
          { label: article.title },
        ]}
        items={editorialSubNav}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-10">
        {/* Monograph Header + Action Utilities */}
        <header className="max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-2 text-xs font-sans text-[#6E625D]">
              <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                Monograph {displayNumber} / {String(neighbors.total).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-[#D4C5B9]">
                ·
              </span>
              <span>{article.categoryLabel}</span>
              <span aria-hidden="true" className="text-[#D4C5B9]">
                ·
              </span>
              <span className="tabular-nums">{article.readTime}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6DACF] bg-white hover:border-[#85513f] text-xs font-sans font-medium text-[#4E4542] hover:text-[#2B211E] transition-colors"
              >
                {copiedLink ? <Check size={13} className="text-[#2F6B43]" /> : <Link2 size={13} />}
                <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSave(article.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-sans font-medium transition-colors ${
                  isSaved
                    ? 'bg-[#2B211E] text-[#FCF9F3] border-[#2B211E]'
                    : 'bg-white text-[#4E4542] border-[#E6DACF] hover:border-[#85513f]'
                }`}
              >
                <Bookmark size={13} className={isSaved ? 'fill-current' : ''} />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] text-[#2B211E] font-normal leading-[1.12] tracking-tight text-balance">
            {article.title}
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#5C504A] leading-relaxed font-light">
            {article.subtitle}
          </p>

          <p className="text-xs font-sans text-[#8C7A73]">
            ZOE Atelier Monograph · Edition IV · Natural Daylight Photography
          </p>
        </header>

        {/* Full-Width Illustrated Plate */}
        <figure className="max-w-4xl mx-auto">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#EFE6DC] border border-[#E6DACF]">
            <EditorialImage
              src={article.heroImage}
              alt={article.title}
              className={`w-full h-full object-cover ${article.imageFocus || 'object-center'}`}
            />
          </div>
          {article.imageCaption && (
            <figcaption className="mt-3 font-serif italic text-xs sm:text-[13px] text-[#7D6E68] leading-relaxed">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        {/* 12-Column Reading Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-2">
          {/* Primary 68ch Reading Column */}
          <article className="lg:col-span-8 max-w-[68ch] space-y-10">
            {/* Editorial Drop-Cap Body */}
            <div className="space-y-5">
              {article.contentParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`font-sans text-[15px] sm:text-base text-[#362C29] leading-[1.84] ${
                    idx === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#2B211E]'
                      : ''
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            {article.pullQuote && (
              <blockquote className="py-7 border-y border-[#E6DACF] text-center px-4">
                <p className="font-serif italic text-2xl sm:text-[26px] text-[#2B211E] leading-relaxed text-balance">
                  &ldquo;{article.pullQuote}&rdquo;
                </p>
              </blockquote>
            )}

            {/* Step-by-Step Protocol */}
            {article.steps && article.steps.length > 0 && (
              <section className="space-y-5 pt-2">
                <div className="space-y-1">
                  <span className="font-mono text-[11px] text-[#85513f] uppercase tracking-[0.14em]">
                    Atelier Protocol
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[28px] text-[#2B211E] font-normal">
                    Step-by-Step Technique
                  </h2>
                </div>

                <div className="divide-y divide-[#ECE2D7] border-y border-[#ECE2D7]">
                  {article.steps.map((step) => (
                    <div key={step.stepNumber} className="py-5 flex items-start gap-5">
                      <span className="font-mono text-sm font-semibold text-[#85513f] pt-0.5 shrink-0 tabular-nums">
                        {step.stepNumber}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-serif text-lg text-[#2B211E] font-medium">
                          {step.title}
                        </h3>
                        <p className="font-sans text-sm text-[#4E4542] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Practice Checklist */}
            <section className="space-y-3.5 pt-2">
              <h2 className="font-serif text-2xl text-[#2B211E] font-normal">
                Key Practice Notes
              </h2>
              <ul className="space-y-3">
                {article.keyTips.map((tip, i) => (
                  <li
                    key={i}
                    className="flex items-start space-x-3 font-sans text-[15px] text-[#362C29] leading-relaxed"
                  >
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#85513f] shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Shoppable Routine Capsule */}
            {article.routineCapsule && capsuleProducts.length > 0 && (
              <section className="bg-[#FAF4EC] border border-[#E6DACF] rounded-2xl p-6 sm:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#85513f]">
                      Routine Capsule
                    </div>
                    <h3 className="font-serif text-2xl text-[#2B211E] mt-0.5 font-normal">
                      {article.routineCapsule.bundleTitle}
                    </h3>
                  </div>
                  <span className="text-xs font-sans text-[#6E625D]">
                    {article.routineCapsule.savingsNote}
                  </span>
                </div>

                <div className="space-y-3">
                  {capsuleProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="bg-white border border-[#E8DDD2] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <Link
                        to={`/product/${prod.id}`}
                        className="flex items-center space-x-3 group min-w-0"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F4EFE6] shrink-0">
                          <EditorialImage
                            src={prod.image}
                            alt={prod.title}
                            fallbackLabel={prod.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-serif text-sm text-[#2B211E] group-hover:text-[#85513f] font-medium truncate transition-colors">
                            {prod.title}
                          </div>
                          <div className="text-xs font-sans text-[#6E625D] tabular-nums">
                            ${prod.price}
                          </div>
                        </div>
                      </Link>

                      {prod.shades.length > 1 && (
                        <div className="flex items-center space-x-1.5 flex-wrap">
                          {prod.shades.slice(0, 5).map((shade) => {
                            const selected = selectedShades[prod.id]?.id === shade.id;
                            return (
                              <button
                                key={shade.id}
                                type="button"
                                title={shade.name}
                                aria-label={`Select shade ${shade.name} for ${prod.title}`}
                                onClick={() =>
                                  setSelectedShades((prev) => ({ ...prev, [prod.id]: shade }))
                                }
                                className={`w-5 h-5 rounded-full border transition-transform ${
                                  selected
                                    ? 'border-[#2B211E] scale-110 ring-1 ring-[#2B211E]'
                                    : 'border-[#D4C5B9]'
                                }`}
                                style={{ backgroundColor: shade.hex }}
                              />
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAddCapsule}
                  className="w-full bg-[#2B211E] hover:bg-[#433430] text-[#FCF9F3] text-xs font-sans font-semibold tracking-[0.14em] uppercase py-3.5 rounded-xl transition-colors inline-flex items-center justify-center space-x-2"
                >
                  {capsuleAdded ? <Check size={14} /> : <ShoppingBag size={14} />}
                  <span>
                    {capsuleAdded ? 'Added Capsule to Your Bag' : 'Add Complete Capsule to Bag'}
                  </span>
                </button>
              </section>
            )}

            {/* Referenced Formulations when no routine capsule */}
            {!article.routineCapsule && relatedProducts.length > 0 && (
              <section className="pt-6 border-t border-[#E8DDD2] space-y-4">
                <h3 className="font-serif text-xl text-[#2B211E] font-normal">
                  Referenced Formulations
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white border border-[#E8DDD2] rounded-xl p-4 flex items-center gap-4"
                    >
                      <Link
                        to={`/product/${product.id}`}
                        className="w-14 h-14 rounded-lg overflow-hidden bg-[#F4EFE6] shrink-0"
                      >
                        <EditorialImage
                          src={product.image}
                          alt={product.title}
                          fallbackLabel={product.title}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1 space-y-1">
                        <Link
                          to={`/product/${product.id}`}
                          className="font-serif text-sm text-[#2B211E] hover:text-[#85513f] font-medium block truncate"
                        >
                          {product.title}
                        </Link>
                        <div className="text-xs font-sans text-[#6E625D] tabular-nums">
                          ${product.price}
                        </div>
                        <div className="flex items-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => onAddToCart(product, product.shades[0])}
                            className="inline-flex items-center gap-1 text-[11px] font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
                          >
                            <ShoppingBag size={12} />
                            <span>Add to Bag</span>
                          </button>
                          <Link
                            to={`/product/${product.id}`}
                            className="text-[11px] font-sans text-[#6E625D] hover:text-[#2B211E]"
                          >
                            View Product →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Previous / Next Monograph Navigation */}
            <nav
              aria-label="Monograph navigation"
              className="pt-10 border-t border-[#E8DDD2] grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {neighbors.prev ? (
                <Link
                  to={`/editorial/articles/${neighbors.prev.slug}`}
                  className="p-5 rounded-xl bg-white border border-[#E8DDD2] hover:border-[#85513f] transition-colors group space-y-1.5"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D6E68] group-hover:text-[#85513f]">
                    <ArrowLeft size={12} />
                    <span>Previous · Monograph {neighbors.prev.monographNumber}</span>
                  </div>
                  <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                    {neighbors.prev.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {neighbors.next && (
                <Link
                  to={`/editorial/articles/${neighbors.next.slug}`}
                  className="sm:text-right p-5 rounded-xl bg-white border border-[#E8DDD2] hover:border-[#85513f] transition-colors group space-y-1.5"
                >
                  <div className="flex items-center sm:justify-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#85513f]">
                    <span>Next · Monograph {neighbors.next.monographNumber}</span>
                    <ArrowRight size={12} />
                  </div>
                  <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                    {neighbors.next.title}
                  </div>
                </Link>
              )}
            </nav>
          </article>

          {/* Right Sticky Margin Notes Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Atelier Rule Box */}
            <div className="bg-[#FAF4EC] border border-[#E6DACF] rounded-2xl p-6 space-y-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#85513f]">
                The Atelier Rule
              </div>
              <p className="font-serif text-lg text-[#2B211E] leading-snug">
                {article.atelierRule}
              </p>
            </div>

            {/* Scientific Note */}
            {article.scientificNote && (
              <div className="bg-white border border-[#E8DDD2] rounded-2xl p-6 space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#55715E]">
                  <FlaskConical size={13} />
                  <span>Bio-Lipid Note</span>
                </div>
                <p className="font-sans text-xs text-[#4E4542] leading-relaxed">
                  {article.scientificNote}
                </p>
              </div>
            )}

            {/* Clinical Study Benchmark */}
            {article.clinicalStudy && (
              <div className="bg-[#2B211E] text-[#FCF9F3] rounded-2xl p-6 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#DFB6A5]">
                  Clinical Benchmark · {article.clinicalStudy.duration}
                </div>
                <div className="font-serif text-3xl text-[#FCF9F3] tabular-nums">
                  {article.clinicalStudy.metric}
                </div>
                <div className="text-xs font-sans font-medium text-[#F2E6DA]">
                  {article.clinicalStudy.label}
                </div>
                <p className="text-[11px] font-sans text-[#CBB8AE] leading-relaxed pt-1">
                  {article.clinicalStudy.context} ({article.clinicalStudy.verifiedBy})
                </p>
              </div>
            )}

            {/* Skin Focus & Climate Dossier */}
            {(concernLabels.length > 0 || climateLabels.length > 0) && (
              <div className="border-t border-[#E8DDD2] pt-5 space-y-3 text-xs font-sans">
                {concernLabels.length > 0 && (
                  <div>
                    <div className="text-[#8C7A73] uppercase tracking-[0.14em] text-[10px] font-semibold mb-1">
                      Skin Focus
                    </div>
                    <div className="text-[#2B211E]">{concernLabels.join(' · ')}</div>
                  </div>
                )}
                {climateLabels.length > 0 && (
                  <div>
                    <div className="text-[#8C7A73] uppercase tracking-[0.14em] text-[10px] font-semibold mb-1">
                      Climate Fit
                    </div>
                    <div className="text-[#2B211E]">{climateLabels.join(' · ')}</div>
                  </div>
                )}
              </div>
            )}

            <div className="border-t border-[#E8DDD2] pt-5">
              <Link
                to="/editorial"
                className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
              >
                <ArrowLeft size={13} />
                <span>Back to All Monographs</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
