import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  FlaskConical,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  INGREDIENT_CODEX,
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
  TIP_GROUPS,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { QuickBeautyTip, TipGroup, TipRitualTiming } from '../types';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { EditorialImage } from '../components/editorial/EditorialImage';
import {
  countSavedBySection,
  filterBeautyTips,
  getTipGroupCounts,
} from '../utils/editorialFilters';
import { getEditorialSubNav } from '../utils/navigation';
import { useSavedEditorial } from '../hooks/useSavedEditorial';

const RITUAL_TIMINGS: { id: TipRitualTiming; label: string }[] = [
  { id: 'ALL', label: 'All Times' },
  { id: 'MORNING', label: 'Morning' },
  { id: 'EVENING', label: 'Evening' },
];

export const BeautyTipsPage: React.FC = () => {
  const { savedIds, toggleSave } = useSavedEditorial();

  const [selectedTipGroup, setSelectedTipGroup] = useState<TipGroup>('ALL');
  const [selectedTiming, setSelectedTiming] = useState<TipRitualTiming>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [copiedTipId, setCopiedTipId] = useState<string | null>(null);

  const tipGroupCounts = useMemo(() => getTipGroupCounts(QUICK_BEAUTY_TIPS), []);
  const savedCounts = useMemo(
    () =>
      countSavedBySection(savedIds, {
        articles: JOURNAL_ARTICLES,
        tips: QUICK_BEAUTY_TIPS,
        blogPosts: BLOG_POSTS,
      }),
    [savedIds]
  );

  const filteredTips = useMemo(
    () =>
      filterBeautyTips(QUICK_BEAUTY_TIPS, {
        group: selectedTipGroup,
        ritualTiming: selectedTiming,
        searchQuery,
        showSavedOnly,
        savedIds,
      }),
    [selectedTipGroup, selectedTiming, searchQuery, showSavedOnly, savedIds]
  );

  const editorialSubNav = getEditorialSubNav({
    articles: JOURNAL_ARTICLES.length,
    tips: QUICK_BEAUTY_TIPS.length,
    codex: INGREDIENT_CODEX.length,
    science: BLOG_POSTS.length,
  });

  const handleCopyTip = (tip: QuickBeautyTip) => {
    const text = `ZOE Rule ${tip.number} — ${tip.title} (${tip.tagline}): ${tip.tip}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedTipId(tip.id);
    setTimeout(() => setCopiedTipId(null), 2000);
  };

  const resetFilters = () => {
    setSelectedTipGroup('ALL');
    setSelectedTiming('ALL');
    setSearchQuery('');
    setShowSavedOnly(false);
  };

  const formatTimingLabel = (timing: QuickBeautyTip['ritualTiming']) => {
    if (timing === 'BOTH') return 'AM & PM';
    return timing === 'MORNING' ? 'Morning' : 'Evening';
  };

  const getRelatedRoute = (target: NonNullable<QuickBeautyTip['relatedTarget']>) =>
    target.type === 'article'
      ? `/editorial/articles/${target.slug}`
      : `/editorial/science/${target.slug}`;

  return (
    <div className="bg-[#FCF8FA] min-h-screen text-[#261E24]">
      <SectionSubNav
        ariaLabel="Editorial sections"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Editorial', to: '/editorial' },
          { label: 'Beauty Tips Playbook' },
        ]}
        items={editorialSubNav}
      />

      {/* Masthead */}
      <section className="border-b border-[#EED9E0] bg-gradient-to-br from-[#FEF3EC] via-[#FDF1F5] to-[#FCF8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 sm:pt-10 sm:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 text-xs font-sans text-[#6B5B66]">
                <span className="font-semibold tracking-[0.18em] uppercase text-[#8C4B5E] text-[11px]">
                  Illustrated Daily Playbook
                </span>
                <span aria-hidden="true" className="text-[#D4C5B9]">
                  ·
                </span>
                <span className="font-mono text-[11px] tabular-nums">
                  {QUICK_BEAUTY_TIPS.length} Living-Skin Rules
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#2B211E] font-normal leading-[1.08] tracking-tight text-balance">
                The Living-Skin Beauty Cheat Sheet
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-[#4E4542] leading-relaxed font-light max-w-2xl">
                Twelve studio-tested visual rules covering fingertip thermal melt, UV film formation, damp-skin sealing, and barrier recovery—complete with the mechanism and common pitfalls.
              </p>
            </div>

            <div className="lg:col-span-4 flex items-center gap-2.5">
              <div className="relative flex-1">
                <label htmlFor="tips-search-input" className="sr-only">
                  Search beauty tips
                </label>
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A73]"
                />
                <input
                  id="tips-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search rules, SPF, blush, prep..."
                  className="w-full bg-white border border-[#E2D6CA] rounded-xl pl-9 pr-8 py-2.5 text-xs font-sans text-[#2B211E] placeholder-[#9A8A83] focus:outline-none focus:border-[#85513f]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear tip search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C7A73] hover:text-[#2B211E]"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowSavedOnly((prev) => !prev)}
                aria-pressed={showSavedOnly}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-sans font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showSavedOnly
                    ? 'bg-[#2B211E] text-[#FCF9F3] border-[#2B211E]'
                    : 'bg-white text-[#4E4542] border-[#E2D6CA] hover:border-[#85513f]'
                }`}
              >
                <Bookmark size={13} className={showSavedOnly ? 'fill-current' : ''} />
                <span className="tabular-nums">Saved ({savedCounts.tips})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 space-y-10">
        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E8DDD2]">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter tips by category"
          >
            {TIP_GROUPS.map((group) => {
              const isSelected = selectedTipGroup === group.id;
              const count = tipGroupCounts[group.id] ?? 0;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedTipGroup(group.id)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#2B211E] text-[#FCF9F3] font-medium'
                      : 'bg-[#F8F2EA] text-[#4E4542] hover:bg-[#EFE6DA] border border-[#E8DDD2]'
                  }`}
                >
                  <span>{group.label}</span>
                  <span
                    className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                      isSelected ? 'text-[#DFB6A5]' : 'text-[#8C7A73]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center p-1 rounded-lg bg-[#F4ECE2] border border-[#E8DDD2]"
              role="group"
              aria-label="Filter tips by ritual timing"
            >
              {RITUAL_TIMINGS.map((item) => {
                const active = selectedTiming === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTiming(item.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-md text-xs font-sans transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#2B211E] font-medium shadow-2xs'
                        : 'text-[#6E625D] hover:text-[#2B211E]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {(selectedTipGroup !== 'ALL' ||
              selectedTiming !== 'ALL' ||
              searchQuery.trim() ||
              showSavedOnly) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[#85513f] hover:text-[#2B211E] whitespace-nowrap"
              >
                <RotateCcw size={13} />
                <span>
                  Showing <span className="tabular-nums">{filteredTips.length}</span> · Reset
                </span>
              </button>
            )}
          </div>
        </div>

        {/* 2-Column Illustrated Dossier Grid */}
        {filteredTips.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-12">
            {filteredTips.map((tip) => {
              const isSaved = savedIds.includes(tip.id);
              const isCopied = copiedTipId === tip.id;

              return (
                <article
                  key={tip.id}
                  id={tip.id}
                  className="bg-white border border-[#E8DDD2] rounded-2xl overflow-hidden flex flex-col justify-between group transition-colors hover:border-[#D4C1B2] scroll-mt-28"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#EFE6DC] border-b border-[#EFE6DC]">
                      <EditorialImage
                        src={tip.image}
                        alt={tip.imageAlt}
                        className={`w-full h-full object-cover ${tip.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                      />
                    </div>

                    <div className="p-6 sm:p-7 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center flex-wrap gap-x-2 text-xs font-sans text-[#6E625D]">
                          <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                            Rule {tip.number}
                          </span>
                          <span aria-hidden="true" className="text-[#D4C5B9]">
                            ·
                          </span>
                          <span>{tip.category}</span>
                          <span aria-hidden="true" className="text-[#D4C5B9]">
                            ·
                          </span>
                          <span>{formatTimingLabel(tip.ritualTiming)}</span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopyTip(tip)}
                            aria-label={`Copy Rule ${tip.number}: ${tip.title}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-sans text-[#6E625D] hover:text-[#2B211E] hover:bg-[#F5EFE7] transition-colors"
                          >
                            {isCopied ? (
                              <>
                                <Check size={13} className="text-[#2F6B43]" />
                                <span className="text-[#2F6B43] font-medium">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy size={13} />
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleSave(tip.id)}
                            aria-label={
                              isSaved
                                ? `Remove Rule ${tip.number} from saved`
                                : `Save Rule ${tip.number}: ${tip.title}`
                            }
                            className="p-1.5 rounded-lg text-[#6E625D] hover:text-[#2B211E] hover:bg-[#F5EFE7] transition-colors"
                          >
                            <Bookmark
                              size={15}
                              className={isSaved ? 'fill-[#85513f] text-[#85513f]' : ''}
                            />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h2 className="font-serif text-2xl text-[#2B211E] font-normal leading-snug">
                          {tip.title}
                        </h2>
                        <p className="font-serif italic text-[15px] text-[#85513f]">
                          {tip.tagline}
                        </p>
                      </div>

                      <p className="font-sans text-[14px] sm:text-[15px] text-[#362C29] leading-[1.72]">
                        {tip.tip}
                      </p>

                      <dl className="pt-4 border-t border-[#EFE6DC] space-y-3 text-xs sm:text-[13px] font-sans">
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                          <dt className="sm:col-span-3 font-medium text-[#55715E]">
                            Why it works
                          </dt>
                          <dd className="sm:col-span-9 text-[#4E4542] leading-relaxed">
                            {tip.whyItWorks}
                          </dd>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 pt-2.5 border-t border-[#F6EFE7]">
                          <dt className="sm:col-span-3 font-medium text-[#85513f]">
                            Avoid
                          </dt>
                          <dd className="sm:col-span-9 text-[#5C504A] leading-relaxed">
                            {tip.avoidMistake}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 bg-[#FAF5EE] border-t border-[#EFE6DC] flex items-center justify-between gap-4 text-xs font-sans">
                    <span className="text-[#7D6E68]">Technique · {tip.technique}</span>
                    {tip.relatedTarget && (
                      <Link
                        to={getRelatedRoute(tip.relatedTarget)}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#2B211E] hover:text-[#85513f] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{tip.relatedTarget.label}</span>
                        <ArrowRight size={13} />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-16 px-6 text-center space-y-3 border border-[#E8DDD2] rounded-2xl bg-white">
            <p className="font-serif text-xl text-[#2B211E]">No matching rules found</p>
            <p className="font-sans text-xs text-[#6E625D]">
              {showSavedOnly
                ? 'Bookmark any rule to build your personal quick-reference checklist.'
                : 'Try switching ritual timing or clearing your search query.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
            >
              <RotateCcw size={13} />
              <span>Reset Rule Filters</span>
            </button>
          </div>
        )}

        {/* Companion Banner to Biomimetic INCI Codex */}
        <div className="p-7 sm:p-9 rounded-2xl bg-[#F6EFE6] border border-[#E8DDD2] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#55715E]">
              <FlaskConical size={14} />
              <span>Formulation Transparency</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal">
              Inspect Every Bio-Lipid Molecule in the INCI Codex
            </h3>
            <p className="font-sans text-sm text-[#5C4D47] font-light">
              See which petrochemical silicones and talc fillers our squalane, ceramide NP, and fermented botanicals replace.
            </p>
          </div>
          <Link
            to="/editorial/codex"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2B211E] hover:bg-[#433430] text-[#FCF9F3] text-xs font-sans font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
          >
            <span>Open INCI Codex</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
