/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ShadeQuizModal } from './components/ShadeQuizModal';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { CommandPaletteModal } from './components/navigation/CommandPaletteModal';
import { ManifestoModal } from './components/ManifestoModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TechPage } from './pages/TechPage';
import { TechPackagingPage } from './pages/TechPackagingPage';
import { TechPackagingEngineeringPage } from './pages/TechPackagingEngineeringPage';
import { TechDistributionPage } from './pages/TechDistributionPage';
import { ManifestoPage } from './pages/ManifestoPage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShadeFinderPage } from './pages/ShadeFinderPage';
import { TransformationsPage } from './pages/TransformationsPage';
import { ComplexionStudioPage } from './pages/ComplexionStudioPage';
import { CommunityPage } from './pages/CommunityPage';
import { EditorialArticlesPage } from './pages/EditorialArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { BeautyTipsPage } from './pages/BeautyTipsPage';
import { IngredientCodexPage } from './pages/IngredientCodexPage';
import { ScienceBlogPage } from './pages/ScienceBlogPage';
import { SciencePostDetailPage } from './pages/SciencePostDetailPage';
import { TutorialsPage } from './pages/TutorialsPage';
import { TutorialDetailPage } from './pages/TutorialDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PRODUCTS, ALL_SHADES } from './data/cosmeticsData';
import { Product, Shade, CartItem } from './types';
import { resolveLegacyJournalRedirect } from './utils/navigation';
import { Check } from 'lucide-react';

// Scroll to top or anchor helper on page transition
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
}

// Preserves legacy /journal?... and /blog?post=... links cleanly
function LegacyJournalRedirect() {
  const location = useLocation();
  const target = resolveLegacyJournalRedirect(location.search, location.hash);
  return <Navigate to={target} replace />;
}

