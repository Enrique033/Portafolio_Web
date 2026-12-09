'use client';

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

export default function ServicesTabs() {
  const [activeTab, setActiveTab] = useState('web');

  const selectService = (service) => {
    setActiveTab('web');
    setTimeout(() => {
      const el = document.getElementById('contacto');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      const select = document.getElementById('contact-service-select');
      if (select) select.value = service;
      const name = document.getElementById('contact-name');
      if (name) name.focus();
    }, 300);
  };

  return (
    <section id="servicios" className="py-24 border-t border-border bg-smoke">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">
              Servicios
            </h2>
            <p className="mt-3 text-sm text-slate">
              Elige la solución que tu negocio necesita.
            </p>
          </div>
        </div>

        {/* Pestañas */}
        <div className="flex items-center gap-1 border-b border-border mb-14">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`-mb-px border-b-2 py-4 px-0 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-cobalt text-cobalt'
                  : 'border-transparent text-slate hover:text-cobalt'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Contenido de pestañas */}
        <div>
          {activeTab === 'web' && (
            <div className="grid gap-8 lg:grid-cols-3">
              {packages.map((p) => (
                <div
                  key={p.id}
                  className={`rounded-xl border p-8 bg-white shadow-soft transition-colors hover:border-cobalt ${
                    p.id === 'catalogo' ? 'border-cobalt' : 'border-border'
                  }`}
                >
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    p.id === 'catalogo'
                      ? 'bg-cobalt/10 text-cobalt border border-cobalt/20'
                      : 'bg-border/50 text-slate border border-border'
                  }`}>
                    {p.tag}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {p.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {p.features.slice(0, 5).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-slate leading-relaxed">
                        <span className="mt-0.5 h-3 w-3 shrink-0 text-cobalt">•</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t border-border">
                    <button
                      type="button"
                      onClick={() => selectService(p.name)}
                      className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-xs font-bold text-ink transition-colors hover:border-cobalt hover:bg-smoke"
                    >
                      Cotizar este plan
                    </button>
                    {p.demo && (
                      <a
                        href={p.demo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 w-full inline-flex items-center justify-center gap-1 rounded-lg border border-border bg-white px-4 py-2 text-xs font-bold text-slate transition-colors hover:border-cobalt hover:text-cobalt"
                      >
                        Ver demo <ArrowRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'digital' && (
            <div className="grid gap-8 lg:grid-cols-3">
              {solucionesDigitalesServices.map((s) => (
                <div key={s.id} className="rounded-xl border p-8 bg-white shadow-soft transition-colors hover:border-cobalt">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt mb-6">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-ink">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {s.description}
                  </p>
                  <ul className="mt-6 space-y-3 flex-1">
                    {s.details.slice(0, 5).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-slate leading-relaxed">
                        <span className="mt-0.5 h-3 w-3 shrink-0 text-cobalt">•</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate mb-1">
                      Cotización personalizada
                    </p>
                    <button
                      type="button"
                      onClick={() => selectService(s.name)}
                      className="w-full rounded-lg border border-cobalt bg-cobalt px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-cobalt-hover"
                    >
                      Solicitar cotización
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'soporte' && (
            <>
              <div className="mb-10">
                <p className="text-sm leading-relaxed text-slate max-w-lg">
                  Atención informática remota vía AnyDesk. Resolvemos problemas
                  de software, instalaciones y configuraciones sin que tengas que
                  desplazar tu equipo.
                </p>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                {soporteTIServices.map((s) => (
                  <div key={s.id} className="rounded-xl border p-8 bg-white shadow-soft transition-colors hover:border-cobalt">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt mb-6">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-ink">{s.name}</h3>
                    <p className="mt-2 text-sm text-slate">{s.description}</p>
                    <div className="mt-4 pt-4 border-t border-border">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        s.priceLabel === 'Cotización previa'
                          ? 'bg-border/50 text-slate border border-border'
                          : 'bg-cobalt/10 text-cobalt border border-cobalt/20'
                      }`}>
                        {s.priceLabel}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {s.details.slice(0, 3).map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-slate leading-relaxed">
                          <span className="mt-0.5 h-3 w-3 shrink-0 text-cobalt">•</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    {s.note && (
                      <div className="mt-4 pt-3 border-t border-border/50">
                        <p className="text-[10px] text-slate leading-relaxed">
                          {s.note}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-12 rounded-lg border border-border/50 bg-smoke p-6">
                <p className="text-sm text-slate leading-relaxed">
                  <strong className="text-ink">Cómo funciona:</strong>
                  1. Cuéntanos tu problema →{' '}
                  <span className="text-cobalt">2. Conexión segura por AnyDesk</span>
                  → 3. Solución remota.
                  <br />
                  <span className="block mt-1 text-[10px] text-slate">
                    Las fallas físicas de hardware y las intervenciones que
                    requieren acceso presencial quedan excluidas de esta modalidad.
                  </span>
                </p>
              </div>
            </>
          )}
        </div>

        {activeTab === 'digital' && (
          <p className="mt-10 text-center text-[11px] text-slate max-w-2xl mx-auto leading-relaxed">
            Cada proyecto es diferente. Evaluamos tus necesidades, funcionalidades
            y objetivos para ofrecerte una propuesta adaptada a tu negocio.
            <br />
            No se incluyen ERP contable, facturación electrónica SUNAT,
            pasarelas de pago, integraciones bancarias ni desarrollos de alta
            complejidad como servicios estándar.
          </p>
        )}
      </div>
    </section>
  );
}

function ArrowRightIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
