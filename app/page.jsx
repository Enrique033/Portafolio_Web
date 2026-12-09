'use client';

import Navbar from '@/components/home/Navbar';
import Hero from '@/components/home/Hero';
import PortfolioShowcase from '@/components/home/PortfolioShowcase';
import ServicesPricing from '@/components/home/ServicesPricing';
import ProcessSteps from '@/components/home/ProcessSteps';
import SoporteTISection from '@/components/home/SoporteTISection';
import SolucionesDigitalesSection from '@/components/home/SolucionesDigitalesSection';
import ContactForm from '@/components/home/ContactForm';
import SiteFooter from '@/components/home/SiteFooter';
import WhatsAppFloating from '@/components/shared/WhatsAppFloating';
import { ACCENT_THEMES } from '@/data/themeConfig';

function ContactSection() {
  return (
    <section id="contacto" className="relative scroll-mt-24 py-20 sm:py-28 border-t border-slate-200 bg-white overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="lg:sticky lg:top-24">
            <span className="inline-flex items-center rounded-full border border-indigo-600/20 bg-indigo-600/5 px-3 py-1 text-xs font-bold text-indigo-700">
              Empieza hoy
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Hablemos de tu <span className="text-indigo-600">proyecto</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Cuéntanos qué necesitas y te contactaremos para una cotización
              personalizada. Sin compromisos.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                'Respuesta garantizada en menos de 24 h',
                'Cotización personalizada sin compromiso',
                'Atención para emprendedores y negocios',
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-xs text-indigo-600">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <ContactForm accent={ACCENT_THEMES.indigo} />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PortfolioShowcase />
        <ServicesPricing />
        <ProcessSteps />
        <SoporteTISection />
        <SolucionesDigitalesSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFloating />
    </>
  );
}
