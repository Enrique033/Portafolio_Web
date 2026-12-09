import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/data/portfolioData";

export default function PortfolioShowcase() {
  return (
    <section
      id="portafolio"
      className="relative py-24 border-y border-border/20 bg-black/80"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl mb-4">
            Proyectos reales
          </h2>
          <p className="text-sm text-slate-300 mb-6">
            Demos navegables y listas para cotizar.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2 md:grid-cols-3">
          {portfolioProjects.map((d) => (
            <a
              key={d.slug}
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver demo de ${d.name}`}
              className="group rounded-md overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div
                className="relative aspect-[4/3] w-full bg-black/50 overflow-hidden group-hover:opacity-90 transition-opacity"
              >
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span
                    className="absolute left-3 top-3 rounded-md bg-cobalt/90 px-2.5 py-1 text-[10px] font-bold text-white shadow-md backdrop-blur"
                  >
                    {d.brand}
                  </span>
                  <div className="text-center">
                    <h3 className="mt-2 text-base font-bold text-white">{d.name}</h3>
                    <p className="mt-1 text-xs text-slate-300">{d.tagline}</p>
                    <span
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cobalt uppercase tracking-wider"
                    >
                      Ver demo
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { portfolioProjects } from '@/data/portfolioData';

export default function PortfolioShowcase() {
  return (
    <section id="portafolio" className="py-24 border-y border-line">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Proyectos reales
          </h2>
          <p className="mt-4 text-sm text-slate">
            Tres demos publicadas y navegables. Ábrelas y cotiza la tuya.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {portfolioProjects.map((d) => (
            <a
              key={d.slug}
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver demo de ${d.name}`}
              className="block"
            >
              <div className="relative aspect-[4/3] w-full rounded-lg border border-line bg-white overflow-hidden shadow-soft transition-all hover:shadow-lift">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-[10px] font-bold text-ink shadow-sm backdrop-blur">
                  {d.brand}
                </span>
              </div>
              <div className="mt-5">
                <h3 className="text-base font-bold text-ink">{d.name}</h3>
                <p className="mt-2 text-xs text-slate leading-relaxed">
                  {d.tagline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cobalt uppercase tracking-wider">
                  Explorar demo <ArrowUpRight className="h-3 w-3 icon-unified" strokeWidth={1.75} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
