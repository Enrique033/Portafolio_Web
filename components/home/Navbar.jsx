'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-nav">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt text-white text-sm font-black">
            W
          </span>
          <span className="text-base font-extrabold tracking-tight text-ink">
            WENBYA
          </span>
        </a>

        {/* Enlaces centro */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate transition-colors hover:text-cobalt"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Botón primario */}
        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            className="rounded-lg bg-cobalt px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-cobalt-hover"
          >
            Cotizar proyecto
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-slate transition-colors hover:border-cobalt hover:text-cobalt lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Drawer móvil */}
      <div
        className={`fixed inset-0 z-[70] lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        } transition-opacity duration-300`}
      >
        <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div className={`absolute right-0 top-0 flex h-full w-72 flex-col border-l border-border bg-white p-5 shadow-lg transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm font-bold text-ink">Menú</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-smoke hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-smoke hover:text-cobalt"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto">
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="block text-center rounded-lg bg-cobalt px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-cobalt-hover"
            >
              Cotizar proyecto
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
