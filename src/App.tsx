import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { StylistsSection } from './components/StylistsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingAndContactSection } from './components/BookingAndContactSection';
import { Footer } from './components/Footer';
import { SALON_SERVICES } from './data/salonData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SALON_SERVICES[0].id);
  const [selectedStylist, setSelectedStylist] = useState<string>('First Available Master Stylist');

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceAndBook = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToSection('booking');
  };

  const handleSelectStylistAndBook = (stylistName: string) => {
    setSelectedStylist(stylistName);
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F4F1EA] flex flex-col">
      <Navbar onBookClick={() => scrollToSection('booking')} />

      <main className="flex-1">
        <HeroSection
          onBookClick={() => scrollToSection('booking')}
          onExploreServices={() => scrollToSection('services')}
        />

        <AboutSection />

        <ServicesSection
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectServiceAndBook}
        />

        <GallerySection />

        <StylistsSection
          selectedStylist={selectedStylist}
          onSelectStylist={handleSelectStylistAndBook}
        />

        <TestimonialsSection />

        <BookingAndContactSection
          selectedServiceId={selectedServiceId}
          selectedStylist={selectedStylist}
          onChangeService={setSelectedServiceId}
          onChangeStylist={setSelectedStylist}
        />
      </main>

      <Footer />
    </div>
  );
}
