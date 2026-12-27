import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  FlaskConical,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  INGREDIENT_CODEX,
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { PRODUCTS } from '../data/cosmeticsData';
import { IngredientCodexEntry } from '../types';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { filterCodexEntries } from '../utils/editorialFilters';
import { getEditorialSubNav } from '../utils/navigation';

export const IngredientCodexPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [codexSearch, setCodexSearch] = useState('');
  const [codexAffinity, setCodexAffinity] = useState<string>('ALL');

  const selectedParamId = searchParams.get('ingredient');
  const [selectedEntry, setSelectedEntry] = useState<IngredientCodexEntry>(
    () =>
      INGREDIENT_CODEX.find((e) => e.id === selectedParamId) ||
      INGREDIENT_CODEX[0]
  );

  useEffect(() => {
    if (selectedParamId) {
      const found = INGREDIENT_CODEX.find((e) => e.id === selectedParamId);
      if (found) setSelectedEntry(found);
    }
  }, [selectedParamId]);

  const affinityOptions = useMemo(() => {
    const unique = Array.from(new Set(INGREDIENT_CODEX.map((e) => e.skinAffinity)));
    return ['ALL', ...unique];
  }, []);

  const filteredCodex = useMemo(
    () => filterCodexEntries(INGREDIENT_CODEX, codexAffinity, codexSearch),
    [codexAffinity, codexSearch]
  );

  const editorialSubNav = getEditorialSubNav({
    articles: JOURNAL_ARTICLES.length,
    tips: QUICK_BEAUTY_TIPS.length,
    codex: INGREDIENT_CODEX.length,
    science: BLOG_POSTS.length,
  });

  const handleSelectEntry = (entry: IngredientCodexEntry) => {
    setSelectedEntry(entry);
    setSearchParams({ ingredient: entry.id }, { replace: true });
  };

  return (
    <div className="bg-[#FCF8FA] min-h-screen text-[#261E24] pb-24">
      <SectionSubNav
        ariaLabel="Editorial sections"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Editorial', to: '/editorial' },
          { label: 'Biomimetic INCI Codex' },
        ]}
        items={editorialSubNav}
      />

      {/* Masthead */}
      <section className="border-b border-[#D5E6DA] bg-gradient-to-br from-[#EDF6F0] via-[#F4FAF6] to-[#FCF8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 sm:pt-10 sm:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 text-xs font-sans text-[#5A6B61]">
                <span className="font-semibold tracking-[0.18em] uppercase text-[#3F6451] text-[11px]">
                  Formulation Transparency · INCI Directory
                </span>
                <span aria-hidden="true" className="text-[#D4C5B9]">
                  ·
                </span>
                <span className="font-mono text-[11px] tabular-nums">
                  {INGREDIENT_CODEX.length} Bio-Identical Actives
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#2B211E] font-normal leading-[1.08] tracking-tight text-balance">
                Biomimetic Ingredient Codex
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-[#4E4542] leading-relaxed font-light max-w-2xl">
                Every core molecule in our bio-lipid architecture, the petrochemical synthetic it replaces, and how it interacts with the living stratum corneum.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="relative w-full">
                <label htmlFor="codex-page-search" className="sr-only">
                  Search ingredient codex
                </label>
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A73]"
                />
                <input
                  id="codex-page-search"
                  type="text"
                  value={codexSearch}
                  onChange={(e) => setCodexSearch(e.target.value)}
                  placeholder="Search INCI, squalane, talc, silicone..."
                  className="w-full bg-white border border-[#DCE5D9] rounded-xl pl-9 pr-8 py-2.5 text-xs font-sans text-[#2B211E] placeholder-[#9A8A83] focus:outline-none focus:border-[#55715E]"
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
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-14">
        {/* Affinity Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-1.5 pb-6 border-b border-[#E8DDD2]"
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
                className={`px-3.5 py-2 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 ${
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

        {/* Master-Detail Architectural Codex Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Ingredient Cards Grid */}
          <div className="lg:col-span-7">
            {filteredCodex.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredCodex.map((entry) => {
                  const isActive = selectedEntry?.id === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => handleSelectEntry(entry)}
                      className={`text-left rounded-2xl p-5 transition-colors flex flex-col justify-between space-y-4 border ${
                        isActive
                          ? 'bg-[#2B211E] text-[#FCF9F3] border-[#2B211E]'
                          : 'bg-white text-[#2B211E] border-[#E8DDD2] hover:border-[#55715E]'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-sans">
                          <span
                            className={
                              isActive ? 'text-[#A8C9B2] font-medium' : 'text-[#55715E] font-medium'
                            }
                          >
                            {entry.skinAffinity}
                          </span>
                          <FlaskConical
                            size={14}
                            className={isActive ? 'text-[#DFB6A5]' : 'text-[#8C7A73]'}
                          />
                        </div>

                        <div>
                          <h2 className="font-serif text-xl font-normal leading-snug">
                            {entry.commonName}
                          </h2>
                          <div
                            className={`font-mono text-[11px] mt-0.5 ${
                              isActive ? 'text-[#CBB8AE]' : 'text-[#7D6E68]'
                            }`}
                          >
                            {entry.inciName}
                          </div>
                        </div>

                        <p
                          className={`font-sans text-xs leading-relaxed ${
                            isActive ? 'text-[#EAE0D5]' : 'text-[#4E4542]'
                          }`}
                        >
                          {entry.biomimeticRole}
                        </p>
                      </div>

                      <div
                        className={`pt-3 border-t text-[11px] font-sans flex items-center justify-between gap-2 ${
                          isActive ? 'border-white/15 text-[#DFB6A5]' : 'border-[#F2EAE0] text-[#7D6E68]'
                        }`}
                      >
                        <span className="truncate">Replaces: {entry.replacesSynthetic}</span>
                        <ArrowRight size={12} className="shrink-0" />
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="py-16 text-center border border-[#E8DDD2] rounded-2xl bg-white space-y-2">
                <p className="font-serif text-xl text-[#2B211E]">No matching ingredients</p>
                <button
                  type="button"
                  onClick={() => {
                    setCodexSearch('');
                    setCodexAffinity('ALL');
                  }}
                  className="text-xs font-sans font-semibold text-[#55715E] hover:text-[#2B211E]"
                >
                  Reset Codex Filters
                </button>
              </div>
            )}
          </div>

          {/* Right: Sticky Molecule Dossier Inspector */}
          {selectedEntry && (
            <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-white border border-[#E6DACF] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="space-y-1.5 border-b border-[#EFE6DC] pb-5">
                <div className="text-xs font-sans font-medium text-[#55715E]">
                  {selectedEntry.skinAffinity} · {selectedEntry.origin}
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal">
                  {selectedEntry.commonName}
                </h2>
                <div className="font-mono text-xs text-[#7D6E68]">
                  INCI: {selectedEntry.inciName}
                </div>
              </div>

              <dl className="space-y-4 text-sm font-sans text-[#362C29] leading-relaxed">
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#85513f] mb-1">
                    Biomimetic Role
                  </dt>
                  <dd>{selectedEntry.biomimeticRole}</dd>
                </div>

                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#7D6E68] mb-1">
                    Petrochemical Synthetic Replaced
                  </dt>
                  <dd className="font-medium text-[#2B211E]">
                    {selectedEntry.replacesSynthetic}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#55715E] mb-1">
                    Clinical Barrier Benefit
                  </dt>
                  <dd>{selectedEntry.clinicalBenefit}</dd>
                </div>

                <div className="pt-4 border-t border-[#F0E6DC]">
                  <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#7D6E68] mb-2.5">
                    Featured Atelier Formulations
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {selectedEntry.featuredInProducts.map((prodTitle) => {
                      const matched = PRODUCTS.find(
                        (p) => p.title.toLowerCase() === prodTitle.toLowerCase()
                      );
                      if (matched) {
                        return (
                          <Link
                            key={prodTitle}
                            to={`/product/${matched.id}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF4EC] border border-[#E2D6CA] hover:border-[#85513f] text-xs font-sans font-medium text-[#2B211E] hover:text-[#85513f] transition-colors"
                          >
                            <ShoppingBag size={12} />
                            <span>{matched.title}</span>
                            <ArrowRight size={11} />
                          </Link>
                        );
                      }
                      return (
                        <span
                          key={prodTitle}
                          className="text-xs font-sans font-medium text-[#2B211E]"
                        >
                          {prodTitle}
                        </span>
                      );
                    })}
                  </dd>
                </div>
              </dl>
            </aside>
          )}
        </div>

        {/* Architectural Replacement Matrix Table */}
        <section className="pt-12 border-t border-[#E8DDD2] space-y-5">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#55715E]">
              Formulation Standards Matrix
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal">
              What We Formulate vs. What We Eliminate
            </h2>
          </div>

          <div className="overflow-x-auto bg-white border border-[#E8DDD2] rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#FAF5EE] border-b border-[#E8DDD2] text-[10px] font-sans font-semibold tracking-[0.16em] uppercase text-[#5C4D47]">
                  <th className="px-5 py-3.5">ZOE Bio-Identical Active</th>
                  <th className="px-5 py-3.5">INCI Nomenclature</th>
                  <th className="px-5 py-3.5">Replaces Conventional Synthetic</th>
                  <th className="px-5 py-3.5">Skin Affinity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1E8DF] text-xs sm:text-[13px] font-sans">
                {INGREDIENT_CODEX.map((entry) => (
                  <tr
                    key={entry.id}
                    onClick={() => handleSelectEntry(entry)}
                    className="hover:bg-[#FCF9F3] transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-3.5 font-semibold text-[#2B211E]">
                      {entry.commonName}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[11px] text-[#6E625D]">
                      {entry.inciName}
                    </td>
                    <td className="px-5 py-3.5 text-[#85513f]">
                      {entry.replacesSynthetic}
                    </td>
                    <td className="px-5 py-3.5 text-[#55715E] font-medium">
                      {entry.skinAffinity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
