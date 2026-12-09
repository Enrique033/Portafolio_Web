'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const HERO_STATS = [
  { value: '100%', label: 'Diseño a medida' },
  { value: '03', label: 'Demos' },
  { value: '<24h', label: 'Tiempo de respuesta' },
  { value: '30 días', label: 'Soporte post-entrega' },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const enter = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute -left-48 top-20 h-[30rem] w-[30rem] rounded-full bg-cobalt/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-[90rem] px-5 pb-12 pt-16 sm:px-8 sm:pt-24 lg:px-14 lg:pt-28">
        <div className="grid items-center gap-8 lg:min-h-[590px] lg:grid-cols-[1.12fr_0.88fr] lg:gap-4">
          <motion.div
            {...enter}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <p className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate sm:text-xs">
              <span className="h-px w-8 bg-cobalt" />
              Estudio digital independiente · Lima, Perú
            </p>

            <h1 className="max-w-5xl text-balance text-[clamp(3.4rem,8vw,7.6rem)] font-extrabold leading-[0.91] tracking-[-0.075em] text-ink">
              Ideas claras.
              <br />
              <span className="text-cobalt">Tecnología</span>
              <br />
              con intención.
            </h1>

            <div className="mt-8 max-w-2xl">
              <p className="max-w-lg text-sm leading-7 text-slate sm:text-base">
                Diseñamos y desarrollamos experiencias digitales a medida para
                marcas que están listas para dar su siguiente paso.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  href="#contacto"
                  className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-cobalt px-6 text-xs font-bold uppercase tracking-[0.12em] text-black transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                >
                  Hablemos de tu proyecto
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    ↗
                  </span>
                </Link>
                <Link
                  href="#portafolio"
                  className="inline-flex min-h-12 items-center gap-3 px-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                >
                  Ver proyectos <span aria-hidden="true">↓</span>
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...(reduceMotion
              ? {}
              : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 } })}
            transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-full max-w-[35rem]"
            aria-label="Composición abstracta de WENBYA: diseño, estrategia y desarrollo"
            role="img"
          >
            <div className="absolute inset-[8%] rounded-full border border-white/10" />
            <div className="absolute inset-[18%] rounded-full border border-white/10" />
            <div className="hero-orbit absolute inset-[4%] rounded-full border border-dashed border-cobalt/25" />

            <div className="absolute inset-[17%] overflow-hidden rounded-full bg-[radial-gradient(circle_at_34%_28%,rgba(204,255,0,0.42),transparent_30%),radial-gradient(circle_at_64%_66%,rgba(204,255,0,0.14),transparent_42%),linear-gradient(145deg,#191b14,#090a08_70%)] shadow-[0_0_100px_rgba(204,255,0,0.08)]">
              <div className="hero-grid absolute inset-0 opacity-60" />
              <div className="absolute -left-[15%] top-[46%] h-px w-[130%] rotate-[-28deg] bg-cobalt/50" />
              <div className="absolute left-[49%] top-[-15%] h-[130%] w-px rotate-[28deg] bg-white/10" />
              <span className="absolute left-[15%] top-[13%] text-[clamp(4rem,10vw,8rem)] font-extrabold leading-none tracking-[-0.12em] text-white/[0.08]">
                W.
              </span>
              <span className="absolute bottom-[13%] right-[12%] font-mono text-[10px] uppercase tracking-[0.28em] text-cobalt/80">
                Build with intent
              </span>
            </div>

            <div className="absolute left-[5%] top-[17%] max-w-40 border-l border-cobalt pl-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate">
                Estrategia
              </p>
              <p className="mt-1 text-xs text-ink">Ideas que conectan.</p>
            </div>
            <div className="absolute bottom-[16%] right-[1%] max-w-44 border-l border-white/20 pl-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate">
                Diseño + desarrollo
              </p>
              <p className="mt-1 text-xs text-ink">Hecho para crecer.</p>
            </div>
            <div className="absolute right-[18%] top-[9%] h-2 w-2 rounded-full bg-cobalt shadow-[0_0_20px_5px_rgba(204,255,0,0.35)]" />
          </motion.div>
        </div>

        <div className="mt-10 overflow-hidden border-y border-line py-5 sm:mt-16">
          <p className="sr-only">
            {HERO_STATS.map((stat) => `${stat.value} ${stat.label}`).join(' · ')}
          </p>
          <div aria-hidden="true" className="hero-marquee flex w-max items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >
                {HERO_STATS.map((stat) => (
                  <div
                    key={`${copy}-${stat.label}`}
                    className="flex items-center gap-3 px-6 sm:px-10"
                  >
                    <span className="text-xl font-semibold tracking-tight text-cobalt sm:text-2xl">
                      {stat.value}
                    </span>
                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-slate sm:text-[10px]">
                      {stat.label}
                    </span>
                    <span className="ml-5 text-xs text-white/20" aria-hidden="true">
                      /
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
