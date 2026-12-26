import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Eye,
  Search,
  X,
} from 'lucide-react';
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  QUICK_BEAUTY_TIPS,
} from '../data/journalData';
import { BLOG_POSTS, BLOG_TRACKS } from '../data/blogData';
import { PRODUCTS } from '../data/cosmeticsData';
import {
  BlogPost,
  BlogTrack,
  IngredientCodexEntry,
  JournalArticle,
  JournalCategory,
  Product,
  QuickBeautyTip,
  SkinClimate,
  SkinConcern,
} from '../types';
import { BlogReaderModal, ArticleReaderModal } from '../components/EditorialReaderModal';
import { ArticlesTabView } from '../components/editorial/ArticlesTabView';
import { TipsCodexTabView } from '../components/editorial/TipsCodexTabView';
import { EditorialImage } from '../components/editorial/EditorialImage';
import {
  countSavedBySection,
  filterArticles,
  filterBlogPosts,
  getArticleNeighbors,
  getCategoryCounts,
} from '../utils/editorialFilters';

export type EditorialTab = 'articles' | 'tips' | 'blog';

interface JournalPageProps {
  defaultTab?: EditorialTab;
  onAddToCart: (product: Product, shade: Product['shades'][0]) => void;
  onQuickView: (product: Product) => void;
}

const SAVED_STORAGE_KEY = 'zoe_editorial_saved_v1';

