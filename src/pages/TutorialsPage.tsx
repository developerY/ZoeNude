import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import {
  SKINCARE_TUTORIAL_PAGES,
  TUTORIAL_PILLARS,
  TUTORIAL_SERIES_META,
  type TutorialPillar,
} from '../data/skincareTutorialData';
import { TUTORIAL_IMAGES } from '../data/tutorialImages';
import {
  INGREDIENT_CODEX,
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { filterTutorialChapters } from '../utils/tutorials';
import { getEditorialSubNav } from '../utils/navigation';

export const TutorialsPage: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<TutorialPillar>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPages = useMemo(
    () =>
      filterTutorialChapters(SKINCARE_TUTORIAL_PAGES, {
        pillar: selectedPillar,
        searchQuery,
      }),
    [selectedPillar, searchQuery]
  );

  const editorialSubNav = getEditorialSubNav({
    articles: JOURNAL_ARTICLES.length,
    tips: QUICK_BEAUTY_TIPS.length,
    codex: INGREDIENT_CODEX.length,
    science: BLOG_POSTS.length,
    tutorials: SKINCARE_TUTORIAL_PAGES.length,
  });

  const firstPage = SKINCARE_TUTORIAL_PAGES[0];
  const totalPages = SKINCARE_TUTORIAL_PAGES.length;
  const totalPadded = String(totalPages).padStart(2, '0');

  return (
    <div className="bg-[#FCF8FA] min-h-screen text-[#261E24] pb-24">
      <SectionSubNav
        ariaLabel="Editorial sections"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Editorial', to: '/editorial' },
          { label: 'Skincare Tutorials' },
        ]}
        items={editorialSubNav}
      />

      {/* Masthead */}
      <section className="border-b border-[#E7DCE2] bg-gradient-to-br from-[#FBF4F6] via-[#F9F5FA] to-[#FCF8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:pt-11 sm:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 text-xs font-sans text-[#6B5B64]">
                <span className="font-semibold tracking-[0.18em] uppercase text-[#8C4B5E] text-[11px] tabular-nums">
                  Complete Skincare Tutorial · {totalPages} Pages
                </span>
                <span aria-hidden="true" className="text-[#D4C5B9]">
                  ·
                </span>
                <span>Peer-Reviewed Dermatology &amp; K-Beauty Science</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] text-[#2B211E] font-normal leading-[1.08] tracking-tight text-balance">
                {TUTORIAL_SERIES_META.seriesTitle}
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-[#4E4542] leading-relaxed font-light max-w-2xl">
                {TUTORIAL_SERIES_META.summary}
              </p>
            </div>

            <div className="lg:col-span-4 flex items-center gap-2.5">
              <div className="relative flex-1">
                <label htmlFor="tutorial-search-input" className="sr-only">
                  Search skincare tutorial pages
                </label>
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A73]"
                />
                <input
                  id="tutorial-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search hydration, SPF, Fitzpatrick, budget, safety..."
                  className="w-full bg-white border border-[#E2D6CA] rounded-xl pl-9 pr-8 py-2.5 text-xs font-sans text-[#2B211E] placeholder-[#9A8A83] focus:outline-none focus:border-[#85513f]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear tutorial search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C7A73] hover:text-[#2B211E]"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-14">
        {/* Featured Tutorial Monograph Spread */}
        {selectedPillar === 'ALL' && !searchQuery.trim() && firstPage && (
          <section
            aria-label="Start the Complete Skincare Tutorial"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-14 border-b border-[#E8DDD2]"
          >
            <figure className="lg:col-span-7 flex flex-col">
              <Link
                to={`/editorial/tutorials/${firstPage.slug}`}
                className="block w-full group rounded-2xl overflow-hidden bg-[#EFE6DC] border border-[#E6DACF]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <EditorialImage
                    src={TUTORIAL_IMAGES[firstPage.imageKey]}
                    alt={firstPage.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
              </Link>
              <figcaption className="mt-3 font-serif italic text-xs text-[#7D6E68] leading-relaxed">
                {firstPage.imageCaption}
              </figcaption>
            </figure>

            <div className="lg:col-span-5 flex flex-col justify-between py-1 space-y-6">
              <div className="space-y-4">
                <div className="text-xs font-sans text-[#6E625D] flex flex-wrap items-center gap-x-2">
                  <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                    Page 01 of {totalPadded}
                  </span>
                  <span aria-hidden="true" className="text-[#D4C5B9]">
                    ·
                  </span>
                  <span>Start Here</span>
                  <span aria-hidden="true" className="text-[#D4C5B9]">
                    ·
                  </span>
                  <span className="tabular-nums">54 min full curriculum</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-[32px] text-[#2B211E] font-normal leading-[1.18] text-balance">
                  <Link
                    to={`/editorial/tutorials/${firstPage.slug}`}
                    className="hover:text-[#85513f] transition-colors"
                  >
                    {TUTORIAL_SERIES_META.seriesSubtitle}
                  </Link>
                </h2>

                <p className="font-sans text-[15px] text-[#4E4542] leading-[1.72]">
                  Read sequentially from aging biology and moisture barrier math through muscle-to-skin myokines, low-glycation nutrition, South Korean MFDS actives, daily blueprints, and phototype, budget &amp; dermatology red flags—or jump straight to any chapter below.
                </p>

                <ol className="pt-3 border-t border-[#ECE2D7] space-y-2">
                  {SKINCARE_TUTORIAL_PAGES.map((chapter) => (
                    <li key={chapter.id}>
                      <Link
                        to={`/editorial/tutorials/${chapter.slug}`}
                        className="group flex items-baseline justify-between gap-3 py-0.5 text-xs font-sans text-[#4E4542] hover:text-[#85513f] transition-colors"
                      >
                        <span className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-mono text-[11px] text-[#85513f] tabular-nums shrink-0">
                            {String(chapter.pageNumber).padStart(2, '0')}
                          </span>
                          <span className="truncate font-medium group-hover:underline">
                            {chapter.shortTitle}
                          </span>
                        </span>
                        <span className="text-[11px] text-[#8C7A73] tabular-nums shrink-0">
                          {chapter.readTime}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <Link
                  to={`/editorial/tutorials/${firstPage.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2B211E] hover:bg-[#433430] text-[#FCF9F3] text-xs font-sans font-medium transition-colors whitespace-nowrap"
                >
                  <span>Begin Page 01</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Topic Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-1.5 pb-6 border-b border-[#E8DDD2]"
          role="group"
          aria-label="Filter tutorial pages by topic"
        >
          {TUTORIAL_PILLARS.map((pillar) => {
            const isSelected = selectedPillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar.id)}
                aria-pressed={isSelected}
                className={`px-3.5 py-2 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2B211E] text-[#FCF9F3] font-medium'
                    : 'bg-[#F8F2EA] text-[#4E4542] hover:bg-[#EFE6DA] border border-[#E8DDD2]'
                }`}
              >
                <span>{pillar.label}</span>
                <span
                  className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                    isSelected ? 'text-[#DFB6A5]' : 'text-[#8C7A73]'
                  }`}
                >
                  {pillar.range}
                </span>
              </button>
            );
          })}
        </div>

        {/* 7-Page Tutorial Directory Grid */}
        {filteredPages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredPages.map((chapter) => {
              const padded = String(chapter.pageNumber).padStart(2, '0');
              return (
                <article
                  key={chapter.id}
                  className="flex flex-col justify-between group border-b border-[#ECE2D7] pb-8"
                >
                  <div className="space-y-4">
                    <Link
                      to={`/editorial/tutorials/${chapter.slug}`}
                      className="block w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#EFE6DC] border border-[#E6DACF]"
                    >
                      <EditorialImage
                        src={TUTORIAL_IMAGES[chapter.imageKey]}
                        alt={chapter.imageAlt}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                    </Link>

                    <div className="text-xs font-sans text-[#6E625D] flex items-center flex-wrap gap-x-2 pt-1">
                      <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                        Page {padded} of {totalPadded}
                      </span>
                      <span aria-hidden="true" className="text-[#D4C5B9]">
                        ·
                      </span>
                      <span>{chapter.pillarLabel}</span>
                    </div>

                    <h3 className="font-serif text-xl text-[#2B211E] font-normal leading-snug text-balance">
                      <Link
                        to={`/editorial/tutorials/${chapter.slug}`}
                        className="hover:text-[#85513f] transition-colors"
                      >
                        {chapter.title}
                      </Link>
                    </h3>

                    <p className="font-sans text-[13px] text-[#5C504A] leading-relaxed line-clamp-3">
                      {chapter.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#F2EAE0] flex items-center justify-between text-xs font-sans">
                    <span className="text-[#7D6E68] tabular-nums">
                      {chapter.readTime} · {chapter.sections.length} sections
                    </span>
                    <Link
                      to={`/editorial/tutorials/${chapter.slug}`}
                      className="text-[#2B211E] hover:text-[#85513f] font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                    >
                      <span>Open Page {padded}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center space-y-3 border border-[#E8DDD2] rounded-2xl bg-white">
            <BookOpen size={24} className="mx-auto text-[#8C7A73]" />
            <p className="font-serif text-xl text-[#2B211E]">
              No matching tutorial pages found
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedPillar('ALL');
                setSearchQuery('');
              }}
              className="text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E] cursor-pointer"
            >
              Reset Tutorial Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
