import { motion } from 'motion/react';
import { SALON_IMAGES } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

const ATELIER_VALUES = [
  {
    index: '01.',
    title: 'Private Suite Consultation',
    description:
      'Every visit begins with an unhurried diagnostic in a daylight-calibrated private chair, evaluating facial geometry, hair porosity, and lifestyle cadence.',
  },
  {
    index: '02.',
    title: 'Botanical & Bond Chemistry',
    description:
      'We pair cold-pressed Mediterranean botanicals with amino-bond pigment formulations designed to leave hair measurably stronger after every ritual.',
  },
  {
    index: '03.',
    title: 'USA & UK Editorial Craft',
    description:
      'Rooted in London tailoring and New York editorial minimalism, our conceptual atelier delivers calm precision rather than rushed salon volume.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#0C0C0C] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Imagery */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] border border-[#D4AF37]/25 bg-[#121212] overflow-hidden">
              <ResilientImage
                src={SALON_IMAGES.spaNails}
                alt="Botanical hair elixir and luxury manicure ritual at THE ROYAL STUDIO"
                className="w-full h-full object-cover"
                fallbackTitle="Atelier Craftsmanship"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-[#E8E2D5]">
                <span className="tracking-[0.14em] uppercase">Botanical Sanctuary</span>
                <span className="text-[#D4AF37]">Demo Showcase</span>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium mb-3">
              About The Royal Studio
            </p>
            <h2
              className="font-display font-medium text-[#F4F1EA] leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
            >
              Quiet Luxury Designed Around Individual Radiance
            </h2>

            <p className="text-base text-[#C9C3B8] leading-relaxed mb-8 max-w-2xl">
              Conceived as an international showcase blending Mayfair architectural poise with Fifth
              Avenue editorial precision, THE ROYAL STUDIO presents a serene alternative to high-volume
              salons. Note that this website is a design demonstration—all rates, profiles, and
              booking confirmations are illustrative samples.
            </p>

            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {ATELIER_VALUES.map((item) => (
                <div key={item.index} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <div className="sm:col-span-4 flex items-baseline gap-2.5">
                    <span className="font-display text-lg text-[#D4AF37] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="font-display text-xl text-[#F4F1EA] font-medium">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm text-[#A39E93] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
