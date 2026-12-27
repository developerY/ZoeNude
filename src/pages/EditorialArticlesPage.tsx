import React, { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bookmark, Search, X } from 'lucide-react';
import {
  INGREDIENT_CODEX,
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  QUICK_BEAUTY_TIPS,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { JournalCategory, SkinClimate, SkinConcern } from '../types';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { ArticlesTabView } from '../components/editorial/ArticlesTabView';
import {
  countSavedBySection,
  filterArticles,
  getCategoryCounts,
} from '../utils/editorialFilters';
import { getEditorialSubNav } from '../utils/navigation';
import { useSavedEditorial } from '../hooks/useSavedEditorial';

export const EditorialArticlesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { savedIds, toggleSave } = useSavedEditorial();

  const initialCatParam = searchParams.get('category') as JournalCategory | null;
  const validInitialCat =
    initialCatParam && JOURNAL_CATEGORIES.some((c) => c.id === initialCatParam)
      ? initialCatParam
      : 'ALL';

  const [selectedCategory, setSelectedCategory] = useState<JournalCategory>(validInitialCat);
  const [selectedConcern, setSelectedConcern] = useState<SkinConcern>('ALL');
  const [selectedClimate, setSelectedClimate] = useState<SkinClimate>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  useEffect(() => {
    const param = searchParams.get('category') as JournalCategory | null;
    if (param && JOURNAL_CATEGORIES.some((c) => c.id === param)) {
      setSelectedCategory(param);
    } else if (!param) {
      setSelectedCategory('ALL');
    }
  }, [searchParams]);

  const handleSelectCategory = (cat: JournalCategory) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'ALL') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('ALL');
    setSelectedConcern('ALL');
    setSelectedClimate('ALL');
    setSearchQuery('');
    setShowSavedOnly(false);
    setSearchParams({}, { replace: true });
  };

  const filteredArticles = useMemo(
    () =>
      filterArticles(JOURNAL_ARTICLES, {
        category: selectedCategory,
        concern: selectedConcern,
        climate: selectedClimate,
        searchQuery,
        showSavedOnly,
        savedIds,
      }),
    [selectedCategory, selectedConcern, selectedClimate, searchQuery, showSavedOnly, savedIds]
  );

  const categoryCounts = useMemo(() => getCategoryCounts(JOURNAL_ARTICLES), []);
  const savedCounts = useMemo(
    () =>
      countSavedBySection(savedIds, {
        articles: JOURNAL_ARTICLES,
        tips: QUICK_BEAUTY_TIPS,
        blogPosts: BLOG_POSTS,
      }),
    [savedIds]
  );

  const editorialSubNav = getEditorialSubNav({
    articles: JOURNAL_ARTICLES.length,
    tips: QUICK_BEAUTY_TIPS.length,
    codex: INGREDIENT_CODEX.length,
    science: BLOG_POSTS.length,
  });

  return (
    <div className="bg-[#FCF8FA] min-h-screen text-[#261E24]">
      <SectionSubNav
        ariaLabel="Editorial sections"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Editorial', to: '/editorial' },
          { label: 'Atelier Articles' },
        ]}
        items={editorialSubNav}
      />

      {/* Archival Masthead */}
      <section className="border-b border-[#E5D8EA] bg-gradient-to-br from-[#F4EEFA] via-[#FAF5FC] to-[#FCF8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 sm:pt-10 sm:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-sans text-[#6B5B66]">
                <span className="font-semibold tracking-[0.18em] uppercase text-[#5D4B7A] text-[11px]">
                  The ZOE Editorial
                </span>
                <span aria-hidden="true" className="text-[#D4C5B9]">
                  ·
                </span>
                <span>Volume IV</span>
                <span aria-hidden="true" className="text-[#D4C5B9]">
                  ·
                </span>
                <span className="tabular-nums">{JOURNAL_ARTICLES.length} Illustrated Monographs</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#2B211E] font-normal leading-[1.08] tracking-tight text-balance">
                Atelier Articles &amp; Living-Skin Craft
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-[#4E4542] leading-relaxed font-light max-w-2xl">
                Long-form illustrated monographs on fingertip epidermal melt, daylight clavicle undertone calibration, breathable barrier prep, and studio protocols.
              </p>
            </div>

            {/* Unified Search & Saved Toggle */}
            <div className="lg:col-span-4 flex items-center gap-2.5">
              <div className="relative flex-1">
                <label htmlFor="articles-search-input" className="sr-only">
                  Search atelier articles
                </label>
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A73]"
                />
                <input
                  id="articles-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search guides, shades, prep..."
                  className="w-full bg-white border border-[#E2D6CA] rounded-xl pl-9 pr-8 py-2.5 text-xs font-sans text-[#2B211E] placeholder-[#9A8A83] focus:outline-none focus:border-[#85513f]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear article search"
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
                <span className="tabular-nums">Saved ({savedCounts.articles})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <ArticlesTabView
        articles={filteredArticles}
        categoryCounts={categoryCounts}
        selectedCategory={selectedCategory}
        selectedConcern={selectedConcern}
        selectedClimate={selectedClimate}
        searchQuery={searchQuery}
        showSavedOnly={showSavedOnly}
        savedIds={savedIds}
        onSelectCategory={handleSelectCategory}
        onSelectConcern={setSelectedConcern}
        onSelectClimate={setSelectedClimate}
        onToggleSave={toggleSave}
        onOpenArticle={(article) => navigate(`/editorial/articles/${article.slug}`)}
        onResetFilters={resetFilters}
        onJumpToTips={() => navigate('/editorial/tips')}
      />

      {/* Editorial Colophon Strip */}
      <section className="border-t border-[#E8DDD2] bg-[#FAF5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-sans text-[#6E625D]">
          <p className="max-w-2xl leading-relaxed">
            <strong className="font-semibold text-[#2B211E]">Editorial Note:</strong> Photographed in natural daylight with zero retouching. Continue into our illustrated daily cheat sheet or 10-level Korean skincare curriculum.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <Link
              to="/editorial/tips"
              className="inline-flex items-center gap-1.5 font-semibold text-[#85513f] hover:text-[#2B211E]"
            >
              <span>Beauty Tips Playbook</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              to="/editorial/science"
              className="inline-flex items-center gap-1.5 font-semibold text-[#2B211E] hover:text-[#85513f]"
            >
              <span>10-Level Science Blog</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
