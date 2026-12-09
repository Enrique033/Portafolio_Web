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
            Soluciones tecnológicas
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Herramientas digitales para{' '}
            <span className="text-violet-600">emprendedores y negocios</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Organiza tu información, automatiza tareas y disponte de herramientas
            digitales adaptadas a cómo trabajas, sin la complejidad de sistemas
            corporativos grandes.
          </p>
        </div>

        {/* Tarjetas de categorías */}
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {solucionesDigitalesServices.map((s, i) => (
            <Reveal key={s.id} delay={i * 80} className="h-full">
              <div
                className="relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition-colors hover:border-violet-200"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-violet-50 text-violet-600 mb-6">
                  <Icon name={s.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {s.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {s.description}
                </p>

                <div className="mt-6 flex-1 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    ¿Qué incluye?
                  </h4>
                  <ul className="space-y-2">
                    {s.details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed">
                        <span className="mt-0.5 h-3 w-3 shrink-0 text-violet-600">•</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-50">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Precio
                  </p>
                  <p className="text-lg font-bold text-slate-900">
                    {s.priceLabel}
                  </p>
                  <p className="mt-2 text-[11px] text-slate-500 leading-relaxed">
                    {s.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    window.location.href =
                      '#contacto?servicio=soluciones-digitales';
                  }}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-violet-600/30 bg-white px-4 py-2.5 text-sm font-bold text-violet-700 transition-colors hover:border-violet-600/50 hover:bg-violet-600/5"
                >
                  Solicitar información
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Tabla de precios */}
        <div className="mt-16 rounded-xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm">
          <div className="mx-auto max-w-2xl text-center">
            <span className={`inline-flex items-center rounded-full border border-violet-600/20 bg-violet-600/5 px-3 py-1 text-xs font-bold text-violet-700`}>
              Precios de soluciones
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Cotización personalizada
            </h3>
            <p className="mt-3 text-sm text-slate-600">
              Cada proyecto es diferente. Evaluamos tus necesidades,
              funcionalidades y objetivos para ofrecerte una propuesta adaptada
              a tu negocio.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th
                    className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500"
                  >
                    Categoría
                  </th>
                  <th
                    className="pb-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right"
                  >
                    Precio
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {solucionesDigitalesServices.map((s) => (
                  <tr key={s.id} className="text-sm">
                    <td className="py-4 text-slate-900 font-medium">
                      {s.name}
                    </td>
                    <td className="py-4 text-right text-slate-600 font-medium">
                      {s.priceLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-lg border border-slate-200/50 bg-slate-50 p-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong className="text-slate-900">Nota importante:</strong>
              los proyectos especiales se evalúan previamente para determinar
              su viabilidad técnica, alcance y costos. No se ofrecen ERP
              empresariales, contabilidad tributaria, facturación electrónica
              SUNAT, pasarelas de pago, integraciones bancarias ni
              desarrollos de alta complejidad como servicios estándar.
            </p>
          </div>
        </div>

        {/* CTA final */}
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => {
              window.location.href =
                '#contacto?servicio=soluciones-digitales';
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-700"
          >
            Cotizar mi solución
          </button>
          <p className="mt-3 text-xs text-slate-500">
            ¿Necesitas algo distinto? Desarrollamos herramientas digitales
            personalizadas para tu negocio.
          </p>
        </div>
      </div>
    </section>
  );
}
