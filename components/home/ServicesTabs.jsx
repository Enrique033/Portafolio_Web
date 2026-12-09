'use client';

import { useState } from 'react';
import { packages } from "@/data/portfolioData";
import { solucionesDigitalesServices } from "@/data/portfolioData";
import { soporteTIServices } from "@/data/portfolioData";
import Icon from "@/components/shared/Icon";

const TABS = [
  { id: 'web', label: 'Desarrollo Web' },
  { id: 'digital', label: 'Soluciones Digitales' },
  { id: 'soporte', label: 'Soporte TI Remoto' },
];

export default function ServicesTabs({ onSelectService }) {
  const [activeTab, setActiveTab] = useState('web');

  const selectService = (service) => {
    setActiveTab('web');
    if (onSelectService) onSelectService(service);
  };

  return (
    <section
      id="servicios"
      className="py-24 border-y border-border/20 bg-black/80"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">
              Servicios
            </h2>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Elige la solución que tu negocio necesita.
            </p>
          </div>
        </div>

        {/* Pestañas */}
        <div className="mb-8 flex items-center gap-1 border-b border-border/20 pb-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`-mb-px border-b-2 py-2 px-0 text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === tab.id
                  ? 'border-cobalt text-cobalt'
                  : 'border-transparent text-slate-300 hover:text-cobalt'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>'use client';

import { useState } from 'react';
import { packages } from '@/data/portfolioData';
import { solucionesDigitalesServices } from '@/data/portfolioData';
import { soporteTIServices } from '@/data/portfolioData';
import Icon from '@/components/shared/Icon';

const TABS = [
  { id: 'web', label: 'Desarrollo Web' },
  { id: 'digital', label: 'Soluciones Digitales' },
  { id: 'soporte', label: 'Soporte TI Remoto' },
];

export default function ServicesTabs({ onSelectService }) {
  const [activeTab, setActiveTab] = useState('web');

  const selectService = (service) => {
    setActiveTab('web');
    if (onSelectService) onSelectService(service);
  };

  return (
    <section id="servicios" className="py-24 border-t border-line bg-ivory">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">
              Servicios
            </h2>
            <p className="mt-4 text-sm text-slate leading-relaxed">
              Elige la solución que tu negocio necesita.
            </p>
          </div>
        </div>

        {/* Pestañas - sin badges */}
        <div className="flex items-center gap-1 border-b border-line mb-16">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`-mb-px border-b-2 py-5 px-0 text-xs font-bold uppercase tracking-widest transition-colors ${
                activeTab === tab.id
                  ? 'border-cobalt text-cobalt'
                  : 'border-transparent text-slate hover:text-cobalt'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div>
          {/* PESTAÑA 1: Desarrollo Web */}
          {activeTab === 'web' && (
            <div className="grid gap-10 lg:grid-cols-3">
              {packages.map((p) => (
                <div
                  key={p.id}
                  className="rounded-lg border border-line bg-white p-8 shadow-soft transition-all hover:border-cobalt hover:shadow-lift"
                >
                  {p.tag && (
                    <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-slate">
                      {p.tag}
                    </p>
                  )}
                  <h3 className="text-base font-bold text-ink mb-3">{p.name}</h3>
                  <p className="text-sm text-slate leading-relaxed mb-6">
                    {p.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {p.features.slice(0, 5).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-slate leading-relaxed">
                        <span className="mt-0.5 h-3 w-3 shrink-0 text-cobalt">•</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => selectService(p.name)}
                    className="w-full rounded-lg border border-cobalt bg-cobalt px-4 py-3 text-xs font-bold text-white uppercase tracking-wider transition-colors hover:bg-cobalt/90"
                  >
                    Cotizar este plan
                  </button>
                  {p.demo && (
                    <a
                      href={p.demo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 block text-center text-xs font-semibold text-cobalt uppercase tracking-wider hover:underline"
                    >
                      Ver demo
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* PESTAÑA 2: Soluciones Digitales */}
          {activeTab === 'digital' && (
            <div className="grid gap-10 lg:grid-cols-3">
              {solucionesDigitalesServices.map((s) => (
                <div key={s.id} className="rounded-lg border border-line bg-white p-8 shadow-soft transition-all hover:border-cobalt hover:shadow-lift">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt mb-6">
                    <Icon name={s.icon} className="h-5 w-5 icon-unified" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-base font-bold text-ink mb-3">{s.name}</h3>
                  <p className="text-sm text-slate leading-relaxed mb-6">
                    {s.description}
                  </p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {s.details.slice(0, 5).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-slate leading-relaxed">
                        <span className="mt-0.5 h-3 w-3 shrink-0 text-cobalt">•</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate mb-3">
                    Cotización personalizada
                  </p>
                  <button
                    type="button"
                    onClick={() => selectService(s.name)}
                    className="w-full rounded-lg border border-cobalt bg-cobalt px-4 py-3 text-xs font-bold text-white uppercase tracking-wider transition-colors hover:bg-cobalt/90"
                  >
                    Solicitar cotización
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* PESTAÑA 3: Soporte TI Remoto */}
          {activeTab === 'soporte' && (
            <>
              <p className="text-sm text-slate leading-relaxed max-w-lg mb-14">
                Atención informática remota por AnyDesk. Resolvemos problemas de
                software, instalaciones y configuraciones sin desplazar tu equipo.
              </p>
              <div className="grid gap-8 lg:grid-cols-3">
                {soporteTIServices.map((s) => (
                  <div key={s.id} className="rounded-lg border border-line bg-white p-8 shadow-soft transition-all hover:border-cobalt hover:shadow-lift">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt mb-6">
                      <Icon name={s.icon} className="h-5 w-5 icon-unified" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-base font-bold text-ink mb-3">{s.name}</h3>
                    <p className="text-sm text-slate leading-relaxed mb-6">
                      {s.description}
                    </p>
                    <div className="mb-6">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold bg-cobalt/10 text-cobalt border border-cobalt/20`}>
                        {s.priceLabel}
                      </span>
                    </div>
                    <ul className="space-y-2 mb-8">
                      {s.details.slice(0, 3).map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-slate leading-relaxed">
                          <span className="mt-0.5 h-3 w-3 shrink-0 text-cobalt">•</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    {s.note && (
                      <div className="mb-6 pt-4 border-t border-line/50">
                        <p className="text-[10px] text-slate leading-relaxed">
                          {s.note}
                        </p>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => selectService(s.name)}
                      className="w-full rounded-lg border border-cobalt bg-cobalt px-4 py-3 text-xs font-bold text-white uppercase tracking-wider transition-colors hover:bg-cobalt/90"
                    >
                      Solicitar soporte
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
