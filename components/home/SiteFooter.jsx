'use client';

import { ArrowUpRight } from 'lucide-react';
import { Mail, MapPin, Phone, Instagram, Facebook, Linkedin, Check } from 'lucide-react';
import { AGENCY_NAME, CONTACT_EMAIL, WHATSAPP_DISPLAY, getFloatingWhatsAppMessage, getWhatsAppLink } from '@/data/portfolioData';

const YEAR = new Date().getFullYear();

const links = [
  { label: 'Proyectos destacados', href: '#portafolio' },
  { label: 'Soporte TI', href: '#soporte-ti?servicio=soporte-ti' },
  { label: 'Desarrollo web', href: '#servicios?servicio=desarrollo-web' },
  { label: 'Soluciones digitales', href: '#soluciones-digitales?servicio=soluciones-digitales' },
  { label: 'Contacto', href: '#contacto' },
];

// Solo proyectos reales: los 3 tipos de web con demo publicada en producción.
const projectLinks = [
  { label: 'Web informativa · Morada Estudio', href: 'https://morada-estudio.vercel.app/' },
  { label: 'Catálogo digital · Lumbre', href: 'https://lumbre-catalogo.vercel.app/' },
  { label: 'Tienda online · CUMBRE Tostaduría', href: 'https://cumbretostaduria.vercel.app/' },
];

export default function SiteFooter() {
  return (
    <footer id="footer" className="border-t border-slate-200/70 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-black text-white">
                W
              </span>
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                WENBYA
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Servicios tecnológicos para tu negocio: soporte informático, desarrollo web
              y soluciones digitales. Creamos, publicamos y mantenemos sitios que convierten.
            </p>
            <div className="mt-4 flex gap-2">
              <a href="https://instagram.com" aria-label="Instagram" className="rounded-xl border border-slate-200 p-2 text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600" target="_blank" rel="noopener noreferrer"><Instagram className="h-4 w-4" /></a>
              <a href="https://facebook.com" aria-label="Facebook" className="rounded-xl border border-slate-200 p-2 text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600" target="_blank" rel="noopener noreferrer"><Facebook className="h-4 w-4" /></a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="rounded-xl border border-slate-200 p-2 text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600" target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Navegación</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-slate-600 transition-colors hover:text-indigo-700">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Proyectos destacados */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Proyectos</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {projectLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-indigo-700"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-indigo-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Contacto</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-indigo-600" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                </svg>
                <a href={getWhatsAppLink(getFloatingWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-indigo-700">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-indigo-600" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-indigo-700">{CONTACT_EMAIL}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-indigo-600" /> Lima, Perú · Atención remota
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-indigo-600" /> Lun — Sáb · 9:00 — 20:00
              </li>
            </ul>
            <a
              href="#contacto"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-indigo-700"
            >
              Solicitar información
            </a>
          </div>
        </div>

        {/* Barra de confianza */}
        <div className="mt-12 rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-lg flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              { label: 'Diseño premium', icon: Check },
              { label: 'Entrega en tiempo récord', icon: Check },
              { label: 'Soporte post-entrega', icon: Check },
              { label: 'Web optimizada', icon: Check },
              { label: 'Atención en Perú y mundo', icon: Check },
            ].map(({ label, icon: Icon }) => (
              <span key={label} className="flex items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 text-emerald-500" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/70 pt-6 text-center text-xs text-slate-500">
          <p>© {YEAR} {AGENCY_NAME}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

