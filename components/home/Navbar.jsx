'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { getFloatingWhatsAppMessage, getWhatsAppLink } from '@/data/portfolioData';

const SERVICE_LINKS = [
  { label: 'Soporte TI', href: '#soporte-ti', service: 'soporte-ti' },
  { label: 'Desarrollo web', href: '#servicios', service: 'desarrollo-web' },
  { label: 'Soluciones digitales', href: '#soluciones-digitales', service: 'soluciones-digitales' },
];

const LINKS = [
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-black text-white">
            W
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            WENBYA
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-1 ml-2">
            {SERVICE_LINKS.map((l) => (
              <a
                key={l.href}
                href={`${l.href}?servicio=${l.service}`}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={getWhatsAppLink(getFloatingWhatsAppMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-700 sm:inline-flex"
          >
            Cotiza ahora
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className={`fixed inset-0 z-[70] lg:hidden ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'} transition-opacity duration-300`}>
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div className={`absolute right-0 top-0 flex h-full w-72 flex-col border-l border-slate-200 bg-white p-5 shadow-lg transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">Menú</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 border-t border-slate-100 pt-3">
              {SERVICE_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={`${l.href}?servicio=${l.service}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700 block"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </nav>
          <div className="mt-auto">
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="block text-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700"
            >
              Cotiza tu web gratis
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
