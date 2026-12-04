import { ArrowUpRight } from 'lucide-react';
import { PRINCIPAL_DIRECTORS, SENIOR_SPECIALISTS } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface StylistsSectionProps {
  selectedStylist: string;
  onSelectStylist: (stylistName: string) => void;
}

export function StylistsSection({ selectedStylist, onSelectStylist }: StylistsSectionProps) {
  return (
    <section id="stylists" className="py-20 md:py-28 bg-[#080808] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium mb-3">
            Master Artisans · Demonstration Profiles
          </p>
          <h2
            className="font-display font-medium text-[#F4F1EA] leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3.15rem)' }}
          >
            International Creative Direction
          </h2>
          <p className="text-sm sm:text-base text-[#A39E93] mt-3 leading-relaxed">
            Illustrative stylist dossiers modeled after London and New York editorial teams.
            Select any artist to request them in the demonstration booking form.
          </p>
        </div>

        {/* 2-Column Principal Directors Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {PRINCIPAL_DIRECTORS.map((director) => {
            const isSelected = selectedStylist === director.name;
            return (
              <article
                key={director.id}
                className={`grid grid-cols-1 sm:grid-cols-12 bg-[#111111] border transition-colors ${
                  isSelected
                    ? 'border-[#D4AF37]'
                    : 'border-white/10 hover:border-[#D4AF37]/45'
                }`}
              >
                <div className="sm:col-span-5 relative min-h-[300px] sm:min-h-full bg-[#161616] overflow-hidden">
                  <ResilientImage
                    src={director.image}
                    alt={director.alt}
                    objectPosition="center top"
                    fallbackTitle={director.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#D4AF37] mb-1">
                      {director.role}
                    </p>
                    <h3 className="font-display text-3xl text-[#F4F1EA] font-medium mb-2">
                      {director.name}
                    </h3>
                    <p className="text-xs text-[#A39E93] mb-4">
                      {director.origins} · {director.experience}
                    </p>

                    <p className="text-sm text-[#C9C3B8] leading-relaxed mb-5">
                      {director.bio}
                    </p>

                    <div className="pt-4 border-t border-white/10 mb-6">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#A39E93] mb-1.5">
                        Specialties
                      </p>
                      <p className="text-xs text-[#F4F1EA]">
                        {director.specialties.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectStylist(director.name)}
                    className={`inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold tracking-[0.12em] uppercase border transition-colors ${
                      isSelected
                        ? 'bg-[#D4AF37] text-[#080808] border-[#D4AF37]'
                        : 'bg-transparent text-[#F4F1EA] border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                    }`}
                  >
                    <span>
                      {isSelected ? 'Selected for Demo Booking' : `Book with ${director.name}`}
                    </span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* 3-Column Senior Specialists Dossier Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SENIOR_SPECIALISTS.map((specialist) => {
            const isSelected = selectedStylist === specialist.name;
            return (
              <article
                key={specialist.id}
                className={`p-6 bg-[#111111] border flex flex-col justify-between transition-colors ${
                  isSelected
                    ? 'border-[#D4AF37]'
                    : 'border-white/10 hover:border-[#D4AF37]/45'
                }`}
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 shrink-0 border border-[#D4AF37]/40 bg-[#181611] flex items-center justify-center font-display text-lg text-[#D4AF37]"
                    >
                      {specialist.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl text-[#F4F1EA] font-medium leading-tight">
                        {specialist.name}
                      </h3>
                      <p className="text-xs text-[#D4AF37] mt-0.5">{specialist.role}</p>
                    </div>
                  </div>

                  <p className="text-xs text-[#A39E93] mb-3">
                    {specialist.specialty} · {specialist.origins}
                  </p>
                  <p className="text-sm text-[#C9C3B8] leading-relaxed mb-6">
                    {specialist.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStylist(specialist.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold tracking-[0.12em] uppercase border transition-colors ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#080808] border-[#D4AF37]'
                      : 'bg-transparent text-[#F4F1EA] border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                  }`}
                >
                  <span>
                    {isSelected ? 'Selected Stylist' : `Select ${specialist.name.split(' ')[0]}`}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
