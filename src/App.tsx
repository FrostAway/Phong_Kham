/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArticlesSection } from './components/ArticlesSection';
import { ContactSection } from './components/ContactSection';
import { DoctorsSection } from './components/DoctorsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialStatsSection } from './components/TestimonialStatsSection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);

  const scrollToBooking = useCallback(() => {
    const contactEl = document.getElementById('lien-he');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setFocusTrigger((prev) => prev + 1);
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <div className="min-h-screen bg-white text-[#121B3A]">
      <Header onBookClick={scrollToBooking} />
      <main>
        <HeroSection onBookClick={scrollToBooking} />
        <AboutSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <FaqSection />
        <WhyChooseSection />
        <DoctorsSection onBookClick={scrollToBooking} />
        <TestimonialStatsSection />
        <ArticlesSection onBookClick={scrollToBooking} />
        <ContactSection
          preselectedService={preselectedService}
          focusTrigger={focusTrigger}
        />
      </main>
      <Footer />
    </div>
  );
}
