'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import { packages } from '@/data/portfolioData';

export default function ServicesPricing() {
  return (
    <section id="servicios" className="py-20 sm:py-28 bg-slate-50">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-indigo-600/20 bg-indigo-600/5 px-3 py-1 text-xs font-bold text-indigo-700">
            Desarrollo web
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Tipos de páginas web que<span className="text-indigo-600"> desarrollamos</span>
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Tres tipos de sitios según tu negocio: informativa, catálogo digital
            y tienda online.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {packages.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
              <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100">
                {p.tag}
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900">{p.name}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.description}</p>

              <ul className="mt-6 space-y-3">
                {p.features.slice(0, 6).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" /> {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-slate-200">
                <a
                  href="#contacto"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-500 hover:bg-indigo-50"
                >
                  Solicitar una página web
                </a>
                {p.demo && (
                  <a
                    href={p.demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700"
                  >
                    Ver demo <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
