import { useState } from 'react';
import { Globe, Instagram, Youtube, Share2, X } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Stylists', href: '#stylists' },
  { label: 'Book & Contact', href: '#booking' },
];

const SOCIAL_CHANNELS = [
  { id: 'instagram', label: 'Instagram', handle: '@theroyalstudio.demo', icon: Instagram },
  { id: 'youtube', label: 'YouTube', handle: 'The Royal Studio Film (Demo)', icon: Youtube },
  { id: 'editorial', label: 'Journal', handle: 'Royal Atelier Editorial (Demo)', icon: Globe },
  { id: 'share', label: 'Pinterest', handle: 'Royal Lookbook Archive (Demo)', icon: Share2 },
];

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleScrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-[#D4AF37]/20 py-14 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand & Demonstration Disclaimer */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo('#hero');
              }}
              className="inline-block font-display text-2xl font-semibold tracking-[0.14em] text-[#F4F1EA] hover:text-[#D4AF37] transition-colors"
            >
              THE ROYAL STUDIO
            </a>
            <p className="text-xs sm:text-sm text-[#A39E93] leading-relaxed max-w-md">
              Demonstration Website Only — Created as a luxury international USA/UK beauty salon
              concept showcase. All addresses, telephone numbers, rates, stylist biographies, and
              testimonials are illustrative samples.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37] mb-4">
              Atelier Sections
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo(link.href);
                    }}
                    className="text-sm text-[#C9C3B8] hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37] mb-4">
              Demo Social Channels
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {SOCIAL_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    aria-label={`${channel.label} demonstration link`}
                    onClick={() =>
                      setSocialNotice(
                        `${channel.label} (${channel.handle}) is a demonstration placeholder—no external real salon profile exists.`
                      )
                    }
                    className="w-10 h-10 border border-white/15 bg-[#0F0F0F] text-[#D6D1C7] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {socialNotice && (
              <div
                role="status"
                className="mt-4 p-3 bg-[#12110E] border border-[#D4AF37]/35 text-xs text-[#D6D1C7] flex items-start justify-between gap-2"
              >
                <span>{socialNotice}</span>
                <button
                  type="button"
                  aria-label="Dismiss social notice"
                  onClick={() => setSocialNotice(null)}
                  className="text-[#A39E93] hover:text-[#F4F1EA] shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7F796D]">
          <p>© {new Date().getFullYear()} THE ROYAL STUDIO · Concept Demonstration Showcase</p>
          <p>Sample Pricing & Contact Information · No Real Bookings Transmitted</p>
        </div>
      </div>
    </footer>
  );
}
