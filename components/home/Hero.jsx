'use client';

import { ArrowRight, Zap } from 'lucide-react';
import { heroMetrics } from '@/data/portfolioData';
import Icon from '@/components/shared/Icon';

export default function Hero() {
  return (
    <section id="inicio" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-6xl"
          >
            Creamos webs que{' '}
            <span className="text-indigo-600">
              convierten visitas en clientes
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Desarrollamos soluciones digitales para transformar tu negocio.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#portafolio"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Ver proyectos <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-500 hover:bg-indigo-50"
            >
              <Zap className="h-4 w-4 text-indigo-600" /> Cotizar proyecto
            </a>
          </div>
        </div>

        {/* Métricas estáticas, sin animación */ }
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 border-t border-slate-200 pt-12">
          {heroMetrics.map((m) => (
            <div key={m.label} className="text-center">
              <p className="text-2xl font-bold tabular-nums text-slate-900">{m.value}</p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
