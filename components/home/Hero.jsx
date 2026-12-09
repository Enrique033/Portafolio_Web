'use client';

import { ArrowRight, ExternalLink } from 'lucide-react';

const HERO_STATS = [
  { label: '100% Diseño a medida', value: 'Diseño a medida' },
  { label: '3 Demos en producción', value: '3 Demos' },
  { label: '<24h Tiempo de respuesta', value: '<24h' },
  { label: '30 días Soporte post-entrega', value: '30 días' },
];

export default function Hero() {
  return (
    <section id="inicio" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl leading-[1.1]">
              Desarrollamos webs y herramientas digitales
              <br />
              <span className="text-cobalt">que impulsan tus ventas</span>
            </h1>
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base leading-relaxed text-slate">
              Soluciones a medida para emprendedores y empresas que necesitan
              una presencia digital profesional, sin complicaciones.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#contacto"
                className="rounded-lg bg-cobalt px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-cobalt-hover"
              >
                Cotizar proyecto <ArrowRight className="h-4 w-4 ml-1" />
              </a>
              <a
                href="#portafolio"
                className="rounded-lg border border-border bg-white px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-cobalt"
              >
                Ver demos en vivo
              </a>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <div className="relative grid grid-cols-2 gap-4">
              <div className="col-span-2 h-64 rounded-xl border border-border bg-white shadow-soft overflow-hidden relative">
                <div className="absolute inset-0 bg-smoke/50" />
                <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-slate shadow-sm">
                  Estudio Morada
                </span>
              </div>
              <div className="h-64 rounded-xl border border-border bg-white shadow-soft overflow-hidden relative">
                <div className="absolute inset-0 bg-smoke/50" />
                <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-slate shadow-sm">
                  Catálogo Lumbre
                </span>
              </div>
              <div className="h-64 rounded-xl border border-border bg-white shadow-soft overflow-hidden relative">
                <div className="absolute inset-0 bg-smoke/50" />
                <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-slate shadow-sm">
                  CUMBRE Tostaduría
                </span>
              </div>
              <div className="col-span-2 h-64 rounded-xl border border-border bg-white shadow-soft overflow-hidden relative">
                <div className="absolute inset-0 bg-smoke/50" />
                <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-slate shadow-sm">
                  Previsualización combinada
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de datos clave */}
        <div className="mt-16 border-t border-border pt-12">
          <div className="flex flex-wrap justify-center gap-8 text-center sm:justify-start">
            {HERO_STATS.map((s, i) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="text-2xl font-bold text-ink">{s.value}</span>
                {i < HERO_STATS.length - 1 && (
                  <span className="mx-1 h-4 w-px bg-border" />
                )}
                <span className="text-xs font-semibold uppercase tracking-wider text-slate">
                  {s.label.replace(s.value, '').trim()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
