'use client';

import Image from "next/image";
import { useInView } from "react-intersection-observer";

const HERO_CONTENT = {
  title: "Desarrollamos webs y herramientas digitales",
  subtitle: "que impulsan tus ventas",
  stats: [
    { value: "100%", label: "Diseño a medida" },
    { value: "3", label: "Demos en producción" },
    { value: "<24h", label: "Tiempo de respuesta" },
    { value: "30 días", label: "Soporte post-entrega" },
  ],
  cta: {
    primary: "Cotizar proyecto",
    secondary: "Ver demos en vivo",
  },
};

export default function Hero() {
  const [inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      id="inicio"
      className={`relative py-24 sm:py-32 overflow-hidden ${inView ? "opacity-100" : "opacity-0 translate-y-4 transition-all duration-1000"} bg-black/80`}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-ink mb-6">
              {HERO_CONTENT.title}
              <span className="relative after:content-[''] after:absolute after:left-0 after:w-full after:h-[150px] after:bg-gradient-to-r after:from-cobalt after:to-indigo after:opacity-30" />
            </h1>
            <p className="mt-6 max-w-xl lg:mx-0 text-base leading-relaxed text-slate-300 mb-8">
              {HERO_CONTENT.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#contacto"
                className="rounded-md bg-cobalt px-8 py-3.5 text-xs font-bold text-white uppercase tracking-wider transition-colors hover:bg-cobalt/90 focus:outline-none focus:ring-2 focus:ring-cobalt focus:ring-offset-background"
              >
                {HERO_CONTENT.cta.primary}
                <svg
                  className="h-4 w-4 ml-1 -mr-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#portafolio"
                className="rounded-md border border-line bg-transparent px-8 py-3.5 text-xs font-bold text-ink uppercase tracking-wider transition-colors hover:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt focus:ring-offset-background"
              >
                {HERO_CONTENT.cta.secondary}
              </a>
            </div>

            <div className="mt-14 text-center">
              {HERO_CONTENT.stats.map((s, i) => (
                <div key={i} className="flex flex-col items-start gap-1 lg:items-center">
                  <span className="text-3xl font-bold text-cobalt">{s.value}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:block">
            <div className="relative grid grid-cols-2 gap-6">
              {[{"name": "Estudio Morada", "img": "/placeholder-hero-1.jpg"}, {"name": "Catálogo Lumbre", "img": "/placeholder-hero-2.jpg"}, {"name": "CUMBRE Tostaduría", "img": "/placeholder-hero-3.jpg"}].map((p, i) => (
                <div
                  key={p.name}
                  className="relative h-64 rounded-md border border-line/20 overflow-hidden lg:col-span-1"
                >
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink shadow-sm backdrop-blur">
                    {p.name}
                  </span>
                </div>
              ))}
              <div className="lg:col-span-2 lg:row-span-2 h-[400px] rounded-md border border-line bg-black/50 shadow-md relative overflow-hidden bg-gradient-to-br from-cobalt/10 to-indigo/10">
                <Image
                  src="/placeholder-hero-large.jpg"
                  alt="Combinación de proyectos"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const HERO_STATS = [
  { value: '100%', label: 'Diseño a medida' },
  { value: '3', label: 'Demos en producción' },
  { value: '<24h', label: 'Tiempo de respuesta' },
  { value: '30 días', label: 'Soporte post-entrega' },
];

const PREVIEWS = [
  { name: 'Estudio Morada', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop' },
  { name: 'Catálogo Lumbre', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop' },
  { name: 'CUMBRE Tostaduría', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop' },
];

export default function Hero() {
  return (
    <section id="inicio" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl leading-[1.15] text-balance">
              Desarrollamos webs y herramientas digitales
              <br />
              <span className="text-cobalt">que impulsan tus ventas</span>
            </h1>
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base leading-relaxed text-slate text-balance">
              Soluciones digitales a medida para emprendedores y empresas que
              necesitan una presencia profesional, sin complejidad.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#contacto"
                className="rounded-lg bg-cobalt px-5 py-3 text-xs font-bold text-white uppercase tracking-wider transition-colors hover:bg-cobalt/90"
              >
                Cotizar proyecto <ArrowRight className="h-3.5 w-3.5 ml-1 icon-unified" strokeWidth={1.75} />
              </a>
              <a
                href="#portafolio"
                className="rounded-lg border border-line bg-paper px-5 py-3 text-xs font-bold text-ink uppercase tracking-wider transition-colors hover:border-cobalt"
              >
                Ver demos en vivo
              </a>
            </div>

            <div className="mt-14 border-t border-line pt-12 flex flex-wrap justify-center gap-12 lg:justify-start text-center">
              {HERO_STATS.map((s, i) => (
                <>
                  <div className="flex flex-col items-start gap-1 lg:items-center">
                    <span className="text-xl font-bold text-ink">{s.value}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-slate">
                      {s.label}
                    </span>
                  </div>
                  {i < HERO_STATS.length - 1 && (
                    <span className="mx-2 h-4 w-px bg-line hidden lg:block" />
                  )}
                </>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <div className="relative grid grid-cols-2 gap-6">
              {PREVIEWS.map((p, i) => (
                <div
                  key={p.name}
                  className="relative h-64 rounded-lg border border-line bg-white overflow-hidden shadow-soft"
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink shadow-sm backdrop-blur">
                    {p.name}
                  </span>
                </div>
              ))}
              <div className="col-span-2 lg:col-span-1 lg:row-span-2 h-[300px] rounded-lg border border-line bg-white shadow-lift relative z-10 mt-[-80px] lg:mt-0 lg:-ml-12">
                <Image
                  src="https://images.unsplash.com/photo-1521693491424-f88a9ae0b2c2?q=80&w=900&auto=format&fit=crop"
                  alt="Combinación de proyectos"
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3 bottom-3 rounded-md bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink shadow-sm backdrop-blur">
                  WENBYA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
