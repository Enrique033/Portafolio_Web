'use client';

import { soporteTIServices } from '@/data/portfolioData';
import { ACCENT_THEMES } from '@/data/themeConfig';
import Icon from '@/components/shared/Icon';
import Reveal from '@/components/shared/Reveal';

const ACCENT = ACCENT_THEMES.indigo;

export default function SoporteTISection() {
  return (
    <section
      id="soporte-ti"
      className="relative scroll-mt-24 bg-slate-50 py-20 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className={`inline-flex items-center rounded-full border border-indigo-600/20 bg-indigo-600/5 px-3 py-1 text-xs font-bold text-indigo-700`}>
            Soporte informático remoto
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Soporte TI para tu{' '}
            <span className="text-indigo-600">equipo y negocio</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Resolvemos problemas de software, instalamos programas y configuramos
            tu equipo de forma remota mediante AnyDesk. Sin desplazamientos, sin
            esperas innecesarias.
          </p>
        </div>

        {/* Tarjetas de servicios */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {soporteTIServices.map((service, i) => (
            <Reveal key={service.id} delay={i * 80} className="h-full">
              <div
                className="relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-indigo-200"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 mb-4">
                  <Icon name={service.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                {service.price !== null && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                      {service.priceLabel}
                    </span>
                  </div>
                )}

                <ul className="mt-4 space-y-1.5">
                  {service.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                      <span className="mt-0.5 h-3 w-3 shrink-0 text-indigo-600">•</span>
                      {d}
                    </li>
                  ))}
                </ul>

                {service.note && (
                  <div className="mt-4 pt-3 border-t border-slate-50">
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {service.note}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    window.location.href = '#contacto?servicio=soporte-ti';
                  }}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-600/30 bg-white px-4 py-2.5 text-sm font-bold text-indigo-700 transition-colors hover:border-indigo-600/50 hover:bg-indigo-600/5"
                >
                  Solicitar este servicio
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Cómo funciona la asistencia remota */}
        <div className="mt-16 rounded-xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm">
          <div className="mx-auto max-w-2xl text-center">
            <span className={`inline-flex items-center rounded-full border border-indigo-600/20 bg-indigo-600/5 px-3 py-1 text-xs font-bold text-indigo-700`}>
              Asistencia remota
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Cómo funciona la asistencia remota
            </h3>
            <p className="mt-3 text-sm text-slate-600">
              Recibe ayuda en tu equipo sin salir de casa ni de tu negocio.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3 items-start">
            {[
              {
                step: '1',
                title: 'Cuéntanos tu problema',
                text:
                  'Explicas qué inconveniente presenta tu equipo o qué necesitas instalar o configurar.',
              },
              {
                step: '2',
                title: 'Conectamos de forma remota',
                text:
                  'Con tu autorización, establecemos la conexión mediante AnyDesk y accedemos a tu equipo.',
              },
              {
                step: '3',
                title: 'Recibe asistencia',
                text:
                  'Realizamos el diagnóstico y trabajamos en la solución acordada hasta resolverlo.',
              },
            ].map((p) => (
              <div key={p.step} className="flex flex-col gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white flex-shrink-0">
                  <span className="text-sm font-bold">{p.step}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900">{p.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-slate-200/50 bg-slate-50 p-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong className="text-slate-900">Nota de transparencia:</strong>
              la asistencia remota requiere conexión a Internet y tu
              autorización previa. No todos los problemas pueden resolverse a
              distancia: las fallas físicas de hardware y las intervenciones que
              requieren acceso presencial quedan fuera de esta modalidad.
            </p>
          </div>
        </div>

        {/* CTA final */}
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => {
              window.location.href = '#contacto?servicio=soporte-ti';
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700"
          >
            Solicitar asistencia
          </button>
          <p className="mt-3 text-xs text-slate-500">
            ¿Necesitas ayuda con tu equipo? Contáctanos por WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
