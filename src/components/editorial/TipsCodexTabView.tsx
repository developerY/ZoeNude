import React, { useMemo, useState } from 'react';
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
  QUICK_BEAUTY_TIPS,
  TIP_GROUPS,
} from '../../data/journalData';
import {
  IngredientCodexEntry,
  QuickBeautyTip,
  TipGroup,
  TipRitualTiming,
} from '../../types';
import {
  filterBeautyTips,
  filterCodexEntries,
  getTipGroupCounts,
} from '../../utils/editorialFilters';
import { EditorialImage } from './EditorialImage';

interface TipsCodexTabViewProps {
  savedIds: string[];
  searchQuery: string;
  showSavedOnly: boolean;
  onToggleSave: (id: string) => void;
  onOpenRelatedGuide: (target: NonNullable<QuickBeautyTip['relatedTarget']>) => void;
  onSelectIngredient: (entry: IngredientCodexEntry) => void;
  onResetParentFilters: () => void;
}

const RITUAL_TIMINGS: { id: TipRitualTiming; label: string }[] = [
  { id: 'ALL', label: 'All Times' },
  { id: 'MORNING', label: 'Morning' },
  { id: 'EVENING', label: 'Evening' },
];

export const TipsCodexTabView: React.FC<TipsCodexTabViewProps> = ({
  savedIds,
  searchQuery,
  showSavedOnly,
  onToggleSave,
  onOpenRelatedGuide,
  onSelectIngredient,
  onResetParentFilters,
}) => {
  const [selectedTipGroup, setSelectedTipGroup] = useState<TipGroup>('ALL');
  const [selectedTiming, setSelectedTiming] = useState<TipRitualTiming>('ALL');
  const [copiedTipId, setCopiedTipId] = useState<string | null>(null);
  const [codexSearch, setCodexSearch] = useState('');
  const [codexAffinity, setCodexAffinity] = useState<string>('ALL');

  const affinityOptions = useMemo(() => {
    const unique = Array.from(new Set(INGREDIENT_CODEX.map((e) => e.skinAffinity)));
    return ['ALL', ...unique];
  }, []);

  const tipGroupCounts = useMemo(() => getTipGroupCounts(QUICK_BEAUTY_TIPS), []);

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

  const filteredCodex = useMemo(
    () => filterCodexEntries(INGREDIENT_CODEX, codexAffinity, codexSearch),
    [codexAffinity, codexSearch]
  );

  const handleCopyTip = (tip: QuickBeautyTip) => {
    const text = `ZOE Rule ${tip.number} — ${tip.title} (${tip.tagline}): ${tip.tip}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedTipId(tip.id);
    setTimeout(() => setCopiedTipId(null), 2000);
  };

  const resetTipFilters = () => {
    setSelectedTipGroup('ALL');
    setSelectedTiming('ALL');
    onResetParentFilters();
  };

  const formatTimingLabel = (timing: QuickBeautyTip['ritualTiming']) => {
    if (timing === 'BOTH') return 'AM & PM';
    return timing === 'MORNING' ? 'Morning' : 'Evening';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-8 sm:pb-20 space-y-20">
      {/* SECTION 1: ILLUSTRATED LIVING-SKIN PLAYBOOK */}
      <section id="tips" aria-label="Living-Skin Beauty Tips Playbook" className="space-y-8">
        <div className="space-y-4 pb-6 border-b border-[#E8DDD2]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1">
              <p className="text-[11px] font-sans font-medium tracking-[0.18em] uppercase text-[#85513f] tabular-nums">
                Illustrated Daily Playbook · {QUICK_BEAUTY_TIPS.length} Core Rules
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal leading-tight text-balance">
                The Living-Skin Beauty Cheat Sheet
              </h2>
            </div>

            {/* Morning / Evening Ritual Segmented Toggle */}
            <div
              className="inline-flex items-center p-1 rounded-lg bg-[#F4ECE2] border border-[#E8DDD2] self-start lg:self-end"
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
                    className={`px-3.5 py-1.5 rounded-md text-xs font-sans transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#2B211E] font-medium shadow-xs'
                        : 'text-[#6E625D] hover:text-[#2B211E]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topic Filter Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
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
                    className={`px-3.5 py-2 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/50 ${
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

            {(selectedTipGroup !== 'ALL' ||
              selectedTiming !== 'ALL' ||
              searchQuery.trim() ||
              showSavedOnly) && (
              <button
                type="button"
                onClick={resetTipFilters}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[#85513f] hover:text-[#2B211E] transition-colors whitespace-nowrap"
              >
                <RotateCcw size={13} />
                <span>
                  Showing <span className="tabular-nums">{filteredTips.length}</span> · Reset
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Illustrated 2-Column Editorial Dossier Grid */}
        {filteredTips.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-12">
            {filteredTips.map((tip) => {
              const isSaved = savedIds.includes(tip.id);
              const isCopied = copiedTipId === tip.id;

              return (
                <article
                  key={tip.id}
                  className="bg-white border border-[#E8DDD2] rounded-2xl overflow-hidden flex flex-col justify-between group transition-colors hover:border-[#D4C1B2]"
                >
                  <div>
                    {/* Visual Plate */}
                    <div className="aspect-[16/10] overflow-hidden bg-[#EFE6DC] border-b border-[#EFE6DC]">
                      <EditorialImage
                        src={tip.image}
                        alt={tip.imageAlt}
                        className={`w-full h-full object-cover ${tip.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                      />
                    </div>

                    {/* Rule Copy */}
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
                            onClick={() => onToggleSave(tip.id)}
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
                        <h3 className="font-serif text-2xl text-[#2B211E] font-normal leading-snug">
                          {tip.title}
                        </h3>
                        <p className="font-serif italic text-[15px] text-[#85513f]">
                          {tip.tagline}
                        </p>
                      </div>

                      <p className="font-sans text-[14px] sm:text-[15px] text-[#362C29] leading-[1.72]">
                        {tip.tip}
                      </p>

                      {/* Why It Works & Common Mistake (Hairline Definition List) */}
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

                  {/* Footer Cross-Link */}
                  <div className="px-6 sm:px-7 py-4 bg-[#FAF5EE] border-t border-[#EFE6DC] flex items-center justify-between gap-4 text-xs font-sans">
                    <span className="text-[#7D6E68]">
                      Technique · {tip.technique}
                    </span>

                    {tip.relatedTarget && (
                      <button
                        type="button"
                        onClick={() => onOpenRelatedGuide(tip.relatedTarget!)}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#2B211E] hover:text-[#85513f] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{tip.relatedTarget.label}</span>
                        <ArrowRight size={13} />
                      </button>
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
                ? 'Bookmark any rule to build your daily quick-reference checklist.'
                : 'Try switching ritual timing or clearing your search query.'}
            </p>
            <button
              type="button"
              onClick={resetTipFilters}
              className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
            >
              <RotateCcw size={13} />
              <span>Reset Rule Filters</span>
            </button>
          </div>
        )}
      </section>

      {/* SECTION 2: BIOMIMETIC INGREDIENT CODEX (INCI DIRECTORY) */}
      <section
        id="ingredient-codex"
        aria-label="Biomimetic Ingredient Codex"
        className="space-y-8 pt-12 border-t border-[#E8DDD2] scroll-mt-28"
      >
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl space-y-2">
              <p className="text-[11px] font-sans font-medium tracking-[0.18em] uppercase text-[#55715E]">
                Formulation Transparency · INCI Directory
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E] font-normal">
                Biomimetic Ingredient Codex
              </h2>
              <p className="font-sans text-sm text-[#4E4542] leading-relaxed font-light">
                Every core molecule in our bio-lipid architecture, the petrochemical synthetic it
                replaces, and how it interacts with the living stratum corneum.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="codex-search-input" className="sr-only">
                Search ingredient codex
              </label>
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A73]"
              />
              <input
                id="codex-search-input"
                type="text"
                value={codexSearch}
                onChange={(e) => setCodexSearch(e.target.value)}
                placeholder="Search INCI, squalane, talc..."
                className="w-full bg-white border border-[#E2D6CA] rounded-xl pl-9 pr-8 py-2.5 text-xs font-sans text-[#2B211E] placeholder-[#9A8A83] focus:outline-none focus:border-[#55715E]"
              />
              {codexSearch && (
                <button
                  type="button"
                  onClick={() => setCodexSearch('')}
                  aria-label="Clear ingredient search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C7A73] hover:text-[#2B211E]"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter ingredients by skin affinity"
          >
            {affinityOptions.map((affinity) => {
              const isSelected = codexAffinity === affinity;
              return (
                <button
                  key={affinity}
                  type="button"
                  onClick={() => setCodexAffinity(affinity)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#55715E] text-white font-medium'
                      : 'bg-[#F5F7F3] text-[#4E4542] hover:bg-[#EAF0E7] border border-[#DCE5D9]'
                  }`}
                >
                  {affinity === 'ALL' ? 'All Actives' : affinity}
                </button>
              );
            })}
          </div>
        </div>

        {filteredCodex.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCodex.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelectIngredient(entry)}
                className="text-left bg-white border border-[#E8DDD2] hover:border-[#85513f] rounded-2xl p-6 transition-colors flex flex-col justify-between space-y-5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/50"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-sans text-[#55715E] font-medium">
                    <span>{entry.skinAffinity}</span>
                    <FlaskConical
                      size={14}
                      className="text-[#8C7A73] group-hover:text-[#85513f] transition-colors"
                    />
                  </div>

                  <div>
                    <h3 className="font-serif text-xl text-[#2B211E] group-hover:text-[#85513f] transition-colors">
                      {entry.commonName}
                    </h3>
                    <div className="font-mono text-[11px] text-[#7D6E68] mt-1">
                      {entry.inciName}
                    </div>
                  </div>

                  <p className="font-sans text-[13px] text-[#4E4542] leading-relaxed">
                    {entry.biomimeticRole}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F2EAE0] flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-sans text-[#8C7A73]">Replaces</div>
                    <div className="text-xs font-sans text-[#5C4D47] truncate">
                      {entry.replacesSynthetic}
                    </div>
                  </div>
                  <span className="text-xs font-sans font-medium text-[#85513f] shrink-0 inline-flex items-center gap-1">
                    <span>Dossier</span>
                    <ArrowRight size={12} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center border border-[#E8DDD2] rounded-2xl bg-white space-y-2">
            <p className="font-serif text-lg text-[#2B211E]">No matching ingredients</p>
            <button
              type="button"
              onClick={() => {
                setCodexSearch('');
                setCodexAffinity('ALL');
              }}
              className="text-xs font-sans font-semibold text-[#55715E] hover:text-[#2B211E]"
            >
              Reset Codex Search
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
