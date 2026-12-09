import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { portfolioProjects } from '@/data/portfolioData';

function getHost(href) {
  try { return new URL(href).host.replace(/^www\./, ''); } catch { return 'demo en vivo'; }
}

export default function PortfolioShowcase() {
  return (
    <section id="portafolio" className="py-24 border-y border-border">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Proyectos reales
          </h2>
          <p className="mt-4 text-sm text-slate">
            Tres demos publicadas y navegables. Ábrelas y cotiza la tuya.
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
              <div className="relative aspect-[4/3] w-full rounded-xl border border-border bg-smoke overflow-hidden">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-[11px] font-bold text-ink shadow-sm backdrop-blur">
                  {d.brand}
                </span>
                <span className="absolute right-3 top-3 rounded-md bg-cobalt px-2.5 py-1 text-[10px] font-bold text-white">
                  {d.type}
                </span>
                <span className="absolute left-3 bottom-3 rounded-md bg-white px-2.5 py-1 text-[10px] font-bold text-slate shadow-sm backdrop-blur">
                  {getHost(d.href)}
                </span>
              </div>
              <div className="mt-5">
                <h3 className="text-lg font-bold text-ink">{d.name}</h3>
                <p className="mt-2 text-sm text-slate leading-relaxed">{d.tagline}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
