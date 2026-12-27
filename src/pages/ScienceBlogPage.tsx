import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, BookOpen, Search, X } from 'lucide-react';
import { BLOG_POSTS, BLOG_TRACKS } from '../data/blogData';
import {
  INGREDIENT_CODEX,
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
} from '../data/journalData';
import { BlogTrack } from '../types';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { EditorialImage } from '../components/editorial/EditorialImage';
import {
  countSavedBySection,
  filterBlogPosts,
} from '../utils/editorialFilters';
import { getEditorialSubNav } from '../utils/navigation';
import { useSavedEditorial } from '../hooks/useSavedEditorial';

export const ScienceBlogPage: React.FC = () => {
  const { savedIds, toggleSave } = useSavedEditorial();
  const [selectedTrack, setSelectedTrack] = useState<BlogTrack>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const filteredPosts = useMemo(
    () =>
      filterBlogPosts(BLOG_POSTS, {
        track: selectedTrack,
        searchQuery,
        showSavedOnly,
        savedIds,
      }),
    [selectedTrack, searchQuery, showSavedOnly, savedIds]
  );

  const savedCounts = useMemo(
    () =>
      countSavedBySection(savedIds, {
        articles: JOURNAL_ARTICLES,
        tips: QUICK_BEAUTY_TIPS,
        blogPosts: BLOG_POSTS,
      }),
    [savedIds]
  );

  const showLeadFeature =
    selectedTrack === 'ALL' &&
    !searchQuery.trim() &&
    !showSavedOnly &&
    filteredPosts.length > 0;
  const leadPost = showLeadFeature ? filteredPosts[0] : null;
  const gridPosts = showLeadFeature ? filteredPosts.slice(1) : filteredPosts;

  const editorialSubNav = getEditorialSubNav({
    articles: JOURNAL_ARTICLES.length,
    tips: QUICK_BEAUTY_TIPS.length,
    codex: INGREDIENT_CODEX.length,
    science: BLOG_POSTS.length,
  });

  return (
    <div className="bg-[#FCF8FA] min-h-screen text-[#261E24] pb-24">
      <SectionSubNav
        ariaLabel="Editorial sections"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Editorial', to: '/editorial' },
          { label: 'Skincare Science Blog' },
        ]}
        items={editorialSubNav}
      />

      {/* Masthead */}
      <section className="border-b border-[#DCE4EE] bg-gradient-to-br from-[#EFF5FB] via-[#F5F0FA] to-[#FCF8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 sm:pt-10 sm:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 text-xs font-sans text-[#5A6673]">
                <span className="font-semibold tracking-[0.18em] uppercase text-[#3E5A75] text-[11px]">
                  Structured Curriculum · Levels 01 to 10
                </span>
                <span aria-hidden="true" className="text-[#D4C5B9]">
                  ·
                </span>
                <span>Korean Skincare &amp; Epidermal Science</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#2B211E] font-normal leading-[1.08] tracking-tight text-balance">
                The Skincare Science Blog
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-[#4E4542] leading-relaxed font-light max-w-2xl">
                A progressive 10-level reference curriculum moving from Korean hydration minimalism and lipid barrier math through UV photochemistry, retinoid conversion cascades, and liposomal biotech delivery.
              </p>
            </div>

            <div className="lg:col-span-4 flex items-center gap-2.5">
              <div className="relative flex-1">
                <label htmlFor="science-search-input" className="sr-only">
                  Search skincare science essays
                </label>
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A73]"
                />
                <input
                  id="science-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 10 levels, barrier, UV..."
                  className="w-full bg-white border border-[#E2D6CA] rounded-xl pl-9 pr-8 py-2.5 text-xs font-sans text-[#2B211E] placeholder-[#9A8A83] focus:outline-none focus:border-[#85513f]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear science blog search"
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
                <span className="tabular-nums">Saved ({savedCounts.blog})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-14">
        {/* Curriculum Track Filter Strip */}
        <div
          className="flex flex-wrap items-center gap-1.5 pb-6 border-b border-[#E8DDD2]"
          role="group"
          aria-label="Filter science essays by curriculum track"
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

        {/* Lead Magazine Spread (Level 01) */}
        {leadPost && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-14 border-b border-[#E8DDD2]">
            <figure className="lg:col-span-7 flex flex-col">
              <Link
                to={`/editorial/science/${leadPost.slug}`}
                className="block w-full group rounded-2xl overflow-hidden bg-[#EFE6DC] border border-[#E6DACF]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <EditorialImage
                    src={leadPost.heroImage}
                    alt={leadPost.title}
                    className={`w-full h-full object-cover ${leadPost.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                  />
                </div>
              </Link>
              <figcaption className="mt-3 font-serif italic text-xs text-[#7D6E68] leading-relaxed">
                {leadPost.imageCaption}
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
                    <span className="tabular-nums">{leadPost.readTime}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSave(leadPost.id)}
                    aria-label={
                      savedIds.includes(leadPost.id)
                        ? `Remove "${leadPost.title}" from saved`
                        : `Save "${leadPost.title}"`
                    }
                    className="p-2 rounded-lg text-[#7D6E68] hover:text-[#2B211E] hover:bg-[#F3ECE2] transition-colors"
                  >
                    <Bookmark
                      size={16}
                      className={
                        savedIds.includes(leadPost.id)
                          ? 'fill-[#85513f] text-[#85513f]'
                          : ''
                      }
                    />
                  </button>
                </div>

                <h2 className="font-serif text-3xl sm:text-[34px] text-[#2B211E] font-normal leading-[1.16] text-balance">
                  <Link
                    to={`/editorial/science/${leadPost.slug}`}
                    className="hover:text-[#85513f] transition-colors"
                  >
                    {leadPost.title}
                  </Link>
                </h2>

                <p className="font-sans text-[15px] text-[#4E4542] leading-[1.72]">
                  {leadPost.excerpt}
                </p>

                <div className="pt-4 border-t border-[#ECE2D7]">
                  <p className="font-serif italic text-[15px] text-[#5C4D47] leading-relaxed">
                    &ldquo;{leadPost.keyTakeaway}&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={`/editorial/science/${leadPost.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2B211E] hover:bg-[#433430] text-[#FCF9F3] text-xs font-sans font-medium transition-colors"
                >
                  <span>Read Level 01 Essay</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Progression Grid */}
        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {gridPosts.map((post) => {
              const isSaved = savedIds.includes(post.id);
              const padded = String(post.level).padStart(2, '0');
              return (
                <article
                  key={post.id}
                  className="flex flex-col justify-between group border-b border-[#ECE2D7] pb-8"
                >
                  <div className="space-y-4">
                    <Link
                      to={`/editorial/science/${post.slug}`}
                      className="block w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#EFE6DC] border border-[#E6DACF]"
                    >
                      <EditorialImage
                        src={post.heroImage}
                        alt={post.title}
                        className={`w-full h-full object-cover ${post.imageFocus || 'object-center'} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                      />
                    </Link>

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
                      <Link
                        to={`/editorial/science/${post.slug}`}
                        className="hover:text-[#85513f] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="font-sans text-[13px] text-[#5C504A] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 mt-4 border-t border-[#F2EAE0] flex items-center justify-between text-xs font-sans">
                    <span className="text-[#7D6E68] tabular-nums">
                      {post.readTime} · {post.sections.length} sections
                    </span>
                    <Link
                      to={`/editorial/science/${post.slug}`}
                      className="text-[#2B211E] hover:text-[#85513f] font-semibold inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read Essay</span>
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
            <p className="font-serif text-xl text-[#2B211E]">No matching essays found</p>
            <button
              type="button"
              onClick={() => {
                setSelectedTrack('ALL');
                setSearchQuery('');
                setShowSavedOnly(false);
              }}
              className="text-xs font-sans font-semibold text-[#85513f] hover:text-[#2B211E]"
            >
              Reset Curriculum Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
