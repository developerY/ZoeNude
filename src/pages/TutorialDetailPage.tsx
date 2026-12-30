import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Link2,
  ShoppingBag,
} from 'lucide-react';
import {
  SKINCARE_TUTORIAL_PAGES,
  TUTORIAL_SERIES_META,
} from '../data/skincareTutorialData';
import { TUTORIAL_IMAGES } from '../data/tutorialImages';
import {
  INGREDIENT_CODEX,
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { PRODUCTS } from '../data/cosmeticsData';
import { Product, Shade } from '../types';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { getEditorialSubNav } from '../utils/navigation';
import { getTutorialNeighbors } from '../utils/tutorials';
import { NotFoundPage } from './NotFoundPage';

interface TutorialDetailPageProps {
  onAddToCart: (product: Product, shade: Shade) => void;
}

export const TutorialDetailPage: React.FC<TutorialDetailPageProps> = ({
  onAddToCart,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const { current: chapter, prev, next } = getTutorialNeighbors(
    SKINCARE_TUTORIAL_PAGES,
    slug
  );

  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    chapter?.sections[0]?.id || ''
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const activeChapterRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    setActiveSectionId(chapter?.sections[0]?.id || '');
    if (activeChapterRef.current) {
      activeChapterRef.current.scrollIntoView({
        behavior: 'auto',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [chapter?.id]);

  useEffect(() => {
    if (!chapter) return;
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      );

      let active = chapter.sections[0]?.id || '';
      for (const sec of chapter.sections) {
        const el = document.getElementById(`section-${sec.id}`);
        if (el && el.getBoundingClientRect().top <= 170) {
          active = sec.id;
        }
      }
      setActiveSectionId(active);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapter]);

  if (!chapter) {
    return (
      <NotFoundPage
        title="Tutorial page not found"
        description="That page of The Complete Science of Youthful Skin tutorial does not exist."
      />
    );
  }

  const paddedPage = String(chapter.pageNumber).padStart(2, '0');
  const totalPages = SKINCARE_TUTORIAL_PAGES.length;
  const totalPadded = String(totalPages).padStart(2, '0');
  const relatedProducts = PRODUCTS.filter((p) =>
    chapter.relatedProductIds.includes(p.id)
  );

  const editorialSubNav = getEditorialSubNav({
    articles: JOURNAL_ARTICLES.length,
    tips: QUICK_BEAUTY_TIPS.length,
    codex: INGREDIENT_CODEX.length,
    science: BLOG_POSTS.length,
    tutorials: SKINCARE_TUTORIAL_PAGES.length,
  });

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(`section-${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyShareLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="bg-[#FCF9F3] min-h-screen text-[#2B211E] pb-24">
      {/* Live Reading Progress Hairline */}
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
          { label: 'Tutorials', to: '/editorial/tutorials' },
          { label: `Page ${paddedPage}` },
        ]}
        items={editorialSubNav}
      />

      {/* Multi-Page Tutorial Chapter Switcher */}
      <div className="border-b border-[#EADED5] bg-[#FAF4EC]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav
            aria-label={`Tutorial pages 1 to ${totalPages}`}
            className="flex items-center lg:justify-between gap-1 overflow-x-auto scrollbar-none"
          >
            {SKINCARE_TUTORIAL_PAGES.map((item) => {
              const isCurrent = item.slug === chapter.slug;
              return (
                <Link
                  key={item.id}
                  ref={isCurrent ? activeChapterRef : undefined}
                  to={`/editorial/tutorials/${item.slug}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'bg-[#2B211E] text-[#FCF9F3] font-medium'
                      : 'text-[#5C4D47] hover:bg-[#EFE6DA] hover:text-[#2B211E]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isCurrent ? 'text-[#DFB6A5]' : 'text-[#85513f]'
                    }`}
                  >
                    {String(item.pageNumber).padStart(2, '0')}
                  </span>
                  <span>{item.shortTitle}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-10">
        {/* Chapter Header */}
        <header className="max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-2 text-xs font-sans text-[#6E625D]">
              <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                Page {paddedPage} of {totalPadded}
              </span>
              <span aria-hidden="true" className="text-[#D4C5B9]">
                ·
              </span>
              <span>{chapter.pillarLabel}</span>
              <span aria-hidden="true" className="text-[#D4C5B9]">
                ·
              </span>
              <span className="tabular-nums">{chapter.readTime}</span>
            </div>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6DACF] bg-white hover:border-[#85513f] text-xs font-sans font-medium text-[#4E4542] hover:text-[#2B211E] transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <Check size={13} className="text-[#2F6B43]" />
              ) : (
                <Link2 size={13} />
              )}
              <span>{copiedLink ? 'Link Copied' : 'Share Page'}</span>
            </button>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#2B211E] font-normal leading-[1.12] tracking-tight text-balance">
            {chapter.title}
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#4E4542] leading-relaxed font-light">
            {chapter.subtitle}
          </p>

          <p className="text-xs font-sans text-[#8C7A73]">
            {TUTORIAL_SERIES_META.seriesTitle} · ZOE Skincare Tutorial
          </p>
        </header>

        {/* Hero Photograph */}
        <figure className="max-w-4xl mx-auto">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F0E8DE] border border-[#EADED5]">
            <EditorialImage
              src={TUTORIAL_IMAGES[chapter.imageKey]}
              alt={chapter.imageAlt}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 font-serif italic text-xs text-[#7D6E68] leading-relaxed">
            {chapter.imageCaption}
          </figcaption>
        </figure>

        {/* 12-Column Asymmetric Reading Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-2">
          {/* Left Sticky Rail: On This Page + 6-Page Progress */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-6">
            <div className="border-t border-[#EADED5] pt-4">
              <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8C7A73] mb-3.5">
                On This Page
              </div>
              <nav className="space-y-2" aria-label="Page sections">
                {chapter.sections.map((section, idx) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left text-xs font-sans leading-snug py-1 transition-colors flex items-start space-x-2 cursor-pointer ${
                        isActive
                          ? 'text-[#85513f] font-semibold'
                          : 'text-[#6E625D] hover:text-[#2B211E]'
                      }`}
                    >
                      <span className="font-mono text-[10px] text-[#9A8A83] mt-0.5 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{section.heading}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-[#EADED5] pt-4 space-y-2.5">
              <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8C7A73]">
                Tutorial Progress
              </div>
              <div className="font-mono text-xs text-[#2B211E] tabular-nums">
                Page {paddedPage} of {totalPadded}
              </div>
              <div className="w-full h-1 bg-[#EFE6DC] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#85513f]"
                  style={{
                    width: `${(chapter.pageNumber / SKINCARE_TUTORIAL_PAGES.length) * 100}%`,
                  }}
                />
              </div>
              <ol className="pt-2 space-y-1.5">
                {SKINCARE_TUTORIAL_PAGES.map((item) => {
                  const isCurrent = item.slug === chapter.slug;
                  return (
                    <li key={item.id}>
                      <Link
                        to={`/editorial/tutorials/${item.slug}`}
                        className={`flex items-baseline gap-2 text-xs font-sans transition-colors ${
                          isCurrent
                            ? 'text-[#85513f] font-semibold'
                            : 'text-[#6E625D] hover:text-[#2B211E]'
                        }`}
                      >
                        <span className="font-mono text-[10px] tabular-nums shrink-0">
                          {String(item.pageNumber).padStart(2, '0')}
                        </span>
                        <span className="truncate">{item.shortTitle}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="border-t border-[#EADED5] pt-4">
              <Link
                to="/editorial/tutorials"
                className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
              >
                <ArrowLeft size={13} />
                <span>All {totalPages} Tutorial Pages</span>
              </Link>
            </div>
          </aside>

          {/* Main 68ch Editorial Column */}
          <article className="lg:col-span-9 max-w-[68ch] space-y-10">
            {/* Core Takeaway */}
            <div className="bg-[#FAF4EC] border border-[#EAE0D5] rounded-2xl p-6 sm:p-7 space-y-2">
              <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#85513f]">
                Key Clinical Takeaway
              </div>
              <p className="font-serif text-lg sm:text-xl text-[#2B211E] leading-relaxed">
                {chapter.keyTakeaway}
              </p>
            </div>

            {/* Opening Paragraphs */}
            <div className="space-y-5">
              {chapter.introParagraphs.map((paragraph, i) => (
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

            {/* Mobile Jump Menu */}
            <div className="lg:hidden border-y border-[#EADED5] py-4 space-y-2.5">
              <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8C7A73]">
                In This Chapter
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {chapter.sections.map((section, idx) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className="text-left text-xs font-sans text-[#4E4542] hover:text-[#85513f] flex items-baseline space-x-2 py-0.5 cursor-pointer"
                  >
                    <span className="font-mono text-[10px] text-[#85513f] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{section.heading}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Structured Sections */}
            {chapter.sections.map((section, idx) => (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className="pt-8 border-t border-[#EFE6DC] space-y-5 scroll-mt-28"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#85513f] block tabular-nums">
                    Section {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[28px] text-[#2B211E] font-normal leading-snug text-balance">
                    {section.heading}
                  </h2>
                </div>

                {section.figure && (
                  <figure className="my-6">
                    <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F0E8DE] border border-[#EADED5]">
                      <EditorialImage
                        src={TUTORIAL_IMAGES[section.figure.imageKey]}
                        alt={section.figure.alt}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <figcaption className="mt-2.5 font-serif italic text-xs text-[#7D6E68] leading-relaxed">
                      {section.figure.caption}
                    </figcaption>
                  </figure>
                )}

                {section.paragraphs?.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-sans text-[15px] sm:text-base text-[#362C29] leading-[1.82]"
                  >
                    {para}
                  </p>
                ))}

                {section.subsections && section.subsections.length > 0 && (
                  <div className="space-y-7 pt-2">
                    {section.subsections.map((sub, subIdx) => (
                      <div key={subIdx} className="space-y-4">
                        <h3 className="font-serif text-xl sm:text-[22px] text-[#2B211E] font-normal leading-snug">
                          {sub.heading}
                        </h3>
                        {sub.paragraphs?.map((subPara, spIdx) => (
                          <p
                            key={spIdx}
                            className="font-sans text-[15px] sm:text-base text-[#362C29] leading-[1.82]"
                          >
                            {subPara}
                          </p>
                        ))}
                        {sub.bullets && sub.bullets.length > 0 && (
                          <ul className="space-y-3.5 pt-1">
                            {sub.bullets.map((item, sbIdx) => (
                              <li
                                key={sbIdx}
                                className="flex items-start space-x-3 font-sans text-[15px] text-[#362C29] leading-[1.78]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#85513f] shrink-0"
                                />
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
                        {sub.secondaryParagraphs?.map((secPara, sspIdx) => (
                          <p
                            key={sspIdx}
                            className="font-sans text-[15px] sm:text-base text-[#362C29] leading-[1.82] pt-2"
                          >
                            {secPara}
                          </p>
                        ))}
                        {sub.secondaryBullets && sub.secondaryBullets.length > 0 && (
                          <ul className="space-y-3.5 pt-1">
                            {sub.secondaryBullets.map((item, ssbIdx) => (
                              <li
                                key={ssbIdx}
                                className="flex items-start space-x-3 font-sans text-[15px] text-[#362C29] leading-[1.78]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#85513f] shrink-0"
                                />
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
                      </div>
                    ))}
                  </div>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-4 pt-1">
                    {section.bullets.map((item, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start space-x-3 font-sans text-[15px] text-[#362C29] leading-[1.78]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#85513f] shrink-0"
                        />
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
                        <p className="font-sans text-[15px] text-[#362C29] leading-[1.78]">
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

                {section.table && (
                  <div className="my-6 space-y-2">
                    <div className="overflow-x-auto bg-white border border-[#E8DFD5] rounded-2xl">
                      <table className="w-full text-left border-collapse min-w-[640px] tabular-nums">
                        <thead>
                          <tr className="border-b border-[#E8DFD5] bg-[#FAF6F0]">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 sm:px-5 py-3.5 text-[10px] font-sans font-semibold tracking-[0.14em] uppercase text-[#5C4D47]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1E8DF]">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-[#FCF9F3] transition-colors"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 sm:px-5 py-3.5 text-xs sm:text-[13px] font-sans leading-relaxed align-top ${
                                    cIdx === 0
                                      ? 'font-semibold text-[#2B211E] min-w-[140px]'
                                      : cIdx === 1
                                        ? 'font-medium text-[#5C4D47] min-w-[115px]'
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
                    {section.table.caption && (
                      <p className="font-serif italic text-xs text-[#7D6E68]">
                        {section.table.caption}
                      </p>
                    )}
                  </div>
                )}

                {section.closingParagraphs?.map((para, cIdx) => (
                  <p
                    key={cIdx}
                    className="font-sans text-[15px] sm:text-base text-[#2B211E] leading-[1.82] font-medium pt-2"
                  >
                    {para}
                  </p>
                ))}
              </section>
            ))}

            {chapter.disclaimer && (
              <div className="pt-6 border-t border-[#EAE0D5]">
                <p className="font-serif italic text-xs sm:text-[13px] text-[#6E625D] leading-relaxed bg-[#FAF4EC]/70 border border-[#EAE0D5] rounded-xl px-5 py-4">
                  {chapter.disclaimer}
                </p>
              </div>
            )}

            {/* Compatible Atelier Formulations */}
            {relatedProducts.length > 0 && (
              <section className="pt-10 border-t border-[#EADED5] space-y-5">
                <div className="space-y-1">
                  <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#85513f]">
                    Barrier-First Compatibility
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#2B211E]">
                    ZOE Bio-Lipid Formulations Mentioned in Practice
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white border border-[#E8DFD5] rounded-xl p-4 flex items-center gap-4"
                    >
                      <Link
                        to={`/product/${product.id}`}
                        className="w-16 h-16 rounded-lg overflow-hidden bg-[#F4EFE6] shrink-0"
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
                          ${product.price} · {product.shades[0]?.name}
                        </div>
                        <div className="flex items-center space-x-3 pt-1">
                          <button
                            type="button"
                            onClick={() => onAddToCart(product, product.shades[0])}
                            className="inline-flex items-center space-x-1 text-[11px] font-sans font-semibold text-[#85513f] hover:text-[#2B211E] cursor-pointer"
                          >
                            <ShoppingBag size={12} />
                            <span>Add to Bag</span>
                          </button>
                          <Link
                            to={`/product/${product.id}`}
                            className="text-[11px] font-sans text-[#6E625D] hover:text-[#2B211E]"
                          >
                            Details →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Previous / Next Page Navigation */}
            <nav
              className="pt-10 border-t border-[#EADED5] grid grid-cols-1 sm:grid-cols-2 gap-4"
              aria-label="Tutorial page navigation"
            >
              {prev ? (
                <Link
                  to={`/editorial/tutorials/${prev.slug}`}
                  className="text-left p-5 rounded-xl bg-white border border-[#E8DFD5] hover:border-[#85513f] transition-colors group space-y-1.5"
                >
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#807571] group-hover:text-[#85513f] tabular-nums">
                    <ArrowLeft size={12} />
                    <span>
                      Previous · Page {String(prev.pageNumber).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                    {prev.title}
                  </div>
                </Link>
              ) : (
                <Link
                  to="/editorial/tutorials"
                  className="text-left p-5 rounded-xl bg-white border border-[#E8DFD5] hover:border-[#85513f] transition-colors group space-y-1.5"
                >
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#807571] group-hover:text-[#85513f]">
                    <ArrowLeft size={12} />
                    <span>Tutorial Index</span>
                  </div>
                  <div className="font-serif text-base text-[#2B211E] leading-snug">
                    View All {totalPages} Tutorial Pages
                  </div>
                </Link>
              )}

              {next ? (
                <Link
                  to={`/editorial/tutorials/${next.slug}`}
                  className="text-left sm:text-right p-5 rounded-xl bg-white border border-[#E8DFD5] hover:border-[#85513f] transition-colors group space-y-1.5"
                >
                  <div className="flex items-center sm:justify-end space-x-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#85513f] tabular-nums">
                    <span>
                      Next · Page {String(next.pageNumber).padStart(2, '0')}
                    </span>
                    <ArrowRight size={12} />
                  </div>
                  <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                    {next.title}
                  </div>
                </Link>
              ) : (
                <Link
                  to="/editorial/tutorials"
                  className="text-left sm:text-right p-5 rounded-xl bg-[#2B211E] border border-[#2B211E] hover:bg-[#433430] transition-colors group space-y-1.5"
                >
                  <div className="flex items-center sm:justify-end space-x-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#DFB6A5] tabular-nums">
                    <span>
                      Completed · {totalPages} of {totalPages} Pages
                    </span>
                    <ArrowRight size={12} />
                  </div>
                  <div className="font-serif text-base text-[#FCF9F3] leading-snug">
                    Return to Skincare Tutorials Overview
                  </div>
                </Link>
              )}
            </nav>
          </article>
        </div>
      </div>
    </div>
  );
};
