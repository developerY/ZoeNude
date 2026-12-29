import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  Compass,
  ShoppingBag,
  BookOpen,
  Sparkles,
  FlaskConical,
  GraduationCap,
  CornerDownLeft,
} from 'lucide-react';
import { PRODUCTS } from '../../data/cosmeticsData';
import {
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
  INGREDIENT_CODEX,
} from '../../data/journalData';
import { BLOG_POSTS } from '../../data/blogData';
import { SKINCARE_TUTORIAL_PAGES } from '../../data/skincareTutorialData';
import {
  CommandSearchGroup,
  CommandSearchItem,
  searchSiteIndex,
} from '../../utils/navigation';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FILTER_GROUPS: ('ALL' | CommandSearchGroup)[] = [
  'ALL',
  'Pages',
  'Formulations',
  'Tutorials',
  'Articles',
  'Beauty Tips',
  'Science Blog',
  'INCI Codex',
];

const GROUP_ICONS: Record<CommandSearchGroup, React.ReactNode> = {
  Pages: <Compass size={14} className="text-[#85513f]" />,
  Formulations: <ShoppingBag size={14} className="text-[#85513f]" />,
  Tutorials: <BookOpen size={14} className="text-[#8C4B5E]" />,
  Articles: <BookOpen size={14} className="text-[#85513f]" />,
  'Beauty Tips': <Sparkles size={14} className="text-[#85513f]" />,
  'Science Blog': <GraduationCap size={14} className="text-[#85513f]" />,
  'INCI Codex': <FlaskConical size={14} className="text-[#55715E]" />,
};

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<'ALL' | CommandSearchGroup>('ALL');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const allResults = useMemo(
    () =>
      searchSiteIndex(
        query,
        {
          products: PRODUCTS,
          articles: JOURNAL_ARTICLES,
          tips: QUICK_BEAUTY_TIPS,
          blogPosts: BLOG_POSTS,
          codex: INGREDIENT_CODEX,
          tutorials: SKINCARE_TUTORIAL_PAGES,
        },
        activeGroup === 'ALL' ? 4 : 12
      ),
    [query, activeGroup]
  );

  const visibleResults = useMemo(
    () =>
      activeGroup === 'ALL'
        ? allResults
        : allResults.filter((item) => item.group === activeGroup),
    [allResults, activeGroup]
  );

  // Group items preserving order for clean rendering
  const groupedResults = useMemo(() => {
    const map = new Map<CommandSearchGroup, CommandSearchItem[]>();
    for (const item of visibleResults) {
      const existing = map.get(item.group) || [];
      existing.push(item);
      map.set(item.group, existing);
    }
    return Array.from(map.entries());
  }, [visibleResults]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveGroup('ALL');
    setSelectedIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeGroup]);

  const handleSelectItem = (item: CommandSearchItem) => {
    onClose();
    navigate(item.to);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          visibleResults.length > 0 ? (prev + 1) % visibleResults.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          visibleResults.length > 0
            ? (prev - 1 + visibleResults.length) % visibleResults.length
            : 0
        );
      } else if (e.key === 'Enter' && visibleResults[selectedIndex]) {
        e.preventDefault();
        handleSelectItem(visibleResults[selectedIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, visibleResults, selectedIndex, onClose]);

  if (!isOpen) return null;

  let flatCounter = -1;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1614]/65 backdrop-blur-xs flex items-start justify-center pt-[8vh] sm:pt-[11vh] px-4 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Global site navigation and search"
    >
      <div className="bg-[#FCF9F3] border border-[#E2D6CA] rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[78vh]">
        {/* Search Input Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#E8DDD2] flex items-center gap-3 bg-white">
          <Search size={18} className="text-[#85513f] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulations, articles, tips, 10-level science, or INCI..."
            aria-label="Search ZOE Nude Cosmetics"
            className="flex-1 bg-transparent text-sm font-sans text-[#2B211E] placeholder-[#9A8A83] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="p-1 text-[#8C7A73] hover:text-[#2B211E] transition-colors"
            >
              <X size={15} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="px-2 py-1 rounded border border-[#E8DDD2] text-[10px] font-mono uppercase text-[#6E625D] hover:text-[#2B211E] hover:bg-[#FAF4EC] transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Filter Scope Bar */}
        <div className="px-4 sm:px-5 py-2.5 border-b border-[#EFE6DC] bg-[#FAF5EE] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {FILTER_GROUPS.map((group) => {
            const active = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-sans transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2B211E] text-[#FCF9F3] font-medium'
                    : 'text-[#5C4D47] hover:bg-[#EFE6DA] hover:text-[#2B211E]'
                }`}
              >
                {group === 'ALL' ? 'All Sections' : group}
              </button>
            );
          })}
        </div>

        {/* Scrollable Results List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-5">
          {groupedResults.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-serif text-xl text-[#2B211E]">
                No results for &ldquo;{query}&rdquo;
              </p>
              <p className="font-sans text-xs text-[#6E625D]">
                Try searching for &ldquo;squalane&rdquo;, &ldquo;Skin Veil&rdquo;, &ldquo;SPF&rdquo;, &ldquo;bamboo&rdquo;, or &ldquo;Level 3&rdquo;.
              </p>
            </div>
          ) : (
            groupedResults.map(([groupName, items]) => (
              <div key={groupName} className="space-y-1.5">
                <div className="px-2.5 flex items-center justify-between text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#8C7A73]">
                  <span className="flex items-center gap-1.5">
                    {GROUP_ICONS[groupName]}
                    <span>{groupName}</span>
                  </span>
                  <span className="font-mono tabular-nums">{items.length}</span>
                </div>

                <div className="space-y-1">
                  {items.map((item) => {
                    flatCounter += 1;
                    const itemIndex = flatCounter;
                    const isSelected = selectedIndex === itemIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(itemIndex)}
                        onClick={() => handleSelectItem(item)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-[#EFE5D8] text-[#2B211E]'
                            : 'hover:bg-[#F5EFE6] text-[#2B211E]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {item.image && (
                            <div className="w-9 h-9 rounded-lg overflow-hidden bg-[#EAE0D5] shrink-0 border border-[#E2D6CA]">
                              <img
                                src={item.image}
                                alt=""
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="font-serif text-[15px] text-[#2B211E] truncate">
                              {item.title}
                            </div>
                            <div className="font-sans text-xs text-[#6E625D] truncate">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          {item.meta && (
                            <span className="font-mono text-[10px] text-[#85513f] tabular-nums hidden sm:inline">
                              {item.meta}
                            </span>
                          )}
                          <ArrowRight
                            size={14}
                            className={`transition-transform ${
                              isSelected
                                ? 'text-[#85513f] translate-x-0.5'
                                : 'text-[#A89891]'
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="px-4 sm:px-5 py-2.5 border-t border-[#E8DDD2] bg-[#FAF5EE] flex items-center justify-between text-[11px] font-sans text-[#7D6E68]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E2D6CA] font-mono text-[10px] text-[#2B211E]">
                ↑↓
              </kbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E2D6CA] font-mono text-[10px] text-[#2B211E] inline-flex items-center">
                <CornerDownLeft size={10} />
              </kbd>
              <span>Open</span>
            </span>
          </div>
          <span className="hidden sm:inline font-mono text-[10px] text-[#8C7A73]">
            ZOE Global Navigation
          </span>
        </div>
      </div>
    </div>
  );
};
