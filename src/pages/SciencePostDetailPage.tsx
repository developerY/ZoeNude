import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  Link2,
  ShoppingBag,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import {
  INGREDIENT_CODEX,
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
} from '../data/journalData';
import { PRODUCTS } from '../data/cosmeticsData';
import { Product, Shade } from '../types';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { getEditorialSubNav } from '../utils/navigation';
import { useSavedEditorial } from '../hooks/useSavedEditorial';
import { NotFoundPage } from './NotFoundPage';

interface SciencePostDetailPageProps {
  onAddToCart: (product: Product, shade: Shade) => void;
}

export const SciencePostDetailPage: React.FC<SciencePostDetailPageProps> = ({
  onAddToCart,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const { savedIds, toggleSave } = useSavedEditorial();

  const postIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : null;

  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    post?.sections[0]?.id || ''
  );
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActiveSectionId(post?.sections[0]?.id || '');
  }, [post?.id]);

  useEffect(() => {
    if (!post) return;
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      );

      let current = post.sections[0]?.id || '';
      for (const sec of post.sections) {
        const el = document.getElementById(`section-${sec.id}`);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = sec.id;
        }
      }
      setActiveSectionId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post]);

  if (!post) {
    return (
      <NotFoundPage
        title="Science essay not found"
        description="That skincare science curriculum level does not exist."
      />
    );
  }

  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost =
    postIndex >= 0 && postIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[postIndex + 1]
      : null;
  const isSaved = savedIds.includes(post.id);
  const paddedLevel = String(post.level).padStart(2, '0');
  const relatedProducts = PRODUCTS.filter((p) =>
    post.relatedProductIds.includes(p.id)
  );

  const editorialSubNav = getEditorialSubNav({
    articles: JOURNAL_ARTICLES.length,
    tips: QUICK_BEAUTY_TIPS.length,
    codex: INGREDIENT_CODEX.length,
    science: BLOG_POSTS.length,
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
          { label: 'Science Blog', to: '/editorial/science' },
          { label: `Level ${paddedLevel}` },
        ]}
        items={editorialSubNav}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-10">
        {/* Essay Header */}
        <header className="max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-2 text-xs font-sans text-[#6E625D]">
              <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                Level {paddedLevel} / 10
              </span>
              <span aria-hidden="true" className="text-[#D4C5B9]">
                ·
              </span>
              <span>{post.trackLabel}</span>
              <span aria-hidden="true" className="text-[#D4C5B9]">
                ·
              </span>
              <span className="tabular-nums">{post.readTime}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6DACF] bg-white hover:border-[#85513f] text-xs font-sans font-medium text-[#4E4542] hover:text-[#2B211E] transition-colors"
              >
                {copiedLink ? <Check size={13} className="text-[#2F6B43]" /> : <Link2 size={13} />}
                <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSave(post.id)}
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

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#2B211E] font-normal leading-[1.14] tracking-tight text-balance">
            {post.title}
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#4E4542] leading-relaxed font-light">
            {post.excerpt}
          </p>

          <p className="text-xs font-sans text-[#8C7A73]">
            ZOE Skincare Science Series · Edition IV
          </p>
        </header>

        {/* Hero Photograph */}
        <figure className="max-w-4xl mx-auto">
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

        {/* 12-Column Reading Layout: Sticky Scroll-Spy TOC + 68ch Essay */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-2">
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-6">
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
                      <span className="font-mono text-[10px] text-[#9A8A83] mt-0.5 shrink-0 tabular-nums">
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
                Curriculum Progress
              </div>
              <div className="font-mono text-xs text-[#2B211E] tabular-nums">
                Level {paddedLevel} of 10
              </div>
              <div className="w-full h-1 bg-[#EFE6DC] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#85513f]"
                  style={{ width: `${(post.level / 10) * 100}%` }}
                />
              </div>
            </div>

            <div className="border-t border-[#EADED5] pt-4">
              <Link
                to="/editorial/science"
                className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
              >
                <ArrowLeft size={13} />
                <span>All 10 Levels</span>
              </Link>
            </div>
          </aside>

          {/* Main 68ch Editorial Column */}
          <article className="lg:col-span-9 max-w-[68ch] space-y-10">
            <div className="bg-[#FAF4EC] border border-[#EAE0D5] rounded-2xl p-6 sm:p-7 space-y-2">
              <div className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#85513f]">
                Core Takeaway
              </div>
              <p className="font-serif text-lg sm:text-xl text-[#2B211E] leading-relaxed">
                {post.keyTakeaway}
              </p>
            </div>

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

            {/* Mobile Jump Menu */}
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
                    <span className="font-mono text-[10px] text-[#85513f] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{section.heading}</span>
                  </button>
                ))}
              </div>
            </div>

            {post.sections.map((section, idx) => (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className="pt-8 border-t border-[#EFE6DC] space-y-5 scroll-mt-28"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#85513f] block tabular-nums">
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

            {/* Compatible Atelier Formulations */}
            {relatedProducts.length > 0 && (
              <section className="pt-10 border-t border-[#EADED5] space-y-5">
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
                            className="inline-flex items-center space-x-1 text-[11px] font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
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

            {/* Previous / Next Level Navigation */}
            <nav
              className="pt-10 border-t border-[#EADED5] grid grid-cols-1 sm:grid-cols-2 gap-4"
              aria-label="Curriculum progression"
            >
              {prevPost ? (
                <Link
                  to={`/editorial/science/${prevPost.slug}`}
                  className="text-left p-5 rounded-xl bg-white border border-[#E8DFD5] hover:border-[#85513f] transition-colors group space-y-1.5"
                >
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#807571] group-hover:text-[#85513f]">
                    <ArrowLeft size={12} />
                    <span>Previous · Level {String(prevPost.level).padStart(2, '0')}</span>
                  </div>
                  <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                    {prevPost.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextPost && (
                <Link
                  to={`/editorial/science/${nextPost.slug}`}
                  className="text-left sm:text-right p-5 rounded-xl bg-white border border-[#E8DFD5] hover:border-[#85513f] transition-colors group space-y-1.5"
                >
                  <div className="flex items-center sm:justify-end space-x-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#85513f]">
                    <span>Next · Level {String(nextPost.level).padStart(2, '0')}</span>
                    <ArrowRight size={12} />
                  </div>
                  <div className="font-serif text-base text-[#2B211E] leading-snug line-clamp-2">
                    {nextPost.title}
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
