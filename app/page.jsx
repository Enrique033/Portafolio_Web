'use client';

import Navbar from '@/components/home/Navbar';
import Hero from '@/components/home/Hero';
import PortfolioShowcase from '@/components/home/PortfolioShowcase';
import ServicesTabs from '@/components/home/ServicesTabs';
import ContactSection from '@/components/home/ContactSection';
import SiteFooter from '@/components/home/SiteFooter';
import WhatsAppFloating from '@/components/shared/WhatsAppFloating';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PortfolioShowcase />
        <ServicesTabs />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFloating />
    </>
  );
}
