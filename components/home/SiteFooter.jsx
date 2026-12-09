'use client';

import { ArrowUpRight } from 'lucide-react';
import { Instagram, Facebook, Linkedin, Mail, MapPin } from 'lucide-react';
import { AGENCY_NAME, CONTACT_EMAIL, WHATSAPP_DISPLAY, getFloatingWhatsAppMessage, getWhatsAppLink } from '@/data/portfolioData';

const YEAR = new Date().getFullYear();

const SERVICE_LINKS = [
  { label: 'Desarrollo Web', href: '#servicios?tab=web' },
  { label: 'Soluciones Digitales', href: '#servicios?tab=digital' },
  { label: 'Soporte TI Remoto', href: '#servicios?tab=soporte' },
];

const DEMO_LINKS = [
  { label: 'Estudio Morada', href: 'https://morada-estudio.vercel.app/' },
  { label: 'Catálogo Lumbre', href: 'https://lumbre-catalogo.vercel.app/' },
  { label: 'CUMBRE Tostaduría', href: 'https://cumbretostaduria.vercel.app/' },
];

export default function SiteFooter() {
  return (
    <footer id="footer" className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4 lg:grid-cols-4 border-t pt-8">
          {/* Col 1: Marca */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt text-white text-sm font-black">
                W
              </span>
              <span className="text-base font-extrabold tracking-tight text-ink">
                WENBYA
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate max-w-xs">
              Desarrollo web, soluciones digitales y soporte TI remoto para
              emprendedores y empresas en Perú.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="https://instagram.com" aria-label="Instagram" className="rounded-lg border border-border p-2 text-slate transition-colors hover:border-cobalt hover:text-cobalt" target="_blank" rel="noopener noreferrer"><Instagram className="h-4 w-4" /></a>
              <a href="https://facebook.com" aria-label="Facebook" className="rounded-lg border border-border p-2 text-slate transition-colors hover:border-cobalt hover:text-cobalt" target="_blank" rel="noopener noreferrer"><Facebook className="h-4 w-4" /></a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="rounded-lg border border-border p-2 text-slate transition-colors hover:border-cobalt hover:text-cobalt" target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Col 2: Servicios */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate mb-5">Servicios</h4>
            <ul className="space-y-3 text-sm">
              {SERVICE_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-slate transition-colors hover:text-cobalt">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Demos */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate mb-5">Demos en vivo</h4>
            <ul className="space-y-3 text-sm">
              {DEMO_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-slate transition-colors hover:text-cobalt"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-cobalt" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contacto */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate mb-5">Contacto</h4>
            <ul className="space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-cobalt mt-0.5" fill="currentColor" aria-hidden="true"><path d="M20.544 14.889a8.87 8.87 0 0 0-1.646-.906c-2.167-1.424-3.42-3.63-3.42-5.928 0-1.632.996-3.076 2.438-3.96.967-.593 1.435-1.485 1.435-2.47 0-1.37-.968-2.487-2.17-2.737a3.37 3.37 0 0 0-2.591-.668c-.818 0-1.58.262-2.17.722a8.6 8.6 0 0 0-1.834-1.134C10.678.973 9.108.53 7.485.53c-1.07 0-2.117.24-3.088.676a13.2 13.2 0 0 0-2.24 1.055C1.44 2.273.807 2.949.417 3.875c-.39.927-.466 1.94-.22 2.895.27 1.047.886 2.044 1.787 2.815.471.404.843.607 1.293.792C2.03 8.31 2 8.951 2 9.6c0 .821.231 1.584.621 2.263.338.587.962 1.195 1.849 1.696a9.8 9.8 0 0 1 2.488-1.721c-.236.636-.372 1.328-.372 2.054 0 .836.21 1.625.583 2.326.487.917 1.322 1.658 2.437 2.112a13.6 13.6 0 0 0 2.802.942c.866.233 1.757.351 2.661.351.923 0 1.83-.123 2.72-.365q1.32-.36 2.538-.956a8.8 8.8 0 0 0 1.997 1.273c.468.236.986.408 1.527.521a10 10 0 0 0 1.544.113c.735 0 1.463-.085 2.18-.243.842-.188 1.668-.496 2.454-.917a11.4 11.4 0 0 0 1.753-.809c.745-.414 1.418-.944 1.984-1.58.875-.982 1.52-2.15 1.815-3.43.35-1.527.24-3.14-.318-4.662M2 9.6c0-.352.044-.685.124-1.005q.12-.482.34-.936c.242-.5.612-.955 1.062-1.342a10 10 0 0 1 1.395-1.034c.7-.41 1.482-.706 2.313-.871a20 20 0 0 1 1.607-.125c.633 0 1.253.04 1.853.116a9 9 0 0 1 1.425.256c.724.168 1.41.425 2.041.758.875.46 1.67 1.043 2.347 1.724l1.152 1.152a11.7 11.7 0 0 0-1.646-.906c-2.167-1.424-3.42-3.63-3.42-5.928 0-1.632.996-3.076 2.438-3.96.967-.593 1.435-1.485 1.435-2.47 0-1.37-.968-2.487-2.17-2.737a3.37 3.37 0 0 0-2.591-.668c-.818 0-1.58.262-2.17.722a8.6 8.6 0 0 0-1.834-1.134C10.678.973 9.108.53 7.485.53c-1.07 0-2.117.24-3.088.676a13.2 13.2 0 0 0-2.24 1.055C1.44 2.273.807 2.949.417 3.875c-.39.927-.466 1.94-.22 2.895.27 1.047.886 2.044 1.787 2.815.471.404.843.607 1.293.792C2.03 8.31 2 8.951 2 9.6z" /></svg>
                <a href={getWhatsAppLink(getFloatingWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cobalt">{WHATSAPP_DISPLAY}</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-cobalt mt-0.5" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-cobalt">{CONTACT_EMAIL}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-cobalt mt-0.5" /> Lima, Perú · Atención remota
              </li>
              <li className="flex items-start gap-2">
                <PhoneIcon className="h-4 w-4 text-cobalt mt-0.5" /> Lun — Sáb · 9:00 — 20:00
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-[11px] text-slate">
          <p>© {YEAR} {AGENCY_NAME}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 011.168 0L9.692 12H20a2 2 0 012 2v1a2 2 0 01-2.112 1.912L17.498 17H4a2 2 0 01-2-2V5z" />
    </svg>
  );
}