function LegacyBlogRedirect() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const post = params.get('post');
  return (
    <Navigate
      to={post ? `/editorial/science/${encodeURIComponent(post)}` : '/editorial/science'}
      replace
    />
  );
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'initial-skin-veil',
      productId: PRODUCTS[0].id,
      title: PRODUCTS[0].title,
      price: PRODUCTS[0].price,
      shade: ALL_SHADES.find((s) => s.code === '04') || ALL_SHADES[4],
      quantity: 1,
      image: PRODUCTS[0].image,
      category: PRODUCTS[0].category,
    },
    {
      id: 'initial-lip-cashmere',
      productId: PRODUCTS[1].id,
      title: PRODUCTS[1].title,
      price: PRODUCTS[1].price,
      shade: PRODUCTS[1].shades[0],
      quantity: 1,
      image: PRODUCTS[1].image,
      category: PRODUCTS[1].category,
    },
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isManifestoOpen, setIsManifestoOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette Navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleAddToCart = (product: Product, shade: Shade) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.productId === product.id && item.shade.id === shade.id
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${shade.id}-${Date.now()}`,
        productId: product.id,
        title: product.title,
        price: product.price,
        shade,
        quantity: 1,
        image: product.image,
        category: product.category,
      };
      setCartItems([...cartItems, newItem]);
    }

    showToast(`Added ${product.title} (${shade.name}) to your atelier bag.`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#FCF8FA] text-[#261E24] font-sans selection:bg-[#E7B5C4]/35 selection:text-[#261E24] flex flex-col justify-between">
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#352630] text-[#FDF8FA] px-5 py-3 rounded-lg shadow-2xl border border-[#5B4554] flex items-center space-x-2 text-xs font-sans tracking-wide animate-slideUp">
            <Check size={14} className="text-[#EAB8C6]" />
            <span>{toastMessage}</span>
          </div>
        )}

        <Header
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenSearch={() => setIsCommandPaletteOpen(true)}
        />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onAddToCart={handleAddToCart}
                  onQuickView={(prod) => setQuickViewProduct(prod)}
                />
              }
            />

            {/* SHOP: Real Collection & Product Detail Routes */}
            <Route
              path="/shop"
              element={
                <ShopPage
                  onAddToCart={handleAddToCart}
                  onQuickView={(prod) => setQuickViewProduct(prod)}
                />
              }
            />
            <Route
              path="/shop/:categorySlug"
              element={
                <ShopPage
                  onAddToCart={handleAddToCart}
                  onQuickView={(prod) => setQuickViewProduct(prod)}
                />
              }
            />
            <Route
              path="/product/:productId"
              element={
                <ProductDetailPage
                  onAddToCart={handleAddToCart}
                  onQuickView={(prod) => setQuickViewProduct(prod)}
                />
              }
            />

            {/* COMPLEXION STUDIO: Real Dedicated Section Routes */}
            <Route
              path="/studio"
              element={
                <ComplexionStudioPage
                  onAddToCart={handleAddToCart}
                  onOpenQuizModal={() => setIsQuizOpen(true)}
                  onQuickView={(prod) => setQuickViewProduct(prod)}
                />
              }
            />
            <Route
              path="/studio/shade-finder"
              element={
                <ShadeFinderPage
                  onAddToCart={handleAddToCart}
                  onOpenQuizModal={() => setIsQuizOpen(true)}
                />
              }
            />
            <Route
              path="/studio/transformations"
              element={<TransformationsPage />}
            />

            {/* THE ZOE EDITORIAL: Real Multi-Page Architecture */}
            <Route path="/editorial" element={<EditorialArticlesPage />} />
            <Route
              path="/editorial/articles/:slug"
              element={<ArticleDetailPage onAddToCart={handleAddToCart} />}
            />
            <Route path="/editorial/tips" element={<BeautyTipsPage />} />
            <Route path="/editorial/codex" element={<IngredientCodexPage />} />
            <Route path="/editorial/tutorials" element={<TutorialsPage />} />
            <Route
              path="/editorial/tutorials/:slug"
              element={<TutorialDetailPage onAddToCart={handleAddToCart} />}
            />
            <Route path="/editorial/science" element={<ScienceBlogPage />} />
            <Route
              path="/editorial/science/:slug"
              element={<SciencePostDetailPage onAddToCart={handleAddToCart} />}
            />

            {/* HOUSE, TECHNOLOGY & COLLECTIVE */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/tech" element={<TechPage />} />
            <Route path="/about/tech/packaging" element={<TechPackagingPage />} />
            <Route
              path="/about/tech/packaging/engineering"
              element={<TechPackagingEngineeringPage />}
            />
            <Route
              path="/about/tech/distribution"
              element={<TechDistributionPage />}
            />
            <Route path="/about/contact" element={<ContactPage />} />
            <Route path="/manifesto" element={<ManifestoPage />} />
            <Route path="/use-cases" element={<CommunityPage />} />

            {/* Backwards-Compatible Legacy Redirects */}
            <Route path="/complexion-studio" element={<Navigate to="/studio" replace />} />
            <Route path="/shade-finder" element={<Navigate to="/studio/shade-finder" replace />} />
            <Route path="/transformations" element={<Navigate to="/studio/transformations" replace />} />
            <Route path="/journal" element={<LegacyJournalRedirect />} />
            <Route path="/blog" element={<LegacyBlogRedirect />} />
            <Route path="/beauty-tips" element={<Navigate to="/editorial/tips" replace />} />
            <Route path="/tutorials" element={<Navigate to="/editorial/tutorials" replace />} />
            <Route path="/tutorial" element={<Navigate to="/editorial/tutorials" replace />} />
            <Route path="/community" element={<Navigate to="/use-cases" replace />} />
            <Route path="/the-collective" element={<Navigate to="/use-cases" replace />} />
            <Route path="/collective" element={<Navigate to="/use-cases" replace />} />
            <Route path="/contact" element={<Navigate to="/about/contact" replace />} />

            {/* Real Editorial 404 Page */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />

        <ShadeQuizModal
          isOpen={isQuizOpen}
          onClose={() => setIsQuizOpen(false)}
          onAddToCart={handleAddToCart}
        />

        <ProductQuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
        />

        <CommandPaletteModal
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
        />

        <ManifestoModal
          isOpen={isManifestoOpen}
          onClose={() => setIsManifestoOpen(false)}
          onOpenQuiz={() => {
            setIsManifestoOpen(false);
            setIsQuizOpen(true);
          }}
        />
      </div>
    </BrowserRouter>
  );
}
