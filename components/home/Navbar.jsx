'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'portafolio', label: 'Portafolio', href: '#portafolio' },
  { id: 'proceso', label: 'Proceso', href: '#proceso' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const navbarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.pageYOffset);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-cobalt/10 text-cobalt text-xs font-black tracking-tighter">
              W
            </span>
            <span className="text-sm font-extrabold tracking-tight text-ink uppercase tracking-wider">
              WENBYA
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={l.href}
                className="text-xs font-semibold uppercase tracking-widest text-slate transition-colors hover:text-cobalt"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="rounded-lg bg-cobalt px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-cobalt/90"
            >
              Cotizar proyecto
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-slate transition-colors hover:border-cobalt hover:text-cobalt lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div
          className={`fixed inset-0 z-[70] lg:hidden ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'} transition-opacity duration-300`}
        >
          <div className="absolute inset-0 bg-ink/20 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div
            className={`absolute right-0 top-0 flex h-full w-72 flex-col border-l border-line bg-paper p-6 shadow-lg transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-ink">Menú</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-ivory hover:text-ink"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-xs font-medium text-slate transition-colors hover:bg-ivory hover:text-cobalt"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto">
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="block text-center rounded-lg bg-cobalt px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-cobalt/90"
              >
                Cotizar proyecto
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}'use client';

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
        {/* Logo WENBYA */}
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt text-white text-xs font-black tracking-tighter">
            W
          </span>
          <span className="text-sm font-extrabold tracking-tight text-ink uppercase tracking-wider">
            WENBYA
          </span>
        </a>

        {/* Navegación centro */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-semibold uppercase tracking-widest text-slate transition-colors hover:text-cobalt"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Botón principal derecha */}
        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            className="rounded-lg bg-cobalt px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-cobalt/90"
          >
            Cotizar proyecto
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-slate transition-colors hover:border-cobalt hover:text-cobalt lg:hidden"
          >
            <Menu className="h-5 w-5 icon-unified" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Drawer móvil */}
      <div
        className={`fixed inset-0 z-[70] lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        } transition-opacity duration-300`}
      >
        <div className="absolute inset-0 bg-ink/20 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div className={`absolute right-0 top-0 flex h-full w-72 flex-col border-l border-line bg-paper p-6 shadow-lg transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="mb-8 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-ink">Menú</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-ivory hover:text-ink"
            >
              <X className="h-5 w-5 icon-unified" strokeWidth={1.75} />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-xs font-medium text-slate transition-colors hover:bg-ivory hover:text-cobalt"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto">
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="block text-center rounded-lg bg-cobalt px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-cobalt/90"
            >
              Cotizar proyecto
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
