'use client';

import { ArrowUpRight } from 'lucide-react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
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
    <footer id="footer" className="border-t border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4 lg:grid-cols-4 border-t pt-8">
          {/* Col 1: Marca */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt text-white text-xs font-black tracking-tighter">
                W
              </span>
              <span className="text-sm font-extrabold tracking-tight text-ink uppercase tracking-wider">
                WENBYA
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate max-w-xs">
              Desarrollo web, soluciones digitales y soporte TI remoto para
              emprendedores y empresas en Perú.
            </p>
          </div>

          {/* Col 2: Servicios */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate mb-6">Servicios</h4>
            <ul className="space-y-4 text-sm">
              {SERVICE_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-slate transition-colors hover:text-cobalt">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Demos */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate mb-6">Demos en vivo</h4>
            <ul className="space-y-4 text-sm">
              {DEMO_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-slate transition-colors hover:text-cobalt"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-cobalt icon-unified" strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contacto */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate mb-6">Contacto</h4>
            <ul className="space-y-4 text-sm text-slate">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt">
                  <span className="text-[9px]">●</span>
                </span>
                <a href={getWhatsAppLink(getFloatingWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cobalt">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt">
                  <span className="text-[9px]">@</span>
                </span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-cobalt">{CONTACT_EMAIL}</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt">
                  <span className="text-[9px]">●</span>
                </span>
                Lima, Perú · Atención remota
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt">
                  <span className="text-[9px]">⌚</span>
                </span>
                Lun — Sáb · 9:00 — 20:00
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8 text-center text-[10px] text-slate">
          <p>© {YEAR} {AGENCY_NAME}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
