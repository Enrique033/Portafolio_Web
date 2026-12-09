'use client';

import { useState } from 'react';
import Navbar from '@/components/home/Navbar';
import Hero from '@/components/home/Hero';
import PortfolioShowcase from '@/components/home/PortfolioShowcase';
import ServicesTabs from '@/components/home/ServicesTabs';
import ContactSection from '@/components/home/ContactSection';
import SiteFooter from '@/components/home/SiteFooter';
import WhatsAppFloating from '@/components/shared/WhatsAppFloating';

export default function HomePage() {
  const [selectedService, setSelectedService] = useState(null);

  const onSelectService = (service) => {
    setSelectedService(service);
    setTimeout(() => {
      const el = document.getElementById('contacto');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PortfolioShowcase />
        <ServicesTabs onSelectService={onSelectService} />
        <ContactSection initialService={selectedService} />
      </main>
      <SiteFooter />
      <WhatsAppFloating />
    </>
  );
}
