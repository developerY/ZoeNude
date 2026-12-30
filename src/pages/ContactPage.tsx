import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  MapPin,
  Send,
  Clock,
} from 'lucide-react';
import { SectionSubNav } from '../components/navigation/SectionSubNav';
import { MinimalYouTubePlayer } from '../components/MinimalYouTubePlayer';
import { HOUSE_SUB_NAV } from '../utils/navigation';

const INQUIRY_TOPICS = [
  'Client Concierge',
  'Shade Consultation',
  'Press & Editorial',
  'Retail & Distribution',
  'Laboratory & Formulation',
  'General Inquiry',
] as const;

type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

interface ContactFormState {
  name: string;
  email: string;
  company: string;
  topic: InquiryTopic;
  subject: string;
  message: string;
  website: string; // hidden honeypot
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  company: '',
  topic: 'Client Concierge',
  subject: '',
  message: '',
  website: '',
};

interface SendResult {
  messageId: string | null;
  status: string;
}

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sendResult, setSendResult] = useState<SendResult | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleTopicSelect = (topic: InquiryTopic) => {
    setForm((prev) => ({ ...prev, topic }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (form.name.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (form.subject.trim().length < 2) {
      setErrorMessage('Please enter a brief subject for your message.');
      return;
    }
    if (form.message.trim().length < 10) {
      setErrorMessage('Please write a message of at least 10 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          topic: form.topic,
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        messageId?: string | null;
        status?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setErrorMessage(
          data?.error || 'Unable to send your message right now. Please try again shortly.'
        );
        return;
      }

      setSendResult({
        messageId: data.messageId ?? null,
        status: data.status || 'sent',
      });
      setForm(INITIAL_FORM);
    } catch {
      setErrorMessage(
        'Could not reach the messaging service. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FCF8FA] min-h-screen pb-24 animate-fadeIn">
      <SectionSubNav
        ariaLabel="House & Labs navigation"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'House & Tech', to: '/about' },
          { label: 'Contact California Labs' },
        ]}
        items={HOUSE_SUB_NAV}
      />
      {/* Editorial Header */}
      <section className="bg-gradient-to-b from-[#EFF5FB] via-[#FAF2F7] to-[#FCF8FA] border-b border-[#E9DCE6] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Distraction-Free Featured Video (Play / Stop Only) */}
            <div className="lg:col-span-6">
              <MinimalYouTubePlayer
                videoId="oB6c59Mw4KM"
                title="ZOE Nude Cosmetics California Laboratories Film"
              />
            </div>

            {/* Right: Contact Editorial Header Copy */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-sans text-[#3E5A75]">
                <Link to="/about" className="hover:text-[#261E24] transition-colors">
                  About
                </Link>
                <span aria-hidden="true" className="text-[#A89AA4]">/</span>
                <span className="text-[#261E24] font-medium">Contact the Atelier</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] text-[#261E24] font-normal leading-[1.1] text-balance">
                Speak Directly With Our California Laboratories.
              </h1>

              <p className="font-sans text-sm sm:text-base text-[#4E444B] leading-relaxed font-light max-w-xl">
                Whether you need a private shade consultation, have a question about our biomimetic formulations, or are inquiring about press and distribution partnerships, your note goes straight to our team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Content: Direct Channels + Real Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Directory & Studio Locations */}
          <div className="lg:col-span-5 space-y-10">
            {/* Direct Correspondence */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#2B211E] font-normal">
                Direct Correspondence
              </h2>
              <p className="font-sans text-sm text-[#4E4542] leading-relaxed font-light">
                Every inquiry submitted here is dispatched from{' '}
                <span className="font-medium text-[#2B211E]">contact@zoenude.com</span>{' '}
                with your reply-to address attached so our specialists can respond directly to your inbox.
              </p>

              <div className="pt-2 space-y-3 text-sm font-sans text-[#4E4542]">
                <div className="flex items-start gap-3">
                  <Mail size={16} className="text-[#85513f] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-[#6E625D]">Atelier Dispatch</div>
                    <a
                      href="mailto:contact@zoenude.com"
                      className="text-[#2B211E] hover:text-[#85513f] font-medium transition-colors"
                    >
                      contact@zoenude.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={16} className="text-[#85513f] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-[#6E625D]">Response Window</div>
                    <div className="text-[#2B211E]">
                      Monday – Friday · 9:00 AM – 6:00 PM PT (within 1 business day)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Department Directory */}
            <div className="pt-8 border-t border-[#EADED5] space-y-5">
              <h3 className="font-serif text-xl text-[#2B211E] font-normal">
                How We Can Help
              </h3>

              <div className="space-y-4">
                <div className="pb-4 border-b border-[#EADED5]/70">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-base text-[#2B211E]">
                      01. Client Concierge &amp; Shade Match
                    </span>
                    <span className="text-xs font-sans text-[#85513f]">Personal</span>
                  </div>
                  <p className="text-xs sm:text-sm font-sans text-[#5C4D47] mt-1 font-light leading-relaxed">
                    Undertone matching, Swatch Trio exchanges, sensitive-skin compatibility, and order support.
                  </p>
                </div>

                <div className="pb-4 border-b border-[#EADED5]/70">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-base text-[#2B211E]">
                      02. Press, Editorial &amp; Collaborations
                    </span>
                    <span className="text-xs font-sans text-[#85513f]">Media</span>
                  </div>
                  <p className="text-xs sm:text-sm font-sans text-[#5C4D47] mt-1 font-light leading-relaxed">
                    Sample requests, founder interviews, unretouched editorial shoots, and campaign credits.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-base text-[#2B211E]">
                      03. Retail &amp; Dispenser Partnerships
                    </span>
                    <span className="text-xs font-sans text-[#85513f]">Network</span>
                  </div>
                  <p className="text-xs sm:text-sm font-sans text-[#5C4D47] mt-1 font-light leading-relaxed">
                    Boutique placements, smart NFC dispenser host venues, and sustainable packaging inquiries.
                  </p>
                </div>
              </div>
            </div>

            {/* California Laboratories */}
            <div className="pt-8 border-t border-[#EADED5] space-y-4">
              <h3 className="font-serif text-xl text-[#2B211E] font-normal">
                Research &amp; Formulation Studios
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm font-sans">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-medium text-[#2B211E]">
                    <MapPin size={14} className="text-[#85513f] shrink-0" />
                    <span>Los Angeles Atelier</span>
                  </div>
                  <p className="text-[#5C4D47] font-light leading-relaxed pl-5">
                    Arts District Formulation Studio
                    <br />
                    Los Angeles, CA
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-medium text-[#2B211E]">
                    <MapPin size={14} className="text-[#85513f] shrink-0" />
                    <span>San Francisco Bio-Lab</span>
                  </div>
                  <p className="text-[#5C4D47] font-light leading-relaxed pl-5">
                    AI Color Science &amp; Hardware R&amp;D
                    <br />
                    San Francisco, CA
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card (Single-Elevation Surface) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#EADED5] rounded-2xl p-6 sm:p-10 shadow-xs">
              {sendResult ? (
                <div className="py-6 space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#EAF2EC] text-[#2F6B43] flex items-center justify-center shrink-0">
                      <CheckCircle2 size={20} />
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal">
                        Your Message Has Been Sent
                      </h2>
                      <p className="font-sans text-sm text-[#4E4542] leading-relaxed font-light">
                        Thank you for reaching out to ZOE · Nude Cosmetics. Our team has received your inquiry and will reply directly to your email address within one business day.
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#EADED5] flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-[#6E625D]">
                    <div className="space-y-1">
                      <div>
                        Dispatch status:{' '}
                        <span className="font-medium text-[#2F6B43] capitalize">
                          {sendResult.status}
                        </span>
                      </div>
                      {sendResult.messageId && (
                        <div className="font-mono text-[11px] text-[#6E625D] break-all">
                          Ref: {sendResult.messageId}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSendResult(null)}
                      className="bg-[#2B211E] hover:bg-[#433430] text-white text-xs font-sans font-semibold tracking-[0.12em] uppercase px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#2B211E] font-normal">
                      Send a Note
                    </h2>
                    <p className="font-sans text-xs sm:text-sm text-[#6E625D] font-light">
                      Select a topic below and tell us how we can assist you.
                    </p>
                  </div>

                  {/* Interactive Topic Selector */}
                  <div className="space-y-2">
                    <label className="block text-xs font-sans font-medium text-[#2B211E]">
                      Inquiry Topic
                    </label>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Inquiry topic">
                      {INQUIRY_TOPICS.map((topic) => {
                        const isSelected = form.topic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => handleTopicSelect(topic)}
                            aria-pressed={isSelected}
                             className={`px-3.5 py-2 text-xs font-sans rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? 'bg-[#3A2B35] text-[#FDF7FA] border-[#3A2B35] font-medium'
                                : 'bg-[#FAF3F7] text-[#4E444B] border-[#E9DCE6] hover:border-[#C98DA0] hover:text-[#261E24]'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-sans font-medium text-[#2B211E]"
                      >
                        Full Name <span className="text-[#85513f]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Elena Vance"
                        className="w-full bg-[#FCF8FA] border border-[#E7DAE2] rounded-lg px-4 py-3 text-sm font-sans text-[#261E24] placeholder-[#9B8B95] focus:outline-none focus:border-[#3A2B35] focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-sans font-medium text-[#261E24]"
                      >
                        Email Address <span className="text-[#8C4B5E]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full bg-[#FCF8FA] border border-[#E7DAE2] rounded-lg px-4 py-3 text-sm font-sans text-[#261E24] placeholder-[#9B8B95] focus:outline-none focus:border-[#3A2B35] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject & Optional Organization */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-sans font-medium text-[#261E24]"
                      >
                        Subject <span className="text-[#8C4B5E]">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        maxLength={160}
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Shade guidance for warm olive undertone"
                        className="w-full bg-[#FCF8FA] border border-[#E7DAE2] rounded-lg px-4 py-3 text-sm font-sans text-[#261E24] placeholder-[#9B8B95] focus:outline-none focus:border-[#3A2B35] focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-sans font-medium text-[#261E24]"
                      >
                        Organization <span className="text-[#807571] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        maxLength={120}
                        autoComplete="organization"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Publication, studio, or retailer"
                        className="w-full bg-[#FCF8FA] border border-[#E7DAE2] rounded-lg px-4 py-3 text-sm font-sans text-[#261E24] placeholder-[#9B8B95] focus:outline-none focus:border-[#3A2B35] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Hidden Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-sans font-medium text-[#2B211E]"
                      >
                        Message <span className="text-[#85513f]">*</span>
                      </label>
                      <span className="text-[11px] font-mono tabular-nums text-[#807571]">
                        {form.message.length} / 5000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={6}
                      maxLength={5000}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Share details about your skin undertone, order, editorial request, or partnership inquiry..."
                      className="w-full bg-[#FCF8FA] border border-[#E7DAE2] rounded-lg px-4 py-3 text-sm font-sans text-[#261E24] placeholder-[#9B8B95] focus:outline-none focus:border-[#3A2B35] focus:bg-white transition-colors resize-y min-h-[140px]"
                    />
                  </div>

                  {/* Accessible Error Feedback */}
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-[#FDF2F4] border border-[#E8C5CE] flex items-start gap-3 text-xs sm:text-sm font-sans text-[#7D2E42]"
                    >
                      <AlertCircle size={17} className="shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{errorMessage}</span>
                    </div>
                  )}

                  {/* Submit Action */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs font-sans text-[#6B5B66] font-light">
                      Protected by server-side validation and Cloudflare Email Service.
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#3A2B35] hover:bg-[#523C4B] disabled:opacity-60 disabled:cursor-not-allowed text-[#FDF7FA] text-xs font-sans font-semibold tracking-[0.14em] uppercase px-7 py-3.5 rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Subtle Secondary Utility Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-2 text-xs font-sans text-[#6E625D]">
              <span>Looking for instant shade matching?</span>
              <Link
                to="/shade-finder"
                className="text-[#2B211E] hover:text-[#85513f] font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Biomimetic Shade Finder</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
