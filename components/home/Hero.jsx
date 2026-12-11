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
        <div className="absolute -right-48 top-24 h-[26rem] w-[26rem] rounded-full bg-red-500/[0.07] blur-[120px]" />
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-0 h-14 w-full opacity-80 sm:h-[4.5rem]"
      >
        <path
          d="M0 4 C240 4 240 60 480 60 S720 4 960 4 1200 60 1440 60"
          fill="none"
          stroke="#166534"
          strokeWidth="3"
        />
        <path
          d="M0 4 C240 4 240 60 480 60 S720 4 960 4 1200 60 1440 60"
          fill="none"
          stroke="#4ade80"
          strokeOpacity=".3"
          strokeWidth="1"
        />
        {[
          [80, 8, '#F87171'],
          [230, 25, '#FDE047'],
          [390, 52, '#67E8F9'],
          [550, 52, '#F87171'],
          [710, 25, '#FDE047'],
          [870, 8, '#67E8F9'],
          [1030, 25, '#F87171'],
          [1190, 52, '#FDE047'],
          [1360, 57, '#67E8F9'],
        ].map(([cx, cy, color], index) => (
          <circle
            key={cx}
            cx={cx}
            cy={cy + 7}
            r="4"
            fill={color}
            className="holiday-garland-light"
            style={{ animationDelay: `${index * 0.2}s` }}
          />
        ))}
      </svg>

      <div className="mx-auto max-w-[90rem] px-5 pb-12 pt-16 sm:px-8 sm:pt-24 lg:px-14 lg:pt-28">
        <div className="grid items-center gap-8 lg:min-h-[590px] lg:grid-cols-[1.12fr_0.88fr] lg:gap-4">
          <motion.div
            {...enter}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <p className="mb-8 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate sm:text-xs">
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
            aria-label="Composición de WENBYA con un árbol navideño iluminado"
            role="img"
          >
            <div className="absolute inset-[8%] rounded-full border border-white/10" />
            <div className="absolute inset-[18%] rounded-full border border-white/10" />
            <div className="hero-orbit absolute inset-[4%] rounded-full border border-dashed border-cobalt/25" />

            <div className="absolute inset-[17%] overflow-hidden rounded-full bg-[radial-gradient(circle_at_34%_28%,rgba(204,255,0,0.3),transparent_30%),radial-gradient(circle_at_72%_68%,rgba(220,38,38,0.16),transparent_38%),linear-gradient(145deg,#191b14,#090a08_70%)] shadow-[0_0_100px_rgba(204,255,0,0.08)]">
              <div className="hero-grid absolute inset-0 opacity-60" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(74,222,128,0.14),transparent_58%)]"
              />
              <div className="absolute -left-[15%] top-[46%] h-px w-[130%] rotate-[-28deg] bg-cobalt/50" />
              <div className="absolute left-[49%] top-[-15%] h-[130%] w-px rotate-[28deg] bg-white/10" />
              <div className="absolute left-1/2 top-[48%] h-[76%] w-[64%] -translate-x-1/2 -translate-y-1/2">
                <svg
                  viewBox="0 0 180 190"
                  className="h-full w-full overflow-visible drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)]"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="holiday-tree-canopy" x1="42" y1="70" x2="138" y2="140">
                      <stop stopColor="#2F855A" />
                      <stop offset=".48" stopColor="#166534" />
                      <stop offset="1" stopColor="#052E24" />
                    </linearGradient>
                    <linearGradient id="holiday-tree-highlight" x1="56" y1="48" x2="93" y2="145">
                      <stop stopColor="#86EFAC" stopOpacity=".55" />
                      <stop offset="1" stopColor="#86EFAC" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="holiday-tree-trunk" x1="82" y1="149" x2="99" y2="172">
                      <stop stopColor="#A66A3F" />
                      <stop offset="1" stopColor="#51301F" />
                    </linearGradient>
                    <radialGradient id="holiday-ornament-red" cx="30%" cy="25%" r="80%">
                      <stop stopColor="#FECACA" />
                      <stop offset=".45" stopColor="#EF4444" />
                      <stop offset="1" stopColor="#991B1B" />
                    </radialGradient>
                    <radialGradient id="holiday-ornament-gold" cx="30%" cy="25%" r="80%">
                      <stop stopColor="#FEF3C7" />
                      <stop offset=".45" stopColor="#FBBF24" />
                      <stop offset="1" stopColor="#B45309" />
                    </radialGradient>
                    <radialGradient id="holiday-ornament-blue" cx="30%" cy="25%" r="80%">
                      <stop stopColor="#CFFAFE" />
                      <stop offset=".45" stopColor="#22D3EE" />
                      <stop offset="1" stopColor="#0E7490" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="90" cy="169" rx="33" ry="4" fill="#020617" fillOpacity=".42" />
                  <path
                    d="m90 8 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1 5-11Z"
                    fill="#FDE68A"
                    className="holiday-tree-star"
                  />
                  <path
                    d="M90 25C82 38 77 48 63 61c5 2 11 3 17 1-10 11-18 20-29 34 7 3 15 3 22 0-11 12-19 22-31 36 9 3 19 2 28-1-7 8-13 15-21 23 21 8 61 8 82 0-8-8-14-15-21-23 9 3 19 4 28 1-12-14-20-24-31-36 7 3 15 3 22 0-11-14-19-23-29-34 6 2 12 1 17-1-14-13-19-23-27-36Z"
                    fill="url(#holiday-tree-canopy)"
                  />
                  <path
                    d="M89 32c-8 13-14 22-24 29 5 2 9 2 13 1-9 11-16 20-25 32 6 2 11 2 16 0-9 12-17 22-26 34 7 2 13 1 19-1-6 7-11 13-17 19 12 4 23 6 34 6V32Z"
                    fill="url(#holiday-tree-highlight)"
                  />
                  <path
                    d="M90 34c-6 11-13 21-24 29m14 4C72 79 63 87 55 96m18 4c-9 12-17 21-26 31m23 4c-5 7-10 13-16 19"
                    stroke="#A7F3D0"
                    strokeOpacity=".42"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path d="M82 151h16v21H82z" fill="url(#holiday-tree-trunk)" />
                  <path
                    d="M69 68c11 9 31 10 42 0M57 98c18 11 48 11 66 0M47 132c24 13 62 13 86 0"
                    stroke="#FDE68A"
                    strokeOpacity=".82"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <circle cx="70" cy="72" r="4.3" fill="url(#holiday-ornament-red)" className="holiday-tree-light" style={{ animationDelay: '0s' }} />
                  <circle cx="103" cy="74" r="3.8" fill="url(#holiday-ornament-gold)" className="holiday-tree-light" style={{ animationDelay: '.5s' }} />
                  <circle cx="85" cy="91" r="4.2" fill="url(#holiday-ornament-blue)" className="holiday-tree-light" style={{ animationDelay: '1s' }} />
                  <circle cx="63" cy="105" r="4.1" fill="url(#holiday-ornament-gold)" className="holiday-tree-light" style={{ animationDelay: '.3s' }} />
                  <circle cx="112" cy="108" r="4.4" fill="url(#holiday-ornament-red)" className="holiday-tree-light" style={{ animationDelay: '.8s' }} />
                  <circle cx="82" cy="119" r="4" fill="url(#holiday-ornament-red)" className="holiday-tree-light" style={{ animationDelay: '1.2s' }} />
                  <circle cx="58" cy="137" r="4.3" fill="url(#holiday-ornament-blue)" className="holiday-tree-light" style={{ animationDelay: '.6s' }} />
                  <circle cx="105" cy="137" r="4.2" fill="url(#holiday-ornament-gold)" className="holiday-tree-light" style={{ animationDelay: '1.4s' }} />
                  <circle cx="125" cy="134" r="3.7" fill="url(#holiday-ornament-red)" className="holiday-tree-light" style={{ animationDelay: '.2s' }} />
                  <circle cx="80" cy="55" r="2" fill="#FDE68A" className="holiday-tree-light" style={{ animationDelay: '.7s' }} />
                  <circle cx="105" cy="91" r="2" fill="#FDE68A" className="holiday-tree-light" style={{ animationDelay: '1.1s' }} />
                  <circle cx="73" cy="125" r="2" fill="#FDE68A" className="holiday-tree-light" style={{ animationDelay: '.4s' }} />
                  <circle cx="116" cy="121" r="2" fill="#FDE68A" className="holiday-tree-light" style={{ animationDelay: '.9s' }} />
                  <circle cx="92" cy="145" r="2" fill="#FDE68A" className="holiday-tree-light" style={{ animationDelay: '1.5s' }} />
                </svg>
              </div>
              <p className="absolute bottom-[7%] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-serif text-base font-semibold italic tracking-wide text-amber-100 drop-shadow-[0_0_12px_rgba(253,230,138,0.8)] sm:text-lg">
                ¡Feliz Navidad!
              </p>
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
