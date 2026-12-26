import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, BookOpen, RotateCcw } from 'lucide-react';
import {
  JOURNAL_CATEGORIES,
  QUICK_BEAUTY_TIPS,
  SKIN_CLIMATE_FILTERS,
  SKIN_CONCERN_FILTERS,
} from '../../data/journalData';
import {
  JournalArticle,
  JournalCategory,
  SkinClimate,
  SkinConcern,
} from '../../types';
import { EditorialImage } from './EditorialImage';

interface ArticlesTabViewProps {
  articles: JournalArticle[];
  categoryCounts: Record<JournalCategory, number>;
  selectedCategory: JournalCategory;
  selectedConcern: SkinConcern;
  selectedClimate: SkinClimate;
  searchQuery: string;
  showSavedOnly: boolean;
  savedIds: string[];
  onSelectCategory: (category: JournalCategory) => void;
  onSelectConcern: (concern: SkinConcern) => void;
  onSelectClimate: (climate: SkinClimate) => void;
  onToggleSave: (id: string) => void;
  onOpenArticle: (article: JournalArticle) => void;
  onResetFilters: () => void;
  onJumpToTips: () => void;
}

export const ArticlesTabView: React.FC<ArticlesTabViewProps> = ({
  articles,
  categoryCounts,
  selectedCategory,
  selectedConcern,
  selectedClimate,
  searchQuery,
  showSavedOnly,
  savedIds,
  onSelectCategory,
  onSelectConcern,
  onSelectClimate,
  onToggleSave,
  onOpenArticle,
  onResetFilters,
  onJumpToTips,
}) => {
  const isUnfiltered =
    selectedCategory === 'ALL' &&
    selectedConcern === 'ALL' &&
    selectedClimate === 'ALL' &&
    !searchQuery.trim() &&
    !showSavedOnly;

  const leadArticle = isUnfiltered && articles.length > 0 ? articles[0] : null;
  const secondaryPair = isUnfiltered && articles.length > 2 ? articles.slice(1, 3) : [];
  const galleryArticles = isUnfiltered && articles.length > 3 ? articles.slice(3) : articles;

  const hasActiveFilters = !isUnfiltered;

  return (
    <section
      aria-label="Atelier Articles and Technique Guides"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-8 sm:pb-20 space-y-10 sm:space-y-12"
    >
      {/* Compact Museum-Catalog Filter Toolbar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-[#E8DDD2]">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter articles by topic"
        >
          {JOURNAL_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={isSelected}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/50 ${
                  isSelected
                    ? 'bg-[#2B211E] text-[#FCF9F3] font-medium'
                    : 'bg-[#F8F2EA] text-[#4E4542] hover:bg-[#EFE6DA] border border-[#E8DDD2]'
                }`}
              >
                <span>{cat.label}</span>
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
          <div className="flex items-center gap-2">
            <label
              htmlFor="article-skin-concern"
              className="text-xs font-sans text-[#6E625D] whitespace-nowrap"
            >
              Skin Focus
            </label>
            <select
              id="article-skin-concern"
              value={selectedConcern}
              onChange={(e) => onSelectConcern(e.target.value as SkinConcern)}
              className="bg-white border border-[#E2D6CA] rounded-lg px-2.5 py-1.5 text-xs font-sans text-[#2B211E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/40 focus:border-[#85513f] transition-colors"
            >
              {SKIN_CONCERN_FILTERS.map((concern) => (
                <option key={concern.id} value={concern.id}>
                  {concern.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="article-climate-fit"
              className="text-xs font-sans text-[#6E625D] whitespace-nowrap"
            >
              Climate
            </label>
            <select
              id="article-climate-fit"
              value={selectedClimate}
              onChange={(e) => onSelectClimate(e.target.value as SkinClimate)}
              className="bg-white border border-[#E2D6CA] rounded-lg px-2.5 py-1.5 text-xs font-sans text-[#2B211E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/40 focus:border-[#85513f] transition-colors"
            >
              {SKIN_CLIMATE_FILTERS.map((climate) => (
                <option key={climate.id} value={climate.id}>
                  {climate.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[#85513f] hover:text-[#2B211E] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw size={13} />
              <span>
                Showing <span className="tabular-nums">{articles.length}</span> · Reset
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {articles.length === 0 ? (
        <div className="py-20 px-6 text-center space-y-4 border border-[#E8DDD2] rounded-2xl bg-white">
          <BookOpen size={24} strokeWidth={1.5} className="mx-auto text-[#8C7A73]" />
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl text-[#2B211E] font-normal">
              No matching atelier guides
            </h3>
            <p className="font-sans text-sm text-[#6E625D] max-w-md mx-auto">
              {showSavedOnly
                ? 'Bookmark any monograph to build your personal reference reading list.'
                : 'No guides match that combination of topic, skin concern, and climate.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2B211E] text-[#FCF9F3] text-xs font-sans font-medium hover:bg-[#433430] transition-colors"
          >
            <RotateCcw size={13} />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <>
          {/* TIER 1: Lead Monograph Spread (Unfiltered) */}
          {leadArticle && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-14 border-b border-[#E8DDD2]">
              <figure className="lg:col-span-7 flex flex-col">
                <Link
                  to={`/editorial/articles/${leadArticle.slug}`}
                  className="block w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/50 rounded-2xl overflow-hidden"
                  aria-label={`Open featured guide: ${leadArticle.title}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EFE6DC] border border-[#E6DACF]">
                    <EditorialImage
                      src={leadArticle.heroImage}
                      alt={leadArticle.title}
                      className={`w-full h-full object-cover ${leadArticle.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                    />
                  </div>
                </Link>
                {leadArticle.imageCaption && (
                  <figcaption className="mt-3 font-serif italic text-xs text-[#7D6E68] leading-relaxed">
                    {leadArticle.imageCaption}
                  </figcaption>
                )}
              </figure>

              <div className="lg:col-span-5 flex flex-col justify-between py-1 space-y-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-sans text-[#6E625D]">
                      <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                        Monograph {leadArticle.monographNumber || '01'}
                      </span>
                      <span aria-hidden="true" className="text-[#D4C5B9]">
                        ·
                      </span>
                      <span>{leadArticle.categoryLabel}</span>
                      <span aria-hidden="true" className="text-[#D4C5B9]">
                        ·
                      </span>
                      <span className="tabular-nums">{leadArticle.readTime}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(leadArticle.id)}
                      aria-label={
                        savedIds.includes(leadArticle.id)
                          ? `Remove "${leadArticle.title}" from saved`
                          : `Save "${leadArticle.title}"`
                      }
                      className="p-2 rounded-lg text-[#7D6E68] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors shrink-0"
                    >
                      <Bookmark
                        size={16}
                        className={
                          savedIds.includes(leadArticle.id)
                            ? 'fill-[#85513f] text-[#85513f]'
                            : ''
                        }
                      />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-serif text-3xl sm:text-[34px] text-[#2B211E] font-normal leading-[1.15] text-balance">
                      <Link
                        to={`/editorial/articles/${leadArticle.slug}`}
                        className="text-left hover:text-[#85513f] transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        {leadArticle.title}
                      </Link>
                    </h3>
                    <p className="font-sans text-[15px] text-[#4E4542] leading-[1.72]">
                      {leadArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#ECE2D7]">
                    <p className="font-serif italic text-[15px] text-[#5C4D47] leading-relaxed">
                      &ldquo;{leadArticle.pullQuote || leadArticle.atelierRule}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs font-sans text-[#7D6E68] tabular-nums">
                    {leadArticle.steps ? `${leadArticle.steps.length}-step protocol` : 'Atelier guide'}
                    {leadArticle.routineCapsule ? ' · Includes routine capsule' : ''}
                  </span>
                  <Link
                    to={`/editorial/articles/${leadArticle.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2B211E] hover:bg-[#433430] text-[#FCF9F3] text-xs font-sans font-medium transition-colors whitespace-nowrap shrink-0 group"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight
                      size={14}
                      className="transform group-hover:translate-x-0.5 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* TIER 2: Curated Secondary Pair (Monographs 02 & 03) */}
          {secondaryPair.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12 pb-14 border-b border-[#E8DDD2]">
              {secondaryPair.map((article) => {
                const isSaved = savedIds.includes(article.id);
                return (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between space-y-5 group"
                  >
                    <div className="space-y-4">
                      <Link
                        to={`/editorial/articles/${article.slug}`}
                        aria-label={`Open guide: ${article.title}`}
                        className="block w-full text-left overflow-hidden rounded-2xl bg-[#EFE6DC] border border-[#E6DACF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/50"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <EditorialImage
                            src={article.heroImage}
                            alt={article.title}
                            className={`w-full h-full object-cover ${article.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                          />
                        </div>
                      </Link>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex items-center flex-wrap gap-x-2 text-xs font-sans text-[#6E625D]">
                          <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                            {article.monographNumber || '02'}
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

                        <button
                          type="button"
                          onClick={() => onToggleSave(article.id)}
                          aria-label={
                            isSaved
                              ? `Remove "${article.title}" from saved`
                              : `Save "${article.title}"`
                          }
                          className="p-2 rounded-lg text-[#7D6E68] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors shrink-0"
                        >
                          <Bookmark
                            size={15}
                            className={isSaved ? 'fill-[#85513f] text-[#85513f]' : ''}
                          />
                        </button>
                      </div>

                      <h3 className="font-serif text-2xl text-[#2B211E] font-normal leading-snug text-balance">
                        <Link
                          to={`/editorial/articles/${article.slug}`}
                          className="text-left hover:text-[#85513f] transition-colors focus-visible:outline-none focus-visible:underline"
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p className="font-sans text-sm text-[#4E4542] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFE6DC] flex items-center justify-between gap-4 text-xs font-sans">
                      <span className="text-[#7D6E68] truncate">
                        {article.atelierRule}
                      </span>
                      <Link
                        to={`/editorial/articles/${article.slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#2B211E] hover:text-[#85513f] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Read Guide</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Editorial Cadence Interlude Strip (Unfiltered) */}
          {isUnfiltered && (
            <div className="py-7 px-6 sm:px-8 rounded-2xl bg-[#F6EFE6] border border-[#E8DDD2] flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1 max-w-2xl">
                <p className="text-[11px] font-sans font-medium tracking-[0.16em] uppercase text-[#85513f] tabular-nums">
                  Companion Playbook · {QUICK_BEAUTY_TIPS.length} Illustrated Rules
                </p>
                <p className="font-serif text-xl sm:text-2xl text-[#2B211E] font-normal">
                  Short on time? Open the Living-Skin Cheat Sheet &amp; Biomimetic INCI Codex.
                </p>
              </div>
              <Link
                to="/editorial/tips"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#DED0C3] hover:border-[#85513f] text-xs font-sans font-semibold text-[#2B211E] hover:text-[#85513f] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
              >
                <span>Open Tips Playbook</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {/* TIER 3: Illustrated Monograph Archive Grid */}
          {galleryArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {galleryArticles.map((article) => {
                const isSaved = savedIds.includes(article.id);
                return (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between border-b border-[#ECE2D7] pb-8 group"
                  >
                    <div className="space-y-4">
                      <Link
                        to={`/editorial/articles/${article.slug}`}
                        aria-label={`Open guide: ${article.title}`}
                        className="block w-full text-left overflow-hidden rounded-xl bg-[#EFE6DC] border border-[#E6DACF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/50"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden">
                          <EditorialImage
                            src={article.heroImage}
                            alt={article.title}
                            className={`w-full h-full object-cover ${article.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                          />
                        </div>
                      </Link>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex items-center flex-wrap gap-x-2 text-xs font-sans text-[#6E625D]">
                          {article.monographNumber && (
                            <>
                              <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                                {article.monographNumber}
                              </span>
                              <span aria-hidden="true" className="text-[#D4C5B9]">
                                ·
                              </span>
                            </>
                          )}
                          <span>{article.categoryLabel}</span>
                          <span aria-hidden="true" className="text-[#D4C5B9]">
                            ·
                          </span>
                          <span className="tabular-nums">{article.readTime}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleSave(article.id)}
                          aria-label={
                            isSaved
                              ? `Remove "${article.title}" from saved`
                              : `Save "${article.title}"`
                          }
                          className="p-1.5 rounded-lg text-[#7D6E68] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors shrink-0"
                        >
                          <Bookmark
                            size={15}
                            className={isSaved ? 'fill-[#85513f] text-[#85513f]' : ''}
                          />
                        </button>
                      </div>

                      <h3 className="font-serif text-xl text-[#2B211E] font-normal leading-snug">
                        <Link
                          to={`/editorial/articles/${article.slug}`}
                          className="text-left hover:text-[#85513f] transition-colors focus-visible:outline-none focus-visible:underline"
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p className="font-sans text-[13px] text-[#5C504A] leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-5 mt-4 border-t border-[#F2EAE0] flex items-center justify-between gap-3 text-xs font-sans">
                      <span className="text-[#7D6E68] tabular-nums">
                        {article.steps ? `${article.steps.length}-step protocol` : 'Atelier guide'}
                      </span>
                      <Link
                        to={`/editorial/articles/${article.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#2B211E] hover:text-[#85513f] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Read Guide</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
};
