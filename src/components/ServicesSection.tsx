import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { CurrencyCode, SALON_SERVICES, SalonService } from '../data/salonData';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

type CategoryFilter = 'All' | SalonService['category'];

const CATEGORIES: CategoryFilter[] = ['All', 'Hair & Color', 'Bridal & Skin', 'Spa & Nails'];

export function ServicesSection({ selectedServiceId, onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const filteredServices =
    activeCategory === 'All'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((service) => service.category === activeCategory);

  const formatDemoPrice = (service: SalonService) => {
    return currency === 'USD' ? `$${service.demoPriceUsd}` : `£${service.demoPriceGbp}`;
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#080808] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium mb-3">
              Signature Services · Sample Rate Card
            </p>
            <h2
              className="font-display font-medium text-[#F4F1EA] leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3.15rem)' }}
            >
              Curated Treatments & Demo Pricing
            </h2>
            <p className="text-sm sm:text-base text-[#A39E93] mt-3 leading-relaxed">
              Every listed rate below is a sample demonstration price for illustrative purposes
              only. Select any treatment to pre-fill the demonstration appointment form.
            </p>
          </div>

          {/* Filter & Currency Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Category Segmented Filter */}
            <div
              role="group"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#121212] border border-white/10"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#080808]'
                        : 'text-[#C9C3B8] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {category === 'All' ? 'All Services' : category}
                  </button>
                );
              })}
            </div>

            {/* USD / GBP International Toggle */}
            <div
              role="group"
              aria-label="Select demo currency"
              className="inline-flex items-center p-1 bg-[#121212] border border-white/10 self-start sm:self-auto"
            >
              {(['USD', 'GBP'] as CurrencyCode[]).map((code) => {
                const isActive = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-3 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#1F1D17] text-[#D4AF37] border border-[#D4AF37]/40'
                        : 'text-[#A39E93] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {code === 'USD' ? 'USA · $' : 'UK · £'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isSelected = selectedServiceId === service.id;
            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between p-7 bg-[#111111] border transition-colors duration-200 ${
                  isSelected
                    ? 'border-[#D4AF37]'
                    : 'border-white/10 hover:border-[#D4AF37]/45'
                }`}
              >
                <div>
                  {/* Unboxed Metadata Line */}
                  <div className="flex items-center justify-between gap-4 text-xs text-[#A39E93] mb-4">
                    <span className="tabular-nums">
                      {service.index} · {service.category}
                    </span>
                    <span className="tabular-nums">{service.duration}</span>
                  </div>

                  {/* Service Name & Demo Price */}
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/10 mb-5">
                    <h3 className="font-display text-2xl font-medium text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                      {service.name}
                    </h3>
                    <div className="text-right shrink-0">
                      <span className="block text-[11px] tracking-[0.12em] uppercase text-[#D4AF37]">
                        Demo Price
                      </span>
                      <span className="font-display text-2xl font-semibold text-[#F4F1EA] tabular-nums">
                        {formatDemoPrice(service)}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#C9C3B8] leading-relaxed mb-6">{service.summary}</p>

                  <ul className="space-y-2.5 mb-8">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs text-[#A39E93]"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold tracking-[0.12em] uppercase border transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#080808] border-[#D4AF37]'
                      : 'bg-transparent text-[#F4F1EA] border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                  }`}
                >
                  <span>{isSelected ? 'Selected in Booking Form' : 'Book This Service'}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
