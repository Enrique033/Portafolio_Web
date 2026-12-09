'use client';

import { solucionesDigitalesServices } from '@/data/portfolioData';
import { ACCENT_THEMES } from '@/data/themeConfig';
import Icon from '@/components/shared/Icon';
import Reveal from '@/components/shared/Reveal';

const ACCENT = ACCENT_THEMES.violet;

export default function SolucionesDigitalesSection() {
  return (
    <section
      id="soluciones-digitales"
      className="relative scroll-mt-24 bg-white py-20 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className={`inline-flex items-center rounded-full border border-violet-600/20 bg-violet-600/5 px-3 py-1 text-xs font-bold text-violet-700`}>
            Soluciones digitales
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Herramientas digitales para{' '}
            <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              emprendedores y negocios
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Soluciones prácticas para organizar, vender y hacer crecer tu
            negocio sin la complejidad de sistemas corporativos grandes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solucionesDigitalesServices.map((service, i) => {
            const accent = ACCENT;
            return (
              <Reveal key={service.id} delay={i * 80} className="h-full">
                <div
                  className="relative flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-violet-600/30 hover:shadow-lift"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/10 text-violet-600 mb-4">
                    <Icon name={service.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <div className="mt-4 flex-1">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Beneficio para tu negocio
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{service.benefit}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      window.location.href = `#contacto?servicio=soluciones-digitales`;
                    }}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-violet-600/30 bg-white px-4 py-2.5 text-sm font-bold text-violet-700 transition-all hover:border-violet-600/50 hover:bg-violet-600/5"
                  >
                    Solicitar información
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-slate-500">
          ¿Necesitas algo distinto? Desarrollamos herramientas digitales
          personalizadas para tu negocio.
        </p>
      </div>
    </section>
  );
}
