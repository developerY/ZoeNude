import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import mermaidShellSealImg from '../assets/images/mermaid_shell_seal_1794526715606.jpg';
import bambooPackagingImg from '../assets/images/compostable_bamboo_packaging_1794515735918.jpg';
import { PRODUCTS } from '../data/cosmeticsData';
import {
  JOURNAL_ARTICLES,
  QUICK_BEAUTY_TIPS,
  INGREDIENT_CODEX,
} from '../data/journalData';
import { BLOG_POSTS } from '../data/blogData';
import { SKINCARE_TUTORIAL_PAGES } from '../data/skincareTutorialData';
import { SHOP_CATEGORIES } from '../utils/navigation';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

type MegaMenuKey = 'shop' | 'studio' | 'editorial' | 'house' | null;

const ANNOUNCEMENTS = [
  'ZOE · NUDE COSMETICS — BEAUTIFULLY YOU. NATURALLY FREE.',
  'COMPLIMENTARY 3-SHADE DAYLIGHT SAMPLE TRIO WITH EVERY COMPLEXION ORDER',
  'NUDE BY NATURE — REFILLABLE 100% BAMBOO RESIN VESSELS',
  'LOS ANGELES & SAN FRANCISCO AI BIO-COSMETOLOGY LABORATORIES',
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
}) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MegaMenuKey>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey>('shop');
  const [bannerIndex, setBannerIndex] = useState(0);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const closeTimeoutRef = useRef<number | null>(null);
  const activeMenuRef = useRef<MegaMenuKey>(null);
  const openedViaHoverAtRef = useRef<{ key: MegaMenuKey; at: number }>({
    key: null,
    at: 0,
  });
  const headerRef = useRef<HTMLElement>(null);

  const setMenuSync = (next: MegaMenuKey) => {
    activeMenuRef.current = next;
    setActiveMenu(next);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuSync(null);
    setMobileDrawerOpen(false);
  }, [location.pathname, location.search]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileDrawerOpen]);

  // Close mega-menu or mobile drawer on Escape or outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuSync(null);
        setMobileDrawerOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuSync(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openMenu = (key: MegaMenuKey) => {
    clearCloseTimer();
    if (activeMenuRef.current !== key) {
      openedViaHoverAtRef.current = { key, at: Date.now() };
    }
    setMenuSync(key);
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setMenuSync(null);
    }, 150);
  };

  const toggleMenuClick = (key: Exclude<MegaMenuKey, null>) => {
    clearCloseTimer();
    const justOpenedByHover =
      openedViaHoverAtRef.current.key === key &&
      Date.now() - openedViaHoverAtRef.current.at < 500;
    if (justOpenedByHover) {
      setMenuSync(key);
      return;
    }
    setMenuSync(activeMenuRef.current === key ? null : key);
  };

  const isShopActive =
    location.pathname.startsWith('/shop') || location.pathname.startsWith('/product');
  const isStudioActive =
    location.pathname.startsWith('/studio') ||
    location.pathname.startsWith('/complexion-studio') ||
    location.pathname.startsWith('/shade-finder') ||
    location.pathname.startsWith('/transformations');
  const isEditorialActive =
    location.pathname.startsWith('/editorial') ||
    location.pathname.startsWith('/tutorial') ||
    location.pathname.startsWith('/journal') ||
    location.pathname.startsWith('/blog');
  const isHouseActive =
    location.pathname.startsWith('/about') ||
    location.pathname.startsWith('/manifesto') ||
    location.pathname.startsWith('/contact');
  const isUseCasesActive =
    location.pathname.startsWith('/use-cases') ||
    location.pathname.startsWith('/community');

  const leadMonograph = JOURNAL_ARTICLES[0];
  const leadProduct = PRODUCTS[0];

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-40 w-full">
        {/* Signature Soft Pastel Botanical Spectrum Hairline */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[#E8A5B8] via-[#F2C3A3] via-[#A9CCB4] via-[#A8C4DF] to-[#C2B1DC]" />

        {/* Slim Dismissible Editorial Ribbon (Soft Velvet Plum & Rose Pearl) */}
        {!bannerDismissed && (
          <div className="bg-gradient-to-r from-[#3A2B35] via-[#45323F] to-[#3A2B35] text-[#FDF4F7] text-[10px] sm:text-[11px] tracking-[0.14em] py-2 px-4 border-b border-[#533D4C]">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <span className="hidden lg:inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-[#EBBBC9] shrink-0">
                Atelier Edition IV
              </span>
              <p className="mx-auto font-sans font-medium uppercase truncate text-center">
                {ANNOUNCEMENTS[bannerIndex]}
              </p>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setBannerIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)
                  }
                  className="hidden md:inline-block font-mono text-[10px] tracking-[0.14em] uppercase text-[#EBBBC9] hover:text-white transition-colors"
                >
                  Next →
                </button>
                <button
                  type="button"
                  onClick={() => setBannerDismissed(true)}
                  aria-label="Dismiss announcement"
                  className="text-[#D2B9C3] hover:text-white transition-colors p-0.5"
                >
                  <X size={12} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Primary Single-Row Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={scheduleCloseMenu}
          className={`w-full transition-colors duration-200 border-b border-[#EADCE3] ${
            isScrolled || activeMenu
              ? 'bg-[#FDF9FB]/98 backdrop-blur-md shadow-[0_6px_24px_rgba(58,43,53,0.06)]'
              : 'bg-gradient-to-r from-[#FDF7FA] via-[#FDF9FB] to-[#F6FAF7]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-[74px] gap-4">
              {/* Left: Mobile Drawer Trigger + Brand Wordmark */}
              <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={mobileDrawerOpen}
                  className="lg:hidden p-1.5 sm:p-2 -ml-1.5 sm:-ml-2 rounded-lg text-[#261E24] hover:bg-[#FAF0F4] transition-colors shrink-0"
                >
                  <Menu size={20} strokeWidth={1.75} />
                </button>

                <Link
                  to="/"
                  onClick={() => setMenuSync(null)}
                  className="group flex items-center gap-2 sm:gap-3 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98DA0]/60 rounded-lg"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#E3CFD9] bg-[#FAF0F4] p-0.5 shrink-0 group-hover:border-[#C98DA0] transition-colors">
                    <img
                      src={`${import.meta.env.BASE_URL}assets/aistudio/image_3527ead4.png`}
                      alt="ZOE Nude Cosmetics Emblem"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full scale-[1.8] translate-y-[12%]"
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-baseline gap-1 sm:gap-1.5">
                      <span className="font-serif text-lg sm:text-[26px] tracking-wide sm:tracking-wider text-[#261E24] font-medium leading-none group-hover:text-[#8C4B5E] transition-colors">
                        ZOE
                      </span>
                      <span
                        className="text-[#8C4B5E] text-xs sm:text-sm font-light select-none"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="font-serif text-[9px] sm:text-[13px] tracking-[0.08em] sm:tracking-[0.18em] text-[#5C4D57] uppercase whitespace-nowrap">
                        NUDE COSMETICS
                      </span>
                    </div>
                    <span className="hidden sm:inline text-[8.5px] tracking-[0.22em] text-[#7D6C76] uppercase font-sans font-medium mt-0.5 whitespace-nowrap">
                      Beautifully You · Naturally Free
                    </span>
                  </div>
                </Link>
              </div>

              {/* Center: Desktop Navigation Items with Mega-Menus */}
              <div className="hidden lg:flex items-center gap-1 xl:gap-2">
                {/* 1. SHOP */}
                <div
                  onMouseEnter={() => openMenu('shop')}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={activeMenu === 'shop'}
                    aria-controls="mega-menu-shop"
                    onClick={() => toggleMenuClick('shop')}
                    className={`px-3.5 py-2 rounded-lg text-[11px] font-sans font-semibold tracking-[0.14em] uppercase transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 relative ${
                      isShopActive || activeMenu === 'shop'
                        ? 'text-[#7A3F53] bg-[#FBEFF3]'
                        : 'text-[#4E444B] hover:text-[#7A3F53] hover:bg-[#FBEFF3]/70'
                    }`}
                  >
                    <span>Shop</span>
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${
                        activeMenu === 'shop' ? 'rotate-180 text-[#8C4B5E]' : 'text-[#8C7A84]'
                      }`}
                    />
                    {isShopActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#C97F96]" />
                    )}
                  </button>
                </div>

                {/* 2. COMPLEXION STUDIO */}
                <div
                  onMouseEnter={() => openMenu('studio')}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={activeMenu === 'studio'}
                    aria-controls="mega-menu-studio"
                    onClick={() => toggleMenuClick('studio')}
                    className={`px-3.5 py-2 rounded-lg text-[11px] font-sans font-semibold tracking-[0.14em] uppercase transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 relative ${
                      isStudioActive || activeMenu === 'studio'
                        ? 'text-[#8E5240] bg-[#FEF2E9]'
                        : 'text-[#4E444B] hover:text-[#8E5240] hover:bg-[#FEF2E9]/70'
                    }`}
                  >
                    <span>Complexion Studio</span>
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${
                        activeMenu === 'studio' ? 'rotate-180 text-[#8E5240]' : 'text-[#8C7A84]'
                      }`}
                    />
                    {isStudioActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#D99B78]" />
                    )}
                  </button>
                </div>

                {/* 3. EDITORIAL */}
                <div
                  onMouseEnter={() => openMenu('editorial')}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={activeMenu === 'editorial'}
                    aria-controls="mega-menu-editorial"
                    onClick={() => toggleMenuClick('editorial')}
                    className={`px-3.5 py-2 rounded-lg text-[11px] font-sans font-semibold tracking-[0.14em] uppercase transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 relative ${
                      isEditorialActive || activeMenu === 'editorial'
                        ? 'text-[#5D4B7A] bg-[#F4EEF9]'
                        : 'text-[#4E444B] hover:text-[#5D4B7A] hover:bg-[#F4EEF9]/70'
                    }`}
                  >
                    <span>Editorial</span>
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${
                        activeMenu === 'editorial' ? 'rotate-180 text-[#5D4B7A]' : 'text-[#8C7A84]'
                      }`}
                    />
                    {isEditorialActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#9E8AC2]" />
                    )}
                  </button>
                </div>

                {/* 4. HOUSE & TECH */}
                <div
                  onMouseEnter={() => openMenu('house')}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={activeMenu === 'house'}
                    aria-controls="mega-menu-house"
                    onClick={() => toggleMenuClick('house')}
                    className={`px-3.5 py-2 rounded-lg text-[11px] font-sans font-semibold tracking-[0.14em] uppercase transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 relative ${
                      isHouseActive || activeMenu === 'house'
                        ? 'text-[#3F6451] bg-[#EDF6F0]'
                        : 'text-[#4E444B] hover:text-[#3F6451] hover:bg-[#EDF6F0]/70'
                    }`}
                  >
                    <span>House &amp; Tech</span>
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${
                        activeMenu === 'house' ? 'rotate-180 text-[#3F6451]' : 'text-[#8C7A84]'
                      }`}
                    />
                    {isHouseActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#83B095]" />
                    )}
                  </button>
                </div>

                {/* 5. USE CASES (Direct Link) */}
                <Link
                  to="/use-cases"
                  onMouseEnter={() => setMenuSync(null)}
                  className={`px-3.5 py-2 rounded-lg text-[11px] font-sans font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 relative ${
                    isUseCasesActive
                      ? 'text-[#3E5A75] bg-[#EEF4FA]'
                      : 'text-[#4E444B] hover:text-[#3E5A75] hover:bg-[#EEF4FA]/70'
                  }`}
                >
                  <span>Use Cases</span>
                  {isUseCasesActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#86AACB]" />
                  )}
                </Link>
              </div>

              {/* Right Utility Cluster: Command Palette Search + Bag + Crest */}
              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenSearch}
                  aria-label="Open global search and navigation (Cmd+K)"
                  className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#E7D8E0] bg-white/95 hover:border-[#C58A9D] text-[#4E444B] hover:text-[#261E24] transition-colors text-xs font-sans shrink-0"
                >
                  <Search size={15} strokeWidth={1.75} className="text-[#8C4B5E]" />
                  <span className="hidden xl:inline text-[#6E6169]">Search</span>
                  <kbd className="hidden xl:inline-block px-1.5 py-0.5 rounded bg-[#FAF1F5] border border-[#EADAE2] font-mono text-[10px] text-[#7D6C76]">
                    ⌘K
                  </kbd>
                </button>

                <button
                  type="button"
                  onClick={onOpenCart}
                  aria-label={`Shopping bag with ${cartCount} items`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[#261E24] hover:bg-[#F7ECF1] transition-colors relative shrink-0"
                >
                  <ShoppingBag size={19} strokeWidth={1.75} />
                  {cartCount > 0 && (
                    <span className="bg-[#3A2B35] text-[#FDF6F9] font-mono text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center tabular-nums">
                      {cartCount}
                    </span>
                  )}
                </button>

                <Link
                  to="/manifesto"
                  aria-label="The Zoe Manifesto"
                  className="hidden sm:block w-8 h-8 rounded-full overflow-hidden border border-[#E2CED8] bg-[#FAF0F4] hover:border-[#C58A9D] transition-colors shrink-0"
                >
                  <img
                    src={mermaidShellSealImg}
                    alt="Zoe Nude Mermaid Crest"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_26%] scale-[1.85]"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* ================================================================
              FULL-WIDTH ARCHITECTURAL MEGA-MENU PANEL (Desktop >= lg)
          ================================================================ */}
          {activeMenu && (
            <div
              id={`mega-menu-${activeMenu}`}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleCloseMenu}
              className="hidden lg:block absolute left-0 right-0 top-full bg-gradient-to-b from-[#FDF9FB] to-[#F9F4F9] border-b border-[#E5D7E0] shadow-[0_24px_48px_rgba(58,43,53,0.12)] animate-fadeIn z-50"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                {/* MEGA MENU 1: SHOP */}
                {activeMenu === 'shop' && (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-4 space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-[#EAE0D5]">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f]">
                          Shop by Category
                        </span>
                        <span className="font-mono text-[10px] text-[#8C7A73] tabular-nums">
                          {PRODUCTS.length} Formulations
                        </span>
                      </div>
                      <ul className="space-y-1">
                        {SHOP_CATEGORIES.map((cat) => {
                          const count =
                            cat.value === 'ALL'
                              ? PRODUCTS.length
                              : PRODUCTS.filter((p) => p.category === cat.value).length;
                          return (
                            <li key={cat.slug}>
                              <Link
                                to={cat.to}
                                onClick={() => setMenuSync(null)}
                                className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F3ECE2] transition-colors group"
                              >
                                <span className="text-sm font-sans text-[#2B211E] group-hover:text-[#85513f] font-medium">
                                  {cat.label}
                                </span>
                                <span className="font-mono text-[11px] text-[#8C7A73] tabular-nums">
                                  {count}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="col-span-4 space-y-3">
                      <div className="pb-2 border-b border-[#EAE0D5]">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f]">
                          Atelier Icons
                        </span>
                      </div>
                      <div className="space-y-2">
                        {PRODUCTS.slice(0, 4).map((prod) => (
                          <Link
                            key={prod.id}
                            to={`/product/${prod.id}`}
                            onClick={() => setMenuSync(null)}
                            className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F3ECE2] transition-colors group"
                          >
                            <div className="w-11 h-11 rounded-lg overflow-hidden bg-[#EFE6DC] border border-[#E6DACF] shrink-0">
                              <img
                                src={prod.image}
                                alt={prod.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="font-serif text-sm text-[#2B211E] group-hover:text-[#85513f] truncate">
                                {prod.title}
                              </div>
                              <div className="text-[11px] font-sans text-[#6E625D] truncate">
                                {prod.category} · <span className="tabular-nums">${prod.price}</span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-4">
                      <Link
                        to={`/product/${leadProduct.id}`}
                        onClick={() => setMenuSync(null)}
                        className="block rounded-2xl overflow-hidden border border-[#E6DACF] bg-[#FAF4EC] hover:border-[#85513f] transition-colors group h-full"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-[#EFE6DC]">
                          <img
                            src={leadProduct.image}
                            alt={leadProduct.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                          />
                        </div>
                        <div className="p-4 space-y-1.5">
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#85513f]">
                            Cult Favorite · 24 Shades
                          </div>
                          <div className="font-serif text-lg text-[#2B211E] group-hover:text-[#85513f] transition-colors">
                            {leadProduct.title}
                          </div>
                          <p className="text-xs font-sans text-[#5C4D47] line-clamp-2">
                            {leadProduct.subtitle} — complimentary 3-shade daylight sample trio included.
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}

                {/* MEGA MENU 2: COMPLEXION STUDIO */}
                {activeMenu === 'studio' && (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-4 space-y-3">
                      <div className="pb-2 border-b border-[#EAE0D5]">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f]">
                          Studio Pages
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {[
                          {
                            title: 'Complexion Studio Hub',
                            desc: 'Unified shade matrix, before/after studies & ritual builder',
                            to: '/studio',
                            meta: 'Hub',
                          },
                          {
                            title: 'Biomimetic Shade Finder',
                            desc: 'Filter 24 living shades by depth & vascular undertone',
                            to: '/studio/shade-finder',
                            meta: '24 Shades',
                          },
                          {
                            title: 'Real Skin Transformations',
                            desc: 'Unretouched client studies & clinical barrier benchmarks',
                            to: '/studio/transformations',
                            meta: 'Real Skin',
                          },
                        ].map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMenuSync(null)}
                            className="block p-3 rounded-xl hover:bg-[#F3ECE2] transition-colors group"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-serif text-base text-[#2B211E] group-hover:text-[#85513f]">
                                {item.title}
                              </span>
                              <span className="font-mono text-[10px] text-[#85513f]">
                                {item.meta}
                              </span>
                            </div>
                            <p className="text-xs font-sans text-[#6E625D] mt-0.5">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-4 space-y-3">
                      <div className="pb-2 border-b border-[#EAE0D5]">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f]">
                          Atelier Experiences
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {[
                          {
                            title: 'Home Swatch Trio Builder',
                            desc: 'Select 3 sister shades to evaluate in natural window light',
                            to: '/studio#sample-trio-builder',
                          },
                          {
                            title: '3-Minute Living Skin Ritual',
                            desc: 'Complete bio-lipid primer, tint & cashmere veil sequence',
                            to: '/studio#ritual-matrix',
                          },
                          {
                            title: 'Clinical Hydration & Breathability Study',
                            desc: '16-hour TEWL & pore-breathability benchmark data',
                            to: '/studio#clinical-study',
                          },
                        ].map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMenuSync(null)}
                            className="block p-3 rounded-xl hover:bg-[#F3ECE2] transition-colors group"
                          >
                            <div className="text-sm font-sans font-medium text-[#2B211E] group-hover:text-[#85513f]">
                              {item.title}
                            </div>
                            <p className="text-xs font-sans text-[#6E625D] mt-0.5">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-4 rounded-2xl bg-[#FAF4EC] border border-[#E6DACF] p-6 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#85513f]">
                          Zero Guesswork Shade Guarantee
                        </span>
                        <h3 className="font-serif text-2xl text-[#2B211E] leading-snug">
                          Calibrate Your Living Undertone in 90 Seconds
                        </h3>
                        <p className="text-xs font-sans text-[#5C4D47] leading-relaxed">
                          Test 3 adjacent shades along your clavicle in daylight before breaking the glass seal. Complimentary exchanges anytime.
                        </p>
                      </div>
                      <Link
                        to="/studio/shade-finder"
                        onClick={() => setMenuSync(null)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2B211E] hover:bg-[#433430] text-[#FCF9F3] text-xs font-sans font-semibold tracking-[0.12em] uppercase transition-colors"
                      >
                        <span>Open Shade Finder</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                )}

                {/* MEGA MENU 3: EDITORIAL */}
                {activeMenu === 'editorial' && (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-4 space-y-3">
                      <div className="pb-2 border-b border-[#EAE0D5]">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f]">
                          The ZOE Editorial · Real Sections
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {[
                          {
                            title: 'Atelier Articles & Monographs',
                            desc: 'Long-form technique guides & skin-prep craft',
                            to: '/editorial',
                            meta: `${JOURNAL_ARTICLES.length} Guides`,
                          },
                          {
                            title: 'Skincare Tutorials',
                            desc: `Complete ${SKINCARE_TUTORIAL_PAGES.length}-page guide to youthful skin, K-beauty, budget & safety`,
                            to: '/editorial/tutorials',
                            meta: `${SKINCARE_TUTORIAL_PAGES.length} Pages`,
                          },
                          {
                            title: 'Beauty Tips Playbook',
                            desc: 'Illustrated daily rules for breathable wear',
                            to: '/editorial/tips',
                            meta: `${QUICK_BEAUTY_TIPS.length} Rules`,
                          },
                          {
                            title: 'Biomimetic Ingredient Codex',
                            desc: 'Full INCI dossiers & silicone replacements',
                            to: '/editorial/codex',
                            meta: `${INGREDIENT_CODEX.length} Actives`,
                          },
                          {
                            title: 'Skincare Science Blog',
                            desc: '10-level Korean skincare science curriculum',
                            to: '/editorial/science',
                            meta: `L01–L${BLOG_POSTS.length}`,
                          },
                        ].map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMenuSync(null)}
                            className="block p-3 rounded-xl hover:bg-[#F3ECE2] transition-colors group"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-serif text-base text-[#2B211E] group-hover:text-[#85513f]">
                                {item.title}
                              </span>
                              <span className="font-mono text-[10px] text-[#85513f] tabular-nums">
                                {item.meta}
                              </span>
                            </div>
                            <p className="text-xs font-sans text-[#6E625D] mt-0.5">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-4 space-y-3">
                      <div className="pb-2 border-b border-[#EAE0D5]">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f]">
                          Essential Reading
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {JOURNAL_ARTICLES.slice(0, 3).map((art) => (
                          <Link
                            key={art.id}
                            to={`/editorial/articles/${art.slug}`}
                            onClick={() => setMenuSync(null)}
                            className="block p-2.5 rounded-xl hover:bg-[#F3ECE2] transition-colors group"
                          >
                            <div className="font-mono text-[10px] text-[#85513f] tabular-nums">
                              Monograph {art.monographNumber} · {art.readTime}
                            </div>
                            <div className="font-serif text-sm text-[#2B211E] group-hover:text-[#85513f] mt-0.5 line-clamp-1">
                              {art.title}
                            </div>
                          </Link>
                        ))}
                        {BLOG_POSTS[0] && (
                          <Link
                            to={`/editorial/science/${BLOG_POSTS[0].slug}`}
                            onClick={() => setMenuSync(null)}
                            className="block p-2.5 rounded-xl bg-[#FAF4EC] hover:bg-[#F3ECE2] border border-[#EAE0D5] transition-colors group mt-2"
                          >
                            <div className="font-mono text-[10px] text-[#55715E]">
                              Start the Curriculum · Level 01
                            </div>
                            <div className="font-serif text-sm text-[#2B211E] group-hover:text-[#85513f] mt-0.5 line-clamp-1">
                              {BLOG_POSTS[0].title}
                            </div>
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="col-span-4">
                      {leadMonograph && (
                        <Link
                          to={`/editorial/articles/${leadMonograph.slug}`}
                          onClick={() => setMenuSync(null)}
                          className="block rounded-2xl overflow-hidden border border-[#E6DACF] bg-[#FAF4EC] hover:border-[#85513f] transition-colors group h-full"
                        >
                          <div className="aspect-[16/10] overflow-hidden bg-[#EFE6DC]">
                            <img
                              src={leadMonograph.heroImage}
                              alt={leadMonograph.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                            />
                          </div>
                          <div className="p-4 space-y-1.5">
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#85513f]">
                              Featured Monograph · {leadMonograph.readTime}
                            </div>
                            <div className="font-serif text-lg text-[#2B211E] group-hover:text-[#85513f] leading-snug">
                              {leadMonograph.title}
                            </div>
                            <p className="text-xs font-sans text-[#5C4D47] line-clamp-2">
                              {leadMonograph.excerpt}
                            </p>
                          </div>
                        </Link>
                      )}
                    </div>
                  </div>
                )}

                {/* MEGA MENU 4: HOUSE & TECH */}
                {activeMenu === 'house' && (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-4 space-y-3">
                      <div className="pb-2 border-b border-[#EAE0D5]">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#85513f]">
                          The House · est. 2027
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {[
                          {
                            title: 'AI Bio-Cosmetology Lab',
                            desc: 'Los Angeles & San Francisco R&D and BLF™ formulation science',
                            to: '/about',
                          },
                          {
                            title: 'The Zoe Manifesto',
                            desc: 'Five founding pillars of unmasked living skin beauty',
                            to: '/manifesto',
                          },
                          {
                            title: 'Real-World Use Cases',
                            desc: 'Intended skin conditions, climates & application scenarios',
                            to: '/use-cases',
                          },
                          {
                            title: 'Contact Labs & Concierge',
                            desc: 'Direct inquiries to our California laboratories',
                            to: '/about/contact',
                          },
                        ].map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMenuSync(null)}
                            className="block p-3 rounded-xl hover:bg-[#F3ECE2] transition-colors group"
                          >
                            <div className="font-serif text-base text-[#2B211E] group-hover:text-[#85513f]">
                              {item.title}
                            </div>
                            <p className="text-xs font-sans text-[#6E625D] mt-0.5">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-4 space-y-3">
                      <div className="pb-2 border-b border-[#EAE0D5]">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#55715E]">
                          Technology &amp; Packaging
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {[
                          {
                            title: 'Tech & Infrastructure Hub',
                            desc: 'Overview of sustainable materials & automated retail',
                            to: '/about/tech',
                          },
                          {
                            title: 'Packaging Innovation',
                            desc: 'Nude by Nature — modular 100% bamboo resin vessels',
                            to: '/about/tech/packaging',
                          },
                          {
                            title: 'Biocompostable Engineering',
                            desc: 'PHA biopolymers, Sulapac, barriers & precision molding',
                            to: '/about/tech/packaging/engineering',
                          },
                          {
                            title: 'Distribution Architecture',
                            desc: 'Zoe Nude app, cloud auth & self-powered NFC dispensers',
                            to: '/about/tech/distribution',
                          },
                        ].map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMenuSync(null)}
                            className="block p-3 rounded-xl hover:bg-[#F3ECE2] transition-colors group"
                          >
                            <div className="font-serif text-base text-[#2B211E] group-hover:text-[#85513f]">
                              {item.title}
                            </div>
                            <p className="text-xs font-sans text-[#6E625D] mt-0.5">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-4">
                      <Link
                        to="/about/tech/packaging"
                        onClick={() => setMenuSync(null)}
                        className="block rounded-2xl overflow-hidden border border-[#E6DACF] bg-[#FAF4EC] hover:border-[#55715E] transition-colors group h-full"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-[#EFE6DC]">
                          <img
                            src={bambooPackagingImg}
                            alt="ZOE Nude compostable bamboo cosmetic vessels"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                          />
                        </div>
                        <div className="p-4 space-y-1.5">
                          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#55715E]">
                            Materials Engineering · Zero Petrochemical Plastic
                          </div>
                          <div className="font-serif text-lg text-[#2B211E] group-hover:text-[#55715E] transition-colors">
                            Modular 100% Bamboo Resin Hardware
                          </div>
                          <p className="text-xs font-sans text-[#5C4D47] line-clamp-2">
                            Explore our split-lifecycle PHA liners and reusable bamboo casings built for infinite refills.
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Subtle Page Scrim when Desktop Mega-Menu is Open */}
      {activeMenu && (
        <div
          aria-hidden="true"
          onClick={() => setMenuSync(null)}
          className="hidden lg:block fixed inset-0 z-30 bg-[#1C1614]/25 backdrop-blur-[1px]"
        />
      )}

      {/* ================================================================
          FULL-HEIGHT SLIDE-OVER MOBILE NAVIGATION DRAWER (< lg)
      ================================================================ */}
      {mobileDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          {/* Scrim */}
          <div
            className="fixed inset-0 bg-[#1C1614]/55 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative z-10 w-[min(360px,88vw)] max-w-full bg-[#FCF9F3] h-full shadow-2xl border-r border-[#E2D6CA] flex flex-col overflow-hidden">
            {/* Drawer Header */}
            <div className="px-5 py-4 border-b border-[#E8DDD2] flex items-center justify-between bg-[#FAF4EC]">
              <Link
                to="/"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex items-baseline gap-1.5"
              >
                <span className="font-serif text-xl tracking-wider text-[#2B211E] font-medium">
                  ZOE
                </span>
                <span className="text-[#85513f]">·</span>
                <span className="font-serif text-xs tracking-[0.16em] text-[#5C4D47] uppercase">
                  NUDE COSMETICS
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-[#4E4542] hover:text-[#2B211E] hover:bg-[#EFE6DA]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Global Search Trigger */}
            <div className="px-5 py-3.5 border-b border-[#EFE6DC]">
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E2D6CA] text-xs font-sans text-[#7D6E68] hover:border-[#85513f] transition-colors"
              >
                <Search size={15} className="text-[#85513f]" />
                <span>Search formulations, articles, tips, INCI...</span>
              </button>
            </div>

            {/* Expandable Accordion Sections */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
              {/* SHOP ACCORDION */}
              <div className="border-b border-[#EFE6DC] pb-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'shop' ? null : 'shop'))
                  }
                  aria-expanded={mobileAccordion === 'shop'}
                  className="w-full py-2.5 flex items-center justify-between text-left"
                >
                  <span className="font-serif text-lg text-[#2B211E]">Shop</span>
                  <ChevronDown
                    size={16}
                    className={`text-[#85513f] transition-transform ${
                      mobileAccordion === 'shop' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'shop' && (
                  <div className="pl-2 pb-2 space-y-1">
                    {SHOP_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={cat.to}
                        onClick={() => setMobileDrawerOpen(false)}
                        className="flex items-center justify-between py-2 px-2.5 rounded-lg text-sm font-sans text-[#4E4542] hover:bg-[#F3ECE2] hover:text-[#2B211E]"
                      >
                        <span>{cat.label}</span>
                        <ChevronRight size={14} className="text-[#B5A59C]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* COMPLEXION STUDIO ACCORDION */}
              <div className="border-b border-[#EFE6DC] pb-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'studio' ? null : 'studio'))
                  }
                  aria-expanded={mobileAccordion === 'studio'}
                  className="w-full py-2.5 flex items-center justify-between text-left"
                >
                  <span className="font-serif text-lg text-[#85513f]">
                    Complexion Studio
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-[#85513f] transition-transform ${
                      mobileAccordion === 'studio' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'studio' && (
                  <div className="pl-2 pb-2 space-y-1">
                    {[
                      { label: 'Studio Overview', to: '/studio' },
                      { label: 'Biomimetic Shade Finder', to: '/studio/shade-finder' },
                      { label: 'Real Skin Transformations', to: '/studio/transformations' },
                      { label: 'Home Swatch Trio Builder', to: '/studio#sample-trio-builder' },
                      { label: '3-Minute Living Skin Ritual', to: '/studio#ritual-matrix' },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileDrawerOpen(false)}
                        className="flex items-center justify-between py-2 px-2.5 rounded-lg text-sm font-sans text-[#4E4542] hover:bg-[#F3ECE2] hover:text-[#2B211E]"
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={14} className="text-[#B5A59C]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* EDITORIAL ACCORDION */}
              <div className="border-b border-[#EFE6DC] pb-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === 'editorial' ? null : 'editorial'
                    )
                  }
                  aria-expanded={mobileAccordion === 'editorial'}
                  className="w-full py-2.5 flex items-center justify-between text-left"
                >
                  <span className="font-serif text-lg text-[#2B211E]">Editorial</span>
                  <ChevronDown
                    size={16}
                    className={`text-[#85513f] transition-transform ${
                      mobileAccordion === 'editorial' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'editorial' && (
                  <div className="pl-2 pb-2 space-y-1">
                    {[
                      {
                        label: 'Atelier Articles',
                        meta: `${JOURNAL_ARTICLES.length}`,
                        to: '/editorial',
                      },
                      {
                        label: 'Skincare Tutorials',
                        meta: `${SKINCARE_TUTORIAL_PAGES.length} Pages`,
                        to: '/editorial/tutorials',
                      },
                      {
                        label: 'Beauty Tips Playbook',
                        meta: `${QUICK_BEAUTY_TIPS.length} Rules`,
                        to: '/editorial/tips',
                      },
                      {
                        label: 'Biomimetic INCI Codex',
                        meta: `${INGREDIENT_CODEX.length}`,
                        to: '/editorial/codex',
                      },
                      {
                        label: 'Skincare Science Blog',
                        meta: `L01–L${BLOG_POSTS.length}`,
                        to: '/editorial/science',
                      },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileDrawerOpen(false)}
                        className="flex items-center justify-between py-2 px-2.5 rounded-lg text-sm font-sans text-[#4E4542] hover:bg-[#F3ECE2] hover:text-[#2B211E]"
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[10px] text-[#85513f] tabular-nums">
                          {item.meta}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* HOUSE & TECH ACCORDION */}
              <div className="border-b border-[#EFE6DC] pb-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'house' ? null : 'house'))
                  }
                  aria-expanded={mobileAccordion === 'house'}
                  className="w-full py-2.5 flex items-center justify-between text-left"
                >
                  <span className="font-serif text-lg text-[#2B211E]">
                    House &amp; Tech
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-[#85513f] transition-transform ${
                      mobileAccordion === 'house' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'house' && (
                  <div className="pl-2 pb-2 space-y-1">
                    {[
                      { label: 'AI Bio-Cosmetology Lab', to: '/about' },
                      { label: 'The Zoe Manifesto', to: '/manifesto' },
                      { label: 'Tech & Infrastructure Hub', to: '/about/tech' },
                      { label: 'Packaging Innovation', to: '/about/tech/packaging' },
                      {
                        label: 'Biocompostable Engineering',
                        to: '/about/tech/packaging/engineering',
                      },
                      { label: 'Distribution Architecture', to: '/about/tech/distribution' },
                      { label: 'Contact California Labs', to: '/about/contact' },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileDrawerOpen(false)}
                        className="flex items-center justify-between py-2 px-2.5 rounded-lg text-sm font-sans text-[#4E4542] hover:bg-[#F3ECE2] hover:text-[#2B211E]"
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={14} className="text-[#B5A59C]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* DIRECT USE CASES LINK */}
              <Link
                to="/use-cases"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex items-center justify-between py-3 text-left font-serif text-lg text-[#2B211E] hover:text-[#85513f]"
              >
                <span>Use Cases</span>
                <ArrowRight size={16} className="text-[#85513f]" />
              </Link>
            </div>

            {/* Mobile Drawer Footer */}
            <div className="p-5 border-t border-[#E8DDD2] bg-[#FAF4EC] space-y-2.5">
              <Link
                to="/studio/shade-finder"
                onClick={() => setMobileDrawerOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#2B211E] text-[#FCF9F3] text-xs font-sans font-semibold tracking-[0.12em] uppercase"
              >
                <span>Find Your Shade</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/about/contact"
                onClick={() => setMobileDrawerOpen(false)}
                className="block text-center text-xs font-sans text-[#6E625D] hover:text-[#2B211E] py-1"
              >
                California Labs &amp; Concierge →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
