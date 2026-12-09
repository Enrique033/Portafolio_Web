'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
];

function MagneticLink({ href, children }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 16 });
  const y = useSpring(rawY, { stiffness: 180, damping: 16 });

  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
    rawY.set((event.clientY - bounds.top - bounds.height / 2) * 0.12);
  };

  const resetPosition = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      className="hidden sm:block"
    >
      <Link
        href={href}
        className="inline-flex min-h-11 items-center gap-3 rounded-full border border-cobalt/50 px-5 text-[10px] font-bold uppercase tracking-[0.16em] text-cobalt transition-colors hover:bg-cobalt hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
      >
        {children}
        <span aria-hidden="true">↗</span>
      </Link>
    </motion.div>
  );
}

export default function Navbar() {
  const [active, setActive] = useState('inicio');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const closeMenu = (href) => {
    setActive(href.slice(1));
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="glass-nav mx-auto flex h-14 max-w-[90rem] items-center justify-between rounded-full px-4 sm:h-16 sm:px-7">
        <Link
          href="#inicio"
          onClick={() => closeMenu('#inicio')}
          className="group flex items-center gap-2.5"
          aria-label="WENBYA, ir al inicio"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt text-sm font-black text-black">
            W
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink">
            WENBYA<span className="text-cobalt">®</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => closeMenu(link.href)}
              className={`relative isolate rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                active === link.href.slice(1)
                  ? 'text-ink'
                  : 'text-slate hover:text-ink'
              }`}
            >
              {active === link.href.slice(1) && (
                <motion.span
                  layoutId="active-nav-indicator"
                  className="absolute inset-0 z-0 rounded-full bg-white/[0.07]"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <MagneticLink href="#contacto">Cotizar proyecto</MagneticLink>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ink transition-colors hover:border-cobalt hover:text-cobalt md:hidden"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0 round 1.5rem)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0 round 1.5rem)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0 round 1.5rem)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-3 top-[4.75rem] z-40 flex flex-col justify-between border border-white/10 bg-[#0a0a0a]/95 p-7 backdrop-blur-2xl md:hidden"
          >
            <nav className="mt-8 flex flex-col" aria-label="Navegación móvil">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => closeMenu(link.href)}
                    className="flex items-center justify-between border-b border-white/10 py-5 text-3xl font-semibold tracking-tight text-ink"
                  >
                    {link.label}
                    <span className="text-base text-cobalt" aria-hidden="true">↗</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate">
              Diseño y tecnología con intención · Lima, Perú
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
