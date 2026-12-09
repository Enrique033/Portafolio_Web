'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  packages,
  solucionesDigitalesServices,
  soporteTIServices,
} from '@/data/portfolioData';

const SERVICE_TABS = [
  {
    id: 'web',
    index: '01',
    label: 'Desarrollo web',
    description: 'Una presencia digital que presenta tu marca y convierte visitas en clientes.',
    services: packages,
  },
  {
    id: 'digital',
    index: '02',
    label: 'Soluciones digitales',
    description: 'Herramientas prácticas para organizar procesos, datos y operaciones.',
    services: solucionesDigitalesServices,
  },
  {
    id: 'soporte',
    index: '03',
    label: 'Soporte TI',
    description: 'Asistencia remota y clara para que tu tecnología vuelva a funcionar.',
    services: soporteTIServices,
  },
];

export default function ServicesTabs({ onSelectService }) {
  const [activeTab, setActiveTab] = useState('web');
  const [expandedId, setExpandedId] = useState(null);
  const activeService = SERVICE_TABS.find((tab) => tab.id === activeTab);

  const selectTab = (tab) => {
    setActiveTab(tab.id);
    setExpandedId(null);
  };

  const selectService = (service) => {
    if (onSelectService) onSelectService(service);
  };

  return (
    <section id="servicios" className="relative border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 lg:mb-20">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-cobalt">
              02 / Lo que hacemos
            </p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.06em] text-ink sm:text-6xl">
              Tecnología útil.
              <br />
              <span className="text-slate">Diseño con propósito.</span>
            </h2>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div
            className="flex flex-col border-t border-line"
            role="tablist"
            aria-label="Categorías de servicios"
            aria-orientation="vertical"
          >
            {SERVICE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`service-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="service-panel"
                  onClick={() => selectTab(tab)}
                  className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-b border-line py-5 text-left sm:py-7"
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-tab-indicator"
                      className="absolute inset-y-0 left-0 w-0.5 bg-cobalt"
                      transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                    />
                  )}
                  <span className={`font-mono text-[10px] ${isActive ? 'text-cobalt' : 'text-slate'}`}>
                    {tab.index}
                  </span>
                  <span className={`text-lg font-medium tracking-tight transition-colors sm:text-2xl ${isActive ? 'text-ink' : 'text-slate group-hover:text-ink'}`}>
                    {tab.label}
                  </span>
                  <span className={`text-lg transition-transform ${isActive ? 'translate-x-1 text-cobalt' : 'text-slate'}`} aria-hidden="true">
                    ↗
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="service-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeTab}`}
            className="min-h-[28rem]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <p className="mb-8 max-w-lg text-sm leading-7 text-slate">
                  {activeService.description}
                </p>

                <div className="border-t border-line">
                  {activeService.services.map((service, index) => {
                    const isOpen =
                      expandedId === null
                        ? index === 0
                        : expandedId === service.id;
                    const details = service.features || service.details || [];

                    return (
                      <div key={service.id} className="border-b border-line">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`service-details-${service.id}`}
                          onClick={() => setExpandedId(isOpen ? 'none' : service.id)}
                          className="flex w-full items-center justify-between gap-5 py-5 text-left sm:py-6"
                        >
                          <span className="flex items-center gap-4">
                            <span className={`font-mono text-[10px] ${isOpen ? 'text-cobalt' : 'text-slate'}`}>
                              0{index + 1}
                            </span>
                            <span className={`text-base font-medium tracking-tight sm:text-lg ${isOpen ? 'text-ink' : 'text-slate'}`}>
                              {service.name}
                            </span>
                          </span>
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isOpen
                                ? 'border-cobalt bg-cobalt text-black'
                                : 'border-white/15 text-slate'
                            }`}
                            aria-hidden="true"
                          >
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`service-details-${service.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: 'easeInOut' }}
                              className="overflow-hidden"
                            >
                              <div className="pb-7 pl-8 sm:pl-10">
                                <p className="max-w-xl text-sm leading-6 text-slate">
                                  {service.description}
                                </p>
                                {details.length > 0 && (
                                  <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                                    {details.slice(0, 4).map((detail) => (
                                      <li key={detail} className="flex gap-2 text-xs leading-5 text-slate">
                                        <span className="text-cobalt" aria-hidden="true">↗</span>
                                        {detail}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                                <div className="mt-6 flex flex-wrap items-center gap-5">
                                  <button
                                    type="button"
                                    onClick={() => selectService(service.name)}
                                    className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-cobalt px-5 text-[10px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-transparent hover:text-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                                  >
                                    {activeTab === 'soporte' ? 'Solicitar soporte' : 'Solicitar cotización'}
                                    <span aria-hidden="true">↗</span>
                                  </button>
                                  {service.priceLabel && (
                                    <span className="text-[10px] uppercase tracking-[0.16em] text-slate">
                                      {service.priceLabel}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
