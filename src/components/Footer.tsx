import React, { useState } from 'react';
import { Check, Loader2, AlertCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SHOP_CATEGORIES } from '../utils/navigation';
import {
  isValidNewsletterEmail,
  normalizeNewsletterEmail,
  NewsletterApiResponse,
} from '../utils/newsletter';

export const Footer: React.FC = () => {
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'subscribed' | 'already_subscribed'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const normalized = normalizeNewsletterEmail(email);
    if (!isValidNewsletterEmail(normalized)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: normalized,
          source: `footer:${location.pathname}`,
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as NewsletterApiResponse | null;

      if (!response.ok || !data?.ok) {
        setStatus('idle');
        setErrorMessage(
          data?.error || 'Unable to save your subscription right now. Please try again.'
        );
        return;
      }

      setEmail('');
      setStatus(data.alreadySubscribed ? 'already_subscribed' : 'subscribed');
    } catch {
      setStatus('idle');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#FAF0F4] via-[#F7F3FA] to-[#EFF6F2] border-t border-[#E6D9E2] text-[#261E24] relative">
      {/* Top Soft Pastel Botanical Spectrum Hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#E8A5B8] via-[#F2C3A3] via-[#A9CCB4] via-[#A8C4DF] to-[#C2B1DC]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#E5D8E2]">
          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-[#8C4B5E] uppercase block">
              NEWSLETTER
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#261E24] font-normal">
              Join The Circle
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#4E444B] leading-relaxed">
              Receive curated living-skin monographs, private shade consultations, and
              first allocation to small-batch bio-lipid formulations.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="pt-2 space-y-2.5">
              {/* Hidden honeypot field for automated bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="circle-website">Website</label>
                <input
                  id="circle-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {status === 'subscribed' || status === 'already_subscribed' ? (
                <div
                  role="status"
                  className="p-3.5 bg-[#EAF4EE] rounded-lg border border-[#CBE1D3] flex items-start space-x-2.5 text-xs text-[#2F6346]"
                >
                  <Check size={16} className="flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="leading-relaxed">
                      {status === 'already_subscribed'
                        ? "This email is already on The Circle list—you're all set for updates."
                        : "You're on The Circle list. We'll share living-skin monographs and open-testing updates as batches open."}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setErrorMessage(null);
                      }}
                      className="text-[11px] font-semibold underline text-[#2F6346] hover:text-[#1F4731]"
                    >
                      Add another email
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="Enter your email address"
                      required
                      disabled={status === 'submitting'}
                      aria-label="Email address for newsletter"
                      aria-invalid={Boolean(errorMessage)}
                      className="flex-1 bg-white/95 border border-[#E3D5DF] rounded-lg px-4 py-3 text-xs font-sans placeholder-[#8B7B85] focus:outline-none focus:border-[#8C4B5E] disabled:opacity-60"
                    />
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="bg-[#3A2B35] hover:bg-[#523C4B] disabled:opacity-70 text-white text-xs font-sans font-semibold tracking-wider uppercase px-5 py-3 rounded-lg transition-colors whitespace-nowrap inline-flex items-center justify-center space-x-2"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>Saving</span>
                        </>
                      ) : (
                        <span>Subscribe</span>
                      )}
                    </button>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-center space-x-1.5 text-xs text-[#9C2F45] font-sans"
                    >
                      <AlertCircle size={14} className="flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}
                </>
              )}
            </form>
          </div>

          {/* Structured 4-Column Real-Route Sitemap */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Column 1: Shop */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D]">
                Shop
              </h4>
              <ul className="space-y-2 text-xs font-sans text-[#4E4542]">
                {SHOP_CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={cat.to}
                      className="hover:text-[#85513f] transition-colors"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Complexion Studio */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D]">
                Studio
              </h4>
              <ul className="space-y-2 text-xs font-sans text-[#4E4542]">
                <li>
                  <Link to="/studio" className="hover:text-[#85513f] transition-colors font-medium text-[#2B211E]">
                    Complexion Studio
                  </Link>
                </li>
                <li>
                  <Link to="/studio/shade-finder" className="hover:text-[#85513f] transition-colors">
                    Biomimetic Shade Finder
                  </Link>
                </li>
                <li>
                  <Link to="/studio/transformations" className="hover:text-[#85513f] transition-colors">
                    How ZoeNude Helps
                  </Link>
                </li>
                <li>
                  <Link to="/studio#sample-trio-builder" className="hover:text-[#85513f] transition-colors">
                    Swatch Trio Builder
                  </Link>
                </li>
                <li>
                  <Link to="/use-cases" className="hover:text-[#85513f] transition-colors">
                    Use Cases
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: The ZOE Editorial */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D]">
                Editorial
              </h4>
              <ul className="space-y-2 text-xs font-sans text-[#4E4542]">
                <li>
                  <Link to="/editorial" className="hover:text-[#85513f] transition-colors font-medium text-[#2B211E]">
                    Atelier Articles
                  </Link>
                </li>
                <li>
                  <Link to="/editorial/tutorials" className="hover:text-[#85513f] transition-colors">
                    Skincare Tutorials
                  </Link>
                </li>
                <li>
                  <Link to="/editorial/tips" className="hover:text-[#85513f] transition-colors">
                    Beauty Tips Playbook
                  </Link>
                </li>
                <li>
                  <Link to="/editorial/codex" className="hover:text-[#85513f] transition-colors">
                    Biomimetic INCI Codex
                  </Link>
                </li>
                <li>
                  <Link to="/editorial/science" className="hover:text-[#85513f] transition-colors">
                    Skincare Science Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: The House & Tech */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#6E625D]">
                House &amp; Labs
              </h4>
              <ul className="space-y-2 text-xs font-sans text-[#4E4542]">
                <li>
                  <Link to="/about" className="hover:text-[#85513f] transition-colors">
                    AI Bio-Cosmetology Lab
                  </Link>
                </li>
                <li>
                  <Link to="/manifesto" className="hover:text-[#85513f] transition-colors">
                    The Five Pillars Manifesto
                  </Link>
                </li>
                <li>
                  <Link to="/about/tech" className="hover:text-[#85513f] transition-colors">
                    Tech &amp; Infrastructure
                  </Link>
                </li>
                <li>
                  <Link to="/about/tech/packaging" className="hover:text-[#85513f] transition-colors">
                    Bamboo Packaging Tech
                  </Link>
                </li>
                <li>
                  <Link to="/about/tech/packaging/engineering" className="hover:text-[#85513f] transition-colors">
                    Biocompostable Engineering
                  </Link>
                </li>
                <li>
                  <Link to="/about/tech/distribution" className="hover:text-[#85513f] transition-colors">
                    NFC Distribution Network
                  </Link>
                </li>
                <li>
                  <Link to="/about/contact" className="hover:text-[#85513f] transition-colors font-medium text-[#85513f]">
                    Contact California Labs
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Brand Philosophy Line */}
        <div className="py-8 border-b border-[#E5D8E2] text-center space-y-3">
          <p className="font-serif italic text-sm sm:text-base text-[#4E444B] max-w-2xl mx-auto">
            &ldquo;Cosmetics should never make someone feel that their natural self isn&rsquo;t enough. They should make someone feel even more comfortable, confident, and free to be themselves.&rdquo;
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.2em] uppercase">
            <span className="text-[#8C4B5E]">AI BIO-COSMETOLOGY</span>
            <span className="text-[#D4BCC8]">·</span>
            <span className="text-[#5D4B7A]">ADVANCED BIOSCIENCE</span>
            <span className="text-[#D4BCC8]">·</span>
            <span className="text-[#3F6451]">NATURAL BEAUTY</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-[#6E625D]">
          <div className="flex items-center space-x-3.5">
            <Link
              to="/"
              className="w-9 h-9 rounded-full overflow-hidden border border-[#D4C5B9] bg-[#F5EDE2] p-0.5 shrink-0 hover:border-[#85513f] transition-colors"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/image_3527ead4.png`}
                alt="ZOE Logo Emblem"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full scale-[1.8] translate-y-[12%]"
              />
            </Link>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:space-x-2">
              <div className="flex items-baseline space-x-1.5">
                <Link
                  to="/"
                  className="font-serif text-lg font-medium text-[#2B211E] hover:text-[#85513f] transition-colors tracking-wide"
                >
                  ZOE
                </Link>
                <span className="text-[#85513f] font-light text-sm">·</span>
                <span className="font-serif text-xs font-normal tracking-[0.18em] text-[#5C4D47] uppercase">
                  NUDE COSMETICS
                </span>
              </div>
              <span className="hidden sm:inline text-[#D4C5B9]">·</span>
              <span className="italic font-serif text-xs text-[#85513f]">
                Beautifully You. Naturally Free.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-[11px] tracking-wider uppercase font-medium">
            <Link to="/manifesto" className="hover:text-[#2B211E] transition-colors">
              Standards &amp; Ethics
            </Link>
            <Link to="/about/contact" className="hover:text-[#2B211E] transition-colors">
              Concierge &amp; Inquiries
            </Link>
            <span className="text-[#807571]">
              &copy; 2027 ZOE &ndash; NUDE COSMETICS (LA &amp; SF)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
