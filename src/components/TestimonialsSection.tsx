import { Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/salonData';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-24 bg-[#0C0C0C] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium mb-3">
              Sample Testimonials · Demonstration Only
            </p>
            <h2
              className="font-display font-medium text-[#F4F1EA] leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3.1rem)' }}
            >
              Illustrative Client Impressions
            </h2>
          </div>
          <p className="text-xs text-[#A39E93] max-w-sm">
            The excerpts below are fictional sample testimonials created solely to demonstrate
            editorial layout and typography.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between p-7 bg-[#121212] border border-white/10"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <Quote className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  <span className="text-[11px] tracking-[0.14em] uppercase text-[#A39E93]">
                    Sample Review
                  </span>
                </div>

                <blockquote className="font-display text-xl sm:text-[22px] text-[#F4F1EA] leading-relaxed mb-6">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-white/10">
                <p className="text-sm font-medium text-[#F4F1EA]">{item.clientName}</p>
                <p className="text-xs text-[#A39E93] mt-0.5">
                  {item.conceptCity} · {item.service}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