export const JournalPage: React.FC<JournalPageProps> = ({
  defaultTab = 'articles',
  onAddToCart,
  onQuickView,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<EditorialTab>(defaultTab);
  const [selectedTrack, setSelectedTrack] = useState<BlogTrack>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<JournalCategory>('ALL');
  const [selectedConcern, setSelectedConcern] = useState<SkinConcern>('ALL');
  const [selectedClimate, setSelectedClimate] = useState<SkinClimate>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [activeBlogPost, setActiveBlogPost] = useState<BlogPost | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [activeIngredient, setActiveIngredient] = useState<IngredientCodexEntry | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  // Synchronize URL pathname, query params, and hash into tab / modal state
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get('tab') as EditorialTab | null;
    const postParam = params.get('post');
    const articleParam = params.get('article');
    const catParam = params.get('category') as JournalCategory | null;

    if (tabParam === 'blog' || tabParam === 'articles' || tabParam === 'tips') {
      setActiveTab(tabParam);
    } else if (location.hash === '#ingredient-codex' || location.hash === '#tips') {
      setActiveTab('tips');
    } else if (catParam) {
      const valid = JOURNAL_CATEGORIES.some((c) => c.id === catParam);
      if (valid) {
        setSelectedCategory(catParam);
        setActiveTab('articles');
      }
    } else if (location.pathname === '/blog') {
      setActiveTab('blog');
    } else if (postParam) {
      setActiveTab('blog');
    } else if (articleParam) {
      setActiveTab('articles');
    } else {
      setActiveTab(defaultTab);
    }

    if (postParam) {
      const foundPost = BLOG_POSTS.find((p) => p.slug === postParam);
      if (foundPost) {
        setActiveBlogPost(foundPost);
        setActiveArticle(null);
      }
    } else if (articleParam) {
      const foundArticle = JOURNAL_ARTICLES.find((a) => a.slug === articleParam);
      if (foundArticle) {
        setActiveArticle(foundArticle);
        setActiveBlogPost(null);
      }
    } else {
      setActiveBlogPost(null);
      setActiveArticle(null);
    }
  }, [location.pathname, location.search, location.hash, defaultTab]);

  // Smooth scroll to #ingredient-codex when switching to Tips tab with hash
  useEffect(() => {
    if (activeTab === 'tips' && location.hash === '#ingredient-codex') {
      const timer = setTimeout(() => {
        document.getElementById('ingredient-codex')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [activeTab, location.hash]);

  // Close Ingredient Codex modal on Escape key
  useEffect(() => {
    if (!activeIngredient) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIngredient(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIngredient]);

  const handleTabChange = (tab: EditorialTab) => {
    setActiveTab(tab);
    setShowSavedOnly(false);
    setSearchQuery('');
    if (tab === 'blog') {
      navigate('/blog', { replace: true });
    } else {
      navigate(`/journal?tab=${tab}`, { replace: true });
    }
  };

  const openBlogPost = (post: BlogPost, preserveTab?: EditorialTab) => {
    const targetTab = preserveTab ?? activeTab;
    setActiveBlogPost(post);
    if (targetTab === 'tips') {
      navigate(`/journal?tab=tips&post=${post.slug}`, { replace: true });
    } else {
      navigate(`/blog?post=${post.slug}`, { replace: true });
    }
  };

  const closeBlogPost = () => {
    setActiveBlogPost(null);
    if (activeTab === 'tips') {
      navigate('/journal?tab=tips', { replace: true });
    } else {
      navigate('/blog', { replace: true });
    }
  };

  const openArticle = (article: JournalArticle, preserveTab?: EditorialTab) => {
    const targetTab = preserveTab ?? activeTab;
    setActiveArticle(article);
    navigate(`/journal?tab=${targetTab === 'tips' ? 'tips' : 'articles'}&article=${article.slug}`, {
      replace: true,
    });
  };

  const closeArticle = () => {
    setActiveArticle(null);
    navigate(`/journal?tab=${activeTab === 'tips' ? 'tips' : 'articles'}`, { replace: true });
  };

  const handleOpenRelatedFromTip = (
    target: NonNullable<QuickBeautyTip['relatedTarget']>
  ) => {
    if (target.type === 'article') {
      const found = JOURNAL_ARTICLES.find((a) => a.slug === target.slug);
      if (found) {
        openArticle(found, 'tips');
      }
    } else {
      const found = BLOG_POSTS.find((p) => p.slug === target.slug);
      if (found) {
        openBlogPost(found, 'tips');
      }
    }
  };

  const resetArticleFilters = () => {
    setSelectedCategory('ALL');
    setSelectedConcern('ALL');
    setSelectedClimate('ALL');
    setSearchQuery('');
    setShowSavedOnly(false);
  };

  const filteredBlogPosts = useMemo(
    () =>
      filterBlogPosts(BLOG_POSTS, {
        track: selectedTrack,
        searchQuery,
        showSavedOnly,
        savedIds,
      }),
    [selectedTrack, searchQuery, showSavedOnly, savedIds]
  );

  const showBlogLeadFeature =
    selectedTrack === 'ALL' && !searchQuery.trim() && !showSavedOnly && filteredBlogPosts.length > 0;
  const blogLeadPost = showBlogLeadFeature ? filteredBlogPosts[0] : null;
  const blogGridPosts = showBlogLeadFeature ? filteredBlogPosts.slice(1) : filteredBlogPosts;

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

  const articleNeighbors = useMemo(
    () => getArticleNeighbors(JOURNAL_ARTICLES, activeArticle?.id || null),
    [activeArticle]
  );

  const activeBlogIndex = activeBlogPost
    ? BLOG_POSTS.findIndex((p) => p.id === activeBlogPost.id)
    : -1;
  const prevBlogPost = activeBlogIndex > 0 ? BLOG_POSTS[activeBlogIndex - 1] : null;
  const nextBlogPost =
    activeBlogIndex >= 0 && activeBlogIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[activeBlogIndex + 1]
      : null;

  const savedCounts = useMemo(
    () =>
      countSavedBySection(savedIds, {
        articles: JOURNAL_ARTICLES,
        tips: QUICK_BEAUTY_TIPS,
        blogPosts: BLOG_POSTS,
      }),
    [savedIds]
  );

  const activeTabSavedCount =
    activeTab === 'articles'
      ? savedCounts.articles
      : activeTab === 'tips'
      ? savedCounts.tips
      : savedCounts.blog;

  const searchPlaceholder =
    activeTab === 'articles'
      ? 'Search guides, shades, prep...'
      : activeTab === 'tips'
      ? 'Search daily rules, UV, INCI...'
      : 'Search 10 levels, barrier, UV...';

  return (
    <div className="bg-[#FCF9F3] min-h-screen text-[#2B211E]">
      {/* Archival Editorial Masthead */}
      <section className="border-b border-[#E8DDD2] bg-gradient-to-b from-[#FAF3EA] to-[#FCF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-5 sm:pt-9 sm:pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-sans text-[#6E625D]">
                <span className="font-semibold tracking-[0.18em] uppercase text-[#85513f] text-[11px]">
                  The ZOE Editorial
                </span>
                <span aria-hidden="true" className="text-[#D4C5B9]">
                  ·
                </span>
                <span>Volume IV</span>
                <span aria-hidden="true" className="text-[#D4C5B9]">
                  ·
                </span>
                <span>Atelier Guides, Daily Rules &amp; Skin Science</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#2B211E] font-normal leading-[1.08] tracking-tight text-balance">
                Articles, Rituals &amp; Living-Skin Craft
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-[#4E4542] leading-relaxed font-light max-w-2xl">
                An illustrated reference publication on fingertip complexion melt, daylight
                undertone calibration, breathable bio-lipid chemistry, and 10-level skincare science.
              </p>
            </div>

            {/* Quiet Archival Index Metadata (Desktop) */}
            <div className="lg:col-span-4 lg:text-right space-y-1 text-xs font-sans text-[#6E625D] pb-0.5">
              <div className="font-mono text-[11px] text-[#85513f] tabular-nums">
                {JOURNAL_ARTICLES.length} Illustrated Guides · {QUICK_BEAUTY_TIPS.length} Core Rules · {BLOG_POSTS.length} Science Levels
              </div>
              <p className="text-[#7D6E68]">
                Photographed in natural daylight · Zero retouching
              </p>
            </div>
          </div>

          {/* Primary Editorial Navigation Tabs + Unified Search & Saved Filter */}
          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-t border-[#E8DDD2] pt-4">
            <div
              role="tablist"
              aria-label="Editorial sections"
              className="flex items-center space-x-5 sm:space-x-9 overflow-x-auto pb-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'articles'}
                onClick={() => handleTabChange('articles')}
                className={`pb-2 text-left transition-colors relative whitespace-nowrap shrink-0 focus-visible:outline-none ${
                  activeTab === 'articles'
                    ? 'text-[#2B211E]'
                    : 'text-[#7D6E68] hover:text-[#2B211E]'
                }`}
              >
                <span className="font-serif text-base sm:text-xl font-medium">Articles</span>
                <span className="ml-1.5 sm:ml-2 font-mono text-[10px] sm:text-[11px] text-[#85513f] tabular-nums">
                  {JOURNAL_ARTICLES.length}<span className="hidden sm:inline"> Guides</span>
                </span>
                {activeTab === 'articles' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2B211E]" />
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'tips'}
                onClick={() => handleTabChange('tips')}
                className={`pb-2 text-left transition-colors relative whitespace-nowrap shrink-0 focus-visible:outline-none ${
                  activeTab === 'tips'
                    ? 'text-[#2B211E]'
                    : 'text-[#7D6E68] hover:text-[#2B211E]'
                }`}
              >
                <span className="font-serif text-base sm:text-xl font-medium">Tips &amp; Codex</span>
                <span className="ml-1.5 sm:ml-2 font-mono text-[10px] sm:text-[11px] text-[#85513f] tabular-nums">
                  {QUICK_BEAUTY_TIPS.length}<span className="hidden sm:inline"> Rules</span>
                </span>
                {activeTab === 'tips' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2B211E]" />
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'blog'}
                onClick={() => handleTabChange('blog')}
                className={`pb-2 text-left transition-colors relative whitespace-nowrap shrink-0 focus-visible:outline-none ${
                  activeTab === 'blog'
                    ? 'text-[#2B211E]'
                    : 'text-[#7D6E68] hover:text-[#2B211E]'
                }`}
              >
                <span className="font-serif text-base sm:text-xl font-medium">
                  <span className="hidden sm:inline">Skincare </span>Science Blog
                </span>
                <span className="ml-1.5 sm:ml-2 font-mono text-[10px] sm:text-[11px] text-[#85513f] tabular-nums">
                  10<span className="hidden sm:inline"> Levels</span>
                </span>
                {activeTab === 'blog' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2B211E]" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2.5 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-72">
                <label htmlFor="editorial-search-input" className="sr-only">
                  Search editorial library
                </label>
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A73]"
                />
                <input
                  id="editorial-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full bg-white border border-[#E2D6CA] rounded-xl pl-9 pr-8 py-2 text-xs font-sans text-[#2B211E] placeholder-[#9A8A83] focus:outline-none focus:border-[#85513f] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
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
                className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl border text-xs font-sans font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showSavedOnly
                    ? 'bg-[#2B211E] text-[#FCF9F3] border-[#2B211E]'
                    : 'bg-white text-[#4E4542] border-[#E2D6CA] hover:border-[#85513f]'
                }`}
              >
                <Bookmark size={13} className={showSavedOnly ? 'fill-current' : ''} />
                <span className="tabular-nums">Saved ({activeTabSavedCount})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          TAB 1: ARTICLES — ILLUSTRATED ATELIER MONOGRAPHS
      ============================================================ */}
      {activeTab === 'articles' && (
        <ArticlesTabView
          articles={filteredArticles}
          categoryCounts={categoryCounts}
          selectedCategory={selectedCategory}
          selectedConcern={selectedConcern}
          selectedClimate={selectedClimate}
          searchQuery={searchQuery}
          showSavedOnly={showSavedOnly}
          savedIds={savedIds}
          onSelectCategory={setSelectedCategory}
          onSelectConcern={setSelectedConcern}
          onSelectClimate={setSelectedClimate}
          onToggleSave={toggleSave}
          onOpenArticle={openArticle}
          onResetFilters={resetArticleFilters}
          onJumpToTips={() => handleTabChange('tips')}
        />
      )}

      {/* ============================================================
          TAB 2: ILLUSTRATED BEAUTY TIPS & BIOMIMETIC INCI CODEX
      ============================================================ */}
      {activeTab === 'tips' && (
        <TipsCodexTabView
          savedIds={savedIds}
          searchQuery={searchQuery}
          showSavedOnly={showSavedOnly}
          onToggleSave={toggleSave}
          onOpenRelatedGuide={handleOpenRelatedFromTip}
          onSelectIngredient={setActiveIngredient}
          onResetParentFilters={() => {
            setSearchQuery('');
            setShowSavedOnly(false);
          }}
        />
      )}

      {/* ============================================================
          TAB 3: BLOG — 10-LEVEL KOREAN SKINCARE SCIENCE SERIES
      ============================================================ */}
      {activeTab === 'blog' && (
        <section
          aria-label="10-Level Korean Skincare Science Blog"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14"
        >
          {/* Curriculum Track Filter Strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E8DDD2]">
            <div className="space-y-1">
              <p className="text-[11px] font-sans font-medium tracking-[0.18em] uppercase text-[#85513f]">
                Structured Curriculum · Levels 01 to 10
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2B211E] font-normal">
                The Korean Skincare Science Blog
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter science essays by track"
            >
              {BLOG_TRACKS.map((track) => {
                const isSelected = selectedTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrack(track.id)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 rounded-lg text-xs font-sans transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#2B211E] text-[#FCF9F3] font-medium'
                        : 'bg-[#F8F2EA] text-[#4E4542] hover:bg-[#EFE6DA] border border-[#E8DDD2]'
                    }`}
                  >
                    <span>{track.label}</span>
                    <span
                      className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                        isSelected ? 'text-[#DFB6A5]' : 'text-[#8C7A73]'
                      }`}
                    >
                      {track.range}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lead Magazine Spread (Level 01 when unfiltered) */}
          {blogLeadPost && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-14 border-b border-[#E8DDD2]">
              <figure className="lg:col-span-7 flex flex-col">
                <button
                  type="button"
                  onClick={() => openBlogPost(blogLeadPost)}
                  aria-label={`Read Level 01 essay: ${blogLeadPost.title}`}
                  className="block w-full text-left group rounded-2xl overflow-hidden bg-[#EFE6DC] border border-[#E6DACF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/50"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <EditorialImage
                      src={blogLeadPost.heroImage}
                      alt={blogLeadPost.title}
                      className={`w-full h-full object-cover ${blogLeadPost.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                    />
                  </div>
                </button>
                <figcaption className="mt-3 font-serif italic text-xs text-[#7D6E68] leading-relaxed">
                  {blogLeadPost.imageCaption}
                </figcaption>
              </figure>

              <div className="lg:col-span-5 flex flex-col justify-between py-1 space-y-5">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-sans text-[#6E625D] flex items-center space-x-2">
                      <span className="font-mono text-[11px] font-semibold text-[#85513f]">
                        Level 01 · Start Here
                      </span>
                      <span aria-hidden="true" className="text-[#D4C5B9]">
                        ·
                      </span>
                      <span className="tabular-nums">{blogLeadPost.readTime}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSave(blogLeadPost.id)}
                      aria-label={
                        savedIds.includes(blogLeadPost.id)
                          ? `Remove "${blogLeadPost.title}" from saved`
                          : `Save "${blogLeadPost.title}"`
                      }
                      className="p-2 rounded-lg text-[#7D6E68] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors"
                    >
                      <Bookmark
                        size={16}
                        className={
                          savedIds.includes(blogLeadPost.id)
                            ? 'fill-[#85513f] text-[#85513f]'
                            : ''
                        }
                      />
                    </button>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-[34px] text-[#2B211E] font-normal leading-[1.16] text-balance">
                    <button
                      type="button"
                      onClick={() => openBlogPost(blogLeadPost)}
                      className="text-left hover:text-[#85513f] transition-colors"
                    >
                      {blogLeadPost.title}
                    </button>
                  </h3>

                  <p className="font-sans text-[15px] text-[#4E4542] leading-[1.72]">
                    {blogLeadPost.excerpt}
                  </p>

                  <div className="pt-4 border-t border-[#ECE2D7]">
                    <p className="font-serif italic text-[15px] text-[#5C4D47] leading-relaxed">
                      &ldquo;{blogLeadPost.keyTakeaway}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openBlogPost(blogLeadPost)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2B211E] hover:bg-[#433430] text-[#FCF9F3] text-xs font-sans font-medium transition-colors"
                  >
                    <span>Read Level 01 Essay</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Editorial Grid of Remaining / Filtered Levels */}
          {blogGridPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {blogGridPosts.map((post) => {
                const isSaved = savedIds.includes(post.id);
                const padded = String(post.level).padStart(2, '0');
                return (
                  <article
                    key={post.id}
                    className="flex flex-col justify-between group border-b border-[#ECE2D7] pb-8"
                  >
                    <div className="space-y-4">
                      <button
                        type="button"
                        onClick={() => openBlogPost(post)}
                        aria-label={`Read Level ${padded} essay: ${post.title}`}
                        className="block w-full text-left aspect-[4/3] rounded-xl overflow-hidden bg-[#EFE6DC] border border-[#E6DACF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85513f]/50"
                      >
                        <EditorialImage
                          src={post.heroImage}
                          alt={post.title}
                          className={`w-full h-full object-cover ${post.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                        />
                      </button>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="text-xs font-sans text-[#6E625D] flex items-center flex-wrap gap-x-2">
                          <span className="font-mono text-[11px] font-semibold text-[#85513f] tabular-nums">
                            Level {padded}
                          </span>
                          <span aria-hidden="true" className="text-[#D4C5B9]">
                            ·
                          </span>
                          <span>{post.trackLabel}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSave(post.id)}
                          aria-label={
                            isSaved
                              ? `Remove "${post.title}" from saved`
                              : `Save "${post.title}"`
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
                        <button
                          type="button"
                          onClick={() => openBlogPost(post)}
                          className="text-left hover:text-[#85513f] transition-colors"
                        >
                          {post.title}
                        </button>
                      </h3>

                      <p className="font-sans text-[13px] text-[#5C504A] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-5 mt-4 border-t border-[#F2EAE0] flex items-center justify-between text-xs font-sans">
                      <span className="text-[#7D6E68] tabular-nums">
                        {post.readTime} · {post.sections.length} sections
                      </span>
                      <button
                        type="button"
                        onClick={() => openBlogPost(post)}
                        className="text-[#2B211E] hover:text-[#85513f] font-semibold inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Read Essay</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-16 text-center space-y-3 border border-[#E8DDD2] rounded-2xl bg-white">
              <BookOpen size={24} className="mx-auto text-[#8C7A73]" />
              <p className="font-serif text-xl text-[#2B211E]">No matching essays found</p>
              <p className="font-sans text-xs text-[#6E625D]">
                {showSavedOnly
                  ? 'Bookmark any level to build your personal reading list.'
                  : 'Try broadening your search term or switching curriculum tracks.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTrack('ALL');
                  setSearchQuery('');
                  setShowSavedOnly(false);
                }}
                className="mt-2 inline-flex items-center space-x-1.5 text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* Quiet Editorial Colophon */}
      <section className="border-t border-[#E8DDD2] bg-[#FAF5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-sans text-[#6E625D]">
          <p className="max-w-2xl leading-relaxed">
            <strong className="font-semibold text-[#2B211E]">Editorial Note:</strong> All
            monographs, beauty rules, and ingredient dossiers in The ZOE Editorial are prepared
            for skincare literacy and formulation transparency. They do not replace individualized
            medical dermatology care.
          </p>
          <button
            type="button"
            onClick={() =>
              handleTabChange(
                activeTab === 'articles' ? 'tips' : activeTab === 'tips' ? 'blog' : 'articles'
              )
            }
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#85513f] hover:text-[#2B211E] whitespace-nowrap shrink-0"
          >
            <span>
              {activeTab === 'articles'
                ? 'Explore Tips & INCI Codex'
                : activeTab === 'tips'
                ? 'Read the 10-Level Science Blog'
                : 'Browse Atelier Articles'}
            </span>
            <ArrowRight size={13} />
          </button>
        </div>
      </section>

      {/* Full-Screen Blog Reader Modal */}
      {activeBlogPost && (
        <BlogReaderModal
          post={activeBlogPost}
          prevPost={prevBlogPost}
          nextPost={nextBlogPost}
          isSaved={savedIds.includes(activeBlogPost.id)}
          onToggleSave={toggleSave}
          onSelectPost={(post) => openBlogPost(post)}
          onClose={closeBlogPost}
          onAddToCart={onAddToCart}
          onQuickView={onQuickView}
        />
      )}

      {/* Full-Screen Atelier Article Reader Modal */}
      {activeArticle && (
        <ArticleReaderModal
          article={activeArticle}
          prevArticle={articleNeighbors.prev}
          nextArticle={articleNeighbors.next}
          articleIndex={articleNeighbors.index}
          totalArticles={articleNeighbors.total}
          isSaved={savedIds.includes(activeArticle.id)}
          onToggleSave={toggleSave}
          onSelectArticle={(article) => openArticle(article)}
          onClose={closeArticle}
          onAddToCart={onAddToCart}
          onQuickView={onQuickView}
        />
      )}

      {/* Ingredient Codex Detail Modal */}
      {activeIngredient && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1614]/65 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIngredient(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={activeIngredient.commonName}
        >
          <div className="bg-[#FCF9F3] border border-[#E6DACF] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-sans font-medium text-[#55715E]">
                  {activeIngredient.skinAffinity} · {activeIngredient.origin}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#2B211E]">
                  {activeIngredient.commonName}
                </h3>
                <div className="font-mono text-xs text-[#7D6E68]">
                  INCI: {activeIngredient.inciName}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveIngredient(null)}
                className="p-2 rounded-lg text-[#4E4542] hover:bg-[#F3ECE2]"
                aria-label="Close ingredient detail"
              >
                <X size={18} />
              </button>
            </div>

            <dl className="space-y-4 border-t border-[#ECE2D7] pt-5 text-sm font-sans text-[#362C29] leading-relaxed">
              <div>
                <dt className="text-xs font-medium text-[#85513f] mb-1">Biomimetic Role</dt>
                <dd>{activeIngredient.biomimeticRole}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#7D6E68] mb-1">Synthetic Replaced</dt>
                <dd>{activeIngredient.replacesSynthetic}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#55715E] mb-1">Skin Barrier Benefit</dt>
                <dd>{activeIngredient.clinicalBenefit}</dd>
              </div>
              <div className="pt-2 border-t border-[#F2EAE0]">
                <dt className="text-xs font-medium text-[#7D6E68] mb-2">
                  Featured Formulations
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {activeIngredient.featuredInProducts.map((prodTitle) => {
                    const matched = PRODUCTS.find(
                      (p) => p.title.toLowerCase() === prodTitle.toLowerCase()
                    );
                    if (matched) {
                      return (
                        <button
                          key={prodTitle}
                          type="button"
                          onClick={() => {
                            setActiveIngredient(null);
                            onQuickView(matched);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2D6CA] hover:border-[#85513f] text-xs font-sans font-medium text-[#2B211E] hover:text-[#85513f] transition-colors"
                        >
                          <Eye size={12} />
                          <span>{prodTitle}</span>
                        </button>
                      );
                    }
                    return (
                      <span key={prodTitle} className="text-xs font-medium text-[#2B211E]">
                        {prodTitle}
                      </span>
                    );
                  })}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
};
