import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SALON_IMAGES } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

const HERO_PILLARS = [
  { num: '01', title: 'Bespoke Hair Architecture', detail: 'Precision dry & wet tailoring' },
  { num: '02', title: 'Dimensional Colour Atelier', detail: 'Hand-painted balayage & gloss' },
  { num: '03', title: 'Bridal & Editorial Couture', detail: 'Luminous camera-ready finishes' },
  { num: '04', title: 'Restorative Spa & Nails', detail: 'Botanical rituals & gold-foil care' },
];

export function HeroSection({ onBookClick, onExploreServices }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-10 md:pt-32 md:pb-12 overflow-hidden bg-[#080808]"
    >
      {/* Full-Screen Cinematic Salon Backdrop */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={SALON_IMAGES.heroInterior}
          alt="THE ROYAL STUDIO luxury black marble and gold salon interior"
          className="w-full h-full object-cover object-center scale-[1.01]"
          fallbackTitle="THE ROYAL STUDIO"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-[#080808]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/50 to-transparent"
        />
      </div>

      {/* Main Hero Copy Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto py-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#D4AF37] font-medium mb-5">
            Demonstration Showcase · London & New York Editorial Concept
          </p>

          <h1
            className="font-display font-medium text-[#F4F1EA] tracking-[0.03em] leading-[1.06] mb-6"
            style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4.35rem)' }}
          >
            YOUR BEAUTY. YOUR CONFIDENCE. OUR ART.
          </h1>

          <p className="text-base sm:text-lg text-[#D6D1C7] max-w-2xl leading-relaxed mb-9">
            An international sanctuary of architectural hair styling, bespoke tonal colour,
            bridal radiance, and restorative botanical rituals—presented as a curated digital
            demonstration experience.
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#080808] hover:bg-[#E3C15A] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Book Demo Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center px-6 py-3.5 text-xs sm:text-sm font-medium tracking-[0.12em] uppercase text-[#F4F1EA] border border-[#D4AF37]/45 hover:border-[#D4AF37] hover:text-[#D4AF37] bg-[#080808]/50 backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Explore Services
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom 4-Column Editorial Strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 border-t border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_PILLARS.map((pillar) => (
            <div key={pillar.num} className="flex items-start gap-3.5">
              <span className="font-display text-lg text-[#D4AF37] tabular-nums leading-none mt-0.5">
                {pillar.num}
              </span>
              <div>
                <p className="text-sm font-medium text-[#F4F1EA]">{pillar.title}</p>
                <p className="text-xs text-[#A39E93] mt-0.5">{pillar.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
