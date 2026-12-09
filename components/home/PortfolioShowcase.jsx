'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { portfolioProjects } from '@/data/portfolioData';

function getHost(href) {
  try { return new URL(href).host.replace(/^www\./, ''); } catch { return 'demo en vivo'; }
}

export default function PortfolioShowcase() {
  return (
    <section id="portafolio" className="py-20 sm:py-28 border-y border-slate-200">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Proyectos<span className="text-indigo-600"> reales</span>
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Tres demos reales publicadas y navegables: web informativa, catálogo
            digital y tienda online.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {portfolioProjects.map((d) => (
            <a
              key={d.slug}
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver demo de ${d.name}`}
              className="block group"
            >
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-sm backdrop-blur">
                  {d.brand}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur">
                  {d.type}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-slate-700 shadow">
                  <ArrowUpRight className="h-3 w-3 text-indigo-600" /> {getHost(d.href)}
                </span>
              </div>
              <div className="mt-5">
                <h3 className="text-lg font-bold text-slate-900">{d.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{d.tagline}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{d.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-indigo-600">
                  Explorar demo en vivo <ArrowUpRight className="h-3.5 w-3.5 inline mt-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
