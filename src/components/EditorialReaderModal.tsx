import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Link2,
  ShoppingBag,
  Eye,
  FlaskConical,
  ChevronRight,
} from 'lucide-react';
import { BlogPost, JournalArticle, Product, Shade } from '../types';
import { PRODUCTS } from '../data/cosmeticsData';
import { SKIN_CLIMATE_FILTERS, SKIN_CONCERN_FILTERS } from '../data/journalData';
import { EditorialImage } from './editorial/EditorialImage';

interface BlogReaderModalProps {
  post: BlogPost;
  prevPost: BlogPost | null;
  nextPost: BlogPost | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelectPost: (post: BlogPost) => void;
  onClose: () => void;
  onAddToCart: (product: Product, shade: Shade) => void;
  onQuickView: (product: Product) => void;
}

export const BlogReaderModal: React.FC<BlogReaderModalProps> = ({
  post,
  prevPost,
  nextPost,
  isSaved,
  onToggleSave,
  onSelectPost,
  onClose,
  onAddToCart,
  onQuickView,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(post.sections[0]?.id || '');
  const [copiedLink, setCopiedLink] = useState(false);

  // Reset scroll & progress whenever post changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    setReadProgress(0);
    setActiveSectionId(post.sections[0]?.id || '');
  }, [post.id, post.sections]);

  // Lock background scroll & handle Escape key
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (el.scrollTop / maxScroll) * 100)) : 0;
    setReadProgress(progress);

    // Update active TOC item
    const containerTop = el.getBoundingClientRect().top;
    let current = post.sections[0]?.id || '';
    for (const sec of post.sections) {
      const target = el.querySelector<HTMLElement>(`[data-section-id="${sec.id}"]`);
      if (target) {
        const offset = target.getBoundingClientRect().top - containerTop;
        if (offset <= 140) {
          current = sec.id;
        }
      }
    }
    setActiveSectionId(current);
  };

  const scrollToSection = (sectionId: string) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const target = el.querySelector<HTMLElement>(`[data-section-id="${sectionId}"]`);
    if (target) {
      const containerTop = el.getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top - containerTop + el.scrollTop - 88;
      el.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  const handleCopyShareLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#/blog?post=${post.slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const relatedProducts = PRODUCTS.filter((p) => post.relatedProductIds.includes(p.id));
  const paddedLevel = String(post.level).padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1614]/70 backdrop-blur-xs flex items-center justify-center sm:p-4 lg:p-6 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
    >
      <div className="bg-[#FCF9F3] w-full max-w-6xl h-full sm:h-[94vh] sm:rounded-2xl shadow-2xl border border-[#E6DACF] flex flex-col overflow-hidden">
        {/* Sticky Reader Top Bar + Live Reading Progress */}
        <div className="relative bg-[#FCF9F3]/95 backdrop-blur-sm border-b border-[#EADED5] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 z-20">
          <div className="flex items-center space-x-3 min-w-0">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#85513f] shrink-0">
              LEVEL {paddedLevel} / 10
            </span>
            <span className="text-[#D4C5B9] hidden sm:inline">·</span>
            <span className="text-[11px] font-sans tracking-[0.12em] uppercase text-[#6E625D] truncate hidden sm:inline">
              {post.trackLabel}
            </span>
            <span className="text-[#D4C5B9] hidden md:inline">·</span>
            <span className="text-[11px] font-sans text-[#807571] hidden md:inline shrink-0">
              {post.readTime}
            </span>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-[11px] font-sans font-medium text-[#4E4542] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors"
              aria-label="Copy link to essay"
            >
              {copiedLink ? <Check size={14} className="text-[#2F6B43]" /> : <Link2 size={14} />}
              <span className="hidden sm:inline">{copiedLink ? 'Link Copied' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(post.id)}
              className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-[11px] font-sans font-medium transition-colors ${
                isSaved
                  ? 'bg-[#2B211E] text-[#FCF9F3]'
                  : 'text-[#4E4542] hover:text-[#2B211E] hover:bg-[#F3ECE2]'
              }`}
              aria-label={isSaved ? 'Remove from saved reading list' : 'Save essay'}
            >
              <Bookmark size={14} className={isSaved ? 'fill-current' : ''} />
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#4E4542] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors"
              aria-label="Close essay reader"
            >
              <X size={18} />
            </button>
          </div>

          {/* Reading progress hairline */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#EFE6DC]">
            <div
              className="h-full bg-[#85513f] transition-[width] duration-100"
              style={{ width: `${readProgress}%` }}
            />
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto"
        >
          <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
            {/* Essay Header */}
            <header className="max-w-3xl mx-auto space-y-5 text-left">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-sans tracking-[0.16em] uppercase text-[#6E625D]">
                <span className="font-mono font-semibold text-[#85513f]">
                  LEVEL {paddedLevel}
                </span>
                <span className="text-[#D4C5B9]">/</span>
                <span>{post.trackLabel}</span>
                <span className="text-[#D4C5B9]">·</span>
                <span>{post.readTime}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#2B211E] font-normal leading-[1.16] tracking-tight text-balance">
                {post.title}
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#4E4542] leading-relaxed font-light">
                {post.excerpt}
              </p>

              <p className="text-xs font-sans text-[#8C7A73] tracking-wide pt-1">
                ZOE Skincare Science Series · Edition IV
              </p>
            </header>

            {/* Editorial Hero Photograph */}
            <figure className="mt-8 sm:mt-10 max-w-4xl mx-auto">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F0E8DE] border border-[#EADED5]">
                <EditorialImage
                  src={post.heroImage}
                  alt={post.title}
                  className={`w-full h-full object-cover ${post.imageFocus || 'object-center'}`}
                />
              </div>
              <figcaption className="mt-3 font-serif italic text-xs text-[#7D6E68] leading-relaxed">
                {post.imageCaption}
              </figcaption>
            </figure>

            {/* 12-Column Reading Layout: Sticky TOC + 68ch Editorial Column */}
            <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Sticky Table of Contents (Desktop) */}
              <aside className="hidden lg:block lg:col-span-3 sticky top-8 space-y-6">
                <div className="border-t border-[#EADED5] pt-4">
                  <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8C7A73] mb-3.5">
                    On This Page
                  </div>
                  <nav className="space-y-2" aria-label="Essay sections">
                    {post.sections.map((section, idx) => {
                      const isActive = activeSectionId === section.id;
                      return (
                        <button
                          key={section.id}
                          type="button"
                          onClick={() => scrollToSection(section.id)}
                          className={`w-full text-left text-xs font-sans leading-snug py-1 transition-colors flex items-start space-x-2 ${
                            isActive
                              ? 'text-[#85513f] font-semibold'
                              : 'text-[#6E625D] hover:text-[#2B211E]'
                          }`}
                        >
                          <span className="font-mono text-[10px] text-[#9A8A83] mt-0.5 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{section.heading}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="border-t border-[#EADED5] pt-4 space-y-2">
                  <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8C7A73]">
                    Series Progress
                  </div>
                  <div className="font-mono text-xs text-[#2B211E] tabular-nums">
                    Essay {paddedLevel} of 10
                  </div>
                  <div className="w-full h-1 bg-[#EFE6DC] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#85513f]"
                      style={{ width: `${(post.level / 10) * 100}%` }}
                    />
                  </div>
                </div>
              </aside>

              {/* Main Editorial Reading Column */}
              <article className="lg:col-span-9 max-w-[68ch] space-y-10">
                {/* Key Takeaway Summary */}
                <div className="bg-[#FAF4EC] border border-[#EAE0D5] rounded-2xl p-6 sm:p-7 space-y-2">
                  <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#85513f]">
                    Core Takeaway
                  </div>
                  <p className="font-serif text-lg sm:text-xl text-[#2B211E] leading-relaxed">
                    {post.keyTakeaway}
                  </p>
                </div>

                {/* Intro Paragraphs */}
                <div className="space-y-5">
                  {post.introParagraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className={`font-sans text-[15px] sm:text-base text-[#362C29] leading-[1.82] ${
                        i === 0
                          ? 'first-letter:font-serif first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#2B211E]'
                          : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Mobile Inline Jump Menu */}
                <div className="lg:hidden border-y border-[#EADED5] py-4 space-y-2.5">
                  <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8C7A73]">
                    In This Essay
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {post.sections.map((section, idx) => (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => scrollToSection(section.id)}
                        className="text-left text-xs font-sans text-[#4E4542] hover:text-[#85513f] flex items-baseline space-x-2 py-0.5"
                      >
                        <span className="font-mono text-[10px] text-[#85513f]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{section.heading}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Essay Sections */}
                {post.sections.map((section, idx) => (
                  <section
                    key={section.id}
                    data-section-id={section.id}
                    className="pt-8 border-t border-[#EFE6DC] space-y-5"
                  >
                    <div className="space-y-1.5">
                      <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#85513f] block">
                        Section {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-[28px] text-[#2B211E] font-normal leading-snug">
                        {section.heading}
                      </h2>
                    </div>

                    {section.paragraphs?.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-sans text-[15px] sm:text-base text-[#362C29] leading-[1.82]"
                      >
                        {para}
                      </p>
                    ))}

                    {/* Visual Retinoid Conversion Cascade (Level 7) */}
                    {section.cascade && section.cascade.length > 0 && (
                      <div className="my-6 bg-white border border-[#E8DFD5] rounded-2xl p-6 sm:p-7">
                        <div className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f] mb-4">
                          Enzymatic Conversion Pathway
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          {section.cascade.map((step, cIdx) => (
                            <React.Fragment key={step.molecule}>
                              <div
                                className={`flex-1 rounded-xl px-4 py-3.5 border ${
                                  cIdx === section.cascade!.length - 1
                                    ? 'bg-[#2B211E] text-[#FCF9F3] border-[#2B211E]'
                                    : 'bg-[#FAF6F0] text-[#2B211E] border-[#E8DFD5]'
                                }`}
                              >
                                <div className="font-mono text-[10px] uppercase tracking-wider opacity-70 mb-1">
                                  Step 0{cIdx + 1}
                                </div>
                                <div className="font-serif text-sm sm:text-base font-medium leading-snug">
                                  {step.molecule}
                                </div>
                                {step.conversion && (
                                  <div className="text-[11px] font-sans opacity-75 mt-1">
                                    {step.conversion}
                                  </div>
                                )}
                              </div>
                              {cIdx < section.cascade!.length - 1 && (
                                <ChevronRight
                                  size={16}
                                  className="text-[#85513f] shrink-0 self-center rotate-90 sm:rotate-0"
                                />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Scientific Reference Table */}
                    {section.table && (
                      <div className="my-6 overflow-x-auto bg-white border border-[#E8DFD5] rounded-2xl">
                        <table className="w-full text-left border-collapse min-w-[540px]">
                          <thead>
                            <tr className="border-b border-[#E8DFD5] bg-[#FAF6F0]">
                              {section.table.headers.map((header) => (
                                <th
                                  key={header}
                                  className="px-4 sm:px-5 py-3.5 text-[10px] font-sans font-semibold tracking-[0.16em] uppercase text-[#5C4D47]"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#F1E8DF]">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-[#FCF9F3] transition-colors">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 sm:px-5 py-3.5 text-xs sm:text-[13px] font-sans leading-relaxed align-top ${
                                      cIdx === 0
                                        ? 'font-semibold text-[#2B211E]'
                                        : 'text-[#4E4542]'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Bulleted Technical Notes */}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-3.5 pt-1">
                        {section.bullets.map((item, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start space-x-3 font-sans text-[15px] text-[#362C29] leading-[1.75]"
                          >
                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#85513f] shrink-0" />
                            <span>
                              {item.lead && (
                                <strong className="font-semibold text-[#2B211E] mr-1.5">
                                  {item.lead}
                                </strong>
                              )}
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Ordered Protocol Steps */}
                    {section.ordered && section.ordered.length > 0 && (
                      <ol className="space-y-4 pt-1">
                        {section.ordered.map((item, oIdx) => (
                          <li
                            key={oIdx}
                            className="flex items-start space-x-4 pb-4 border-b border-[#F2EAE1] last:border-b-0 last:pb-0"
                          >
                            <span className="font-mono text-xs font-semibold text-[#85513f] pt-1 shrink-0 tabular-nums">
                              {String(oIdx + 1).padStart(2, '0')}
                            </span>
                            <p className="font-sans text-[15px] text-[#362C29] leading-[1.75]">
                              {item.lead && (
                                <strong className="font-semibold text-[#2B211E] mr-1.5">
                                  {item.lead}
                                </strong>
                              )}
                              {item.text}
                            </p>
                          </li>
                        ))}
                      </ol>
                    )}

                    {/* Closing Paragraphs */}
                    {section.closingParagraphs?.map((para, cIdx) => (
                      <p
                        key={cIdx}
                        className="font-sans text-[15px] sm:text-base text-[#362C29] leading-[1.82]"
                      >
                        {para}
                      </p>
                    ))}
                  </section>
                ))}

                {/* Related Atelier Formulations */}
                {relatedProducts.length > 0 && (
                  <div className="pt-10 border-t border-[#EADED5] space-y-5">
                    <div className="space-y-1">
                      <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#85513f]">
                        Formulated Along These Principles
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#2B211E]">
                        Compatible Atelier Essentials
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedProducts.map((product) => (
                        <div
                          key={product.id}
                          className="bg-white border border-[#E8DFD5] rounded-xl p-4 flex items-center gap-4"
                        >
                          <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F4EFE6] shrink-0">
                            <EditorialImage
                              src={product.image}
                              alt={product.title}
                              fallbackLabel={product.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="font-serif text-sm text-[#2B211E] font-medium truncate">
                              {product.title}
                            </div>
                            <div className="text-xs font-sans text-[#6E625D]">
                              ${product.price} · {product.shades[0]?.name}
                            </div>
                            <div className="flex items-center space-x-3 pt-1">
                              <button
                                type="button"
                                onClick={() => onAddToCart(product, product.shades[0])}
                                className="inline-flex items-center space-x-1 text-[11px] font-sans font-semibold text-[#85513f] hover:text-[#2B211E] transition-colors"
                              >
                                <ShoppingBag size={12} />
                                <span>Add to Bag</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onQuickView(product)}
                                className="inline-flex items-center space-x-1 text-[11px] font-sans text-[#6E625D] hover:text-[#2B211E] transition-colors"
                              >
                                <Eye size={12} />
                                <span>Inspect</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Previous / Next Level Progression */}
                <nav
                  className="pt-10 border-t border-[#EADED5] grid grid-cols-1 sm:grid-cols-2 gap-4"
                  aria-label="Series navigation"
                >
                  {prevPost ? (
                    <button
                      type="button"
                      onClick={() => onSelectPost(prevPost)}
                      className="text-left p-5 rounded-xl bg-white border border-[#E8DFD5] hover:border-[#85513f] transition-colors group space-y-1.5"
                    >
                      <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#807571] group-hover:text-[#85513f]">
                        <ArrowLeft size={12} />
                        <span>Previous · Level {String(prevPost.level).padStart(2, '0')}</span>
                      </div>
                      <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                        {prevPost.title}
                      </div>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextPost && (
                    <button
                      type="button"
                      onClick={() => onSelectPost(nextPost)}
                      className="text-left sm:text-right p-5 rounded-xl bg-white border border-[#E8DFD5] hover:border-[#85513f] transition-colors group space-y-1.5"
                    >
                      <div className="flex items-center sm:justify-end space-x-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#85513f]">
                        <span>Next · Level {String(nextPost.level).padStart(2, '0')}</span>
                        <ArrowRight size={12} />
                      </div>
                      <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                        {nextPost.title}
                      </div>
                    </button>
                  )}
                </nav>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ArticleReaderModalProps {
  article: JournalArticle;
  prevArticle: JournalArticle | null;
  nextArticle: JournalArticle | null;
  articleIndex: number;
  totalArticles: number;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelectArticle: (article: JournalArticle) => void;
  onClose: () => void;
  onAddToCart: (product: Product, shade: Shade) => void;
  onQuickView: (product: Product) => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  prevArticle,
  nextArticle,
  articleIndex,
  totalArticles,
  isSaved,
  onToggleSave,
  onSelectArticle,
  onClose,
  onAddToCart,
  onQuickView,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [capsuleAdded, setCapsuleAdded] = useState(false);

  const relatedProducts = PRODUCTS.filter((p) => article.relatedProductIds.includes(p.id));
  const capsuleProducts = article.routineCapsule
    ? PRODUCTS.filter((p) => article.routineCapsule!.productIds.includes(p.id))
    : [];

  const [selectedShades, setSelectedShades] = useState<Record<string, Shade>>(() => {
    const initial: Record<string, Shade> = {};
    capsuleProducts.forEach((p) => {
      if (p.shades[0]) initial[p.id] = p.shades[0];
    });
    return initial;
  });

  // Reset scroll, reading progress, and default shades when switching articles
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    setReadProgress(0);
    setCapsuleAdded(false);
    const nextShades: Record<string, Shade> = {};
    const caps = article.routineCapsule
      ? PRODUCTS.filter((p) => article.routineCapsule!.productIds.includes(p.id))
      : [];
    caps.forEach((p) => {
      if (p.shades[0]) nextShades[p.id] = p.shades[0];
    });
    setSelectedShades(nextShades);
  }, [article.id, article.routineCapsule]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    setReadProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (el.scrollTop / maxScroll) * 100)) : 0);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#/journal?tab=articles&article=${article.slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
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

  const displayNumber =
    article.monographNumber ||
    (articleIndex >= 0 ? String(articleIndex + 1).padStart(2, '0') : '01');

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1614]/70 backdrop-blur-xs flex items-center justify-center sm:p-4 lg:p-6 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div className="bg-[#FCF9F3] w-full max-w-6xl h-full sm:h-[94vh] sm:rounded-2xl shadow-2xl border border-[#E6DACF] flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="relative bg-[#FCF9F3]/95 backdrop-blur-sm border-b border-[#EADED5] px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center space-x-2.5 text-xs font-sans text-[#6E625D] min-w-0">
            <span className="font-mono text-[11px] font-semibold text-[#85513f] shrink-0 tabular-nums">
              Monograph {displayNumber} / {String(totalArticles).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-[#D4C5B9] hidden sm:inline">
              ·
            </span>
            <span className="truncate hidden sm:inline">{article.categoryLabel}</span>
            <span aria-hidden="true" className="text-[#D4C5B9] hidden md:inline">
              ·
            </span>
            <span className="shrink-0 hidden md:inline tabular-nums">{article.readTime}</span>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-medium text-[#4E4542] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors"
              aria-label="Copy link to guide"
            >
              {copiedLink ? <Check size={14} className="text-[#2F6B43]" /> : <Link2 size={14} />}
              <span className="hidden sm:inline">{copiedLink ? 'Copied' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-colors ${
                isSaved
                  ? 'bg-[#2B211E] text-[#FCF9F3]'
                  : 'text-[#4E4542] hover:text-[#2B211E] hover:bg-[#F3ECE2]'
              }`}
              aria-label={isSaved ? 'Remove guide from saved' : 'Save guide'}
            >
              <Bookmark size={14} className={isSaved ? 'fill-current' : ''} />
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#4E4542] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors"
              aria-label="Close article reader"
            >
              <X size={18} />
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#EFE6DC]">
            <div
              className="h-full bg-[#85513f] transition-[width] duration-100"
              style={{ width: `${readProgress}%` }}
            />
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-10">
            {/* Header */}
            <header className="max-w-3xl mx-auto space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 text-xs font-sans text-[#6E625D]">
                <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                  Monograph {displayNumber}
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

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#2B211E] font-normal leading-[1.15] tracking-tight text-balance">
                {article.title}
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#5C504A] leading-relaxed font-light">
                {article.subtitle}
              </p>

              <p className="text-xs font-sans text-[#8C7A73] pt-1">
                ZOE Atelier Monograph · Edition IV
              </p>
            </header>

            {/* Full-Width Illustrated Plate + Archival Caption */}
            <figure className="max-w-4xl mx-auto">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#F0E8DE] border border-[#E6DACF]">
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

            {/* Asymmetric 2-Column Reading Canvas (Main Narrative + Margin Notes) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-2">
              {/* Primary 68ch Reading Column */}
              <article className="lg:col-span-8 max-w-[68ch] space-y-9">
                {/* Main Essay Body with Editorial Drop Cap */}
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

                {/* Editorial Pull Quote */}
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
                  <div className="bg-[#FAF4EC] border border-[#E6DACF] rounded-2xl p-6 sm:p-7 space-y-5">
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
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F4EFE6] shrink-0">
                              <EditorialImage
                                src={prod.image}
                                alt={prod.title}
                                fallbackLabel={prod.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <div className="font-serif text-sm text-[#2B211E] font-medium">
                                {prod.title}
                              </div>
                              <div className="text-xs font-sans text-[#6E625D] tabular-nums">
                                ${prod.price}
                              </div>
                            </div>
                          </div>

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
                  </div>
                )}

                {/* Related Formulations (when no bundle capsule) */}
                {!article.routineCapsule && relatedProducts.length > 0 && (
                  <div className="pt-6 border-t border-[#E8DDD2] space-y-4">
                    <h3 className="font-serif text-xl text-[#2B211E] font-normal">
                      Referenced Formulations
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedProducts.map((product) => (
                        <div
                          key={product.id}
                          className="bg-white border border-[#E8DDD2] rounded-xl p-4 flex items-center gap-4"
                        >
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#F4EFE6] shrink-0">
                            <EditorialImage
                              src={product.image}
                              alt={product.title}
                              fallbackLabel={product.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="font-serif text-sm text-[#2B211E] truncate">
                              {product.title}
                            </div>
                            <div className="flex items-center space-x-3 text-xs font-sans">
                              <button
                                type="button"
                                onClick={() => onAddToCart(product, product.shades[0])}
                                className="font-semibold text-[#85513f] hover:text-[#2B211E] tabular-nums"
                              >
                                Add · ${product.price}
                              </button>
                              <button
                                type="button"
                                onClick={() => onQuickView(product)}
                                className="text-[#6E625D] hover:text-[#2B211E]"
                              >
                                Inspect
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Previous / Next Monograph Navigation */}
                <nav
                  className="pt-10 border-t border-[#E8DDD2] grid grid-cols-1 sm:grid-cols-2 gap-4"
                  aria-label="Monograph navigation"
                >
                  {prevArticle ? (
                    <button
                      type="button"
                      onClick={() => onSelectArticle(prevArticle)}
                      className="text-left p-5 rounded-xl bg-white border border-[#E8DDD2] hover:border-[#85513f] transition-colors group space-y-1.5"
                    >
                      <div className="flex items-center space-x-1.5 text-[11px] font-mono text-[#7D6E68] group-hover:text-[#85513f]">
                        <ArrowLeft size={12} />
                        <span>Previous · Monograph {prevArticle.monographNumber}</span>
                      </div>
                      <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                        {prevArticle.title}
                      </div>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextArticle && (
                    <button
                      type="button"
                      onClick={() => onSelectArticle(nextArticle)}
                      className="text-left sm:text-right p-5 rounded-xl bg-white border border-[#E8DDD2] hover:border-[#85513f] transition-colors group space-y-1.5"
                    >
                      <div className="flex items-center sm:justify-end space-x-1.5 text-[11px] font-mono text-[#85513f]">
                        <span>Next · Monograph {nextArticle.monographNumber}</span>
                        <ArrowRight size={12} />
                      </div>
                      <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                        {nextArticle.title}
                      </div>
                    </button>
                  )}
                </nav>
              </article>

              {/* Right Sticky Margin Notes Column (Archival Editorial Rail) */}
              <aside className="lg:col-span-4 lg:sticky lg:top-8 space-y-6">
                {/* Atelier Principle */}
                <div className="bg-[#FAF4EC] border border-[#E6DACF] rounded-2xl p-6 space-y-2">
                  <div className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#85513f]">
                    Atelier Principle
                  </div>
                  <p className="font-serif text-lg text-[#2B211E] leading-relaxed">
                    {article.atelierRule}
                  </p>
                </div>

                {/* Formulation Chemistry Margin Note */}
                {article.scientificNote && (
                  <div className="bg-white border border-[#E8DDD2] rounded-2xl p-6 space-y-2.5">
                    <div className="flex items-center space-x-2 text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#55715E]">
                      <FlaskConical size={13} />
                      <span>Formulation Chemistry</span>
                    </div>
                    <p className="font-sans text-[13px] text-[#4E4542] leading-relaxed">
                      {article.scientificNote}
                    </p>
                  </div>
                )}

                {/* Skin & Climate Fit Metadata */}
                {(concernLabels.length > 0 || climateLabels.length > 0) && (
                  <dl className="border-t border-[#E8DDD2] pt-5 space-y-4 text-xs font-sans">
                    {concernLabels.length > 0 && (
                      <div className="space-y-1">
                        <dt className="text-[#8C7A73] uppercase tracking-[0.14em] text-[10px] font-semibold">
                          Best Suited For
                        </dt>
                        <dd className="text-[#362C29] leading-relaxed">
                          {concernLabels.join(' · ')}
                        </dd>
                      </div>
                    )}
                    {climateLabels.length > 0 && (
                      <div className="space-y-1">
                        <dt className="text-[#8C7A73] uppercase tracking-[0.14em] text-[10px] font-semibold">
                          Climate Fit
                        </dt>
                        <dd className="text-[#362C29] leading-relaxed">
                          {climateLabels.join(' · ')}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
