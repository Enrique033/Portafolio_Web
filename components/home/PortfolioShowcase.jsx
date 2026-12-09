'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioProjects } from '@/data/portfolioData';

export default function PortfolioShowcase() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66.6667%']);

  return (
    <section
      id="portafolio"
      ref={sectionRef}
      className="relative h-[300vh] border-b border-line"
      aria-label="Proyectos seleccionados"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="mx-auto flex w-full max-w-[90rem] items-end px-5 pb-5 pt-10 sm:px-8 sm:pt-14 lg:px-14">
          <h2 className="text-3xl font-semibold tracking-[-0.06em] text-ink sm:text-5xl">
            Lo que ya está <span className="text-slate">en marcha.</span>
          </h2>
        </div>

        <div className="relative flex min-h-0 flex-1 items-stretch overflow-hidden">
          <motion.div style={{ x }} className="flex h-full w-[300vw] shrink-0">
            {portfolioProjects.map((project, index) => (
              <article
                key={project.slug}
                className="grid h-full w-screen shrink-0 grid-rows-[minmax(0,1fr)_auto] gap-4 px-5 pb-8 sm:gap-5 sm:px-8 sm:pb-10 lg:px-14"
              >
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir demo en vivo: ${project.name}`}
                  className="group relative min-h-0 overflow-hidden rounded-[1.4rem] border border-white/10 bg-paper sm:rounded-[2rem]"
                >
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20 transition-colors duration-500 group-hover:from-black/90" />
                  <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-8 sm:top-8">
                    <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                      {project.type}
                    </span>
                  </div>
                  <div className="absolute inset-x-5 bottom-6 flex items-end justify-between gap-5 sm:inset-x-8 sm:bottom-8">
                    <div className="max-w-2xl">
                      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-cobalt">
                        {project.brand}
                      </p>
                      <h3 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-5xl lg:text-7xl">
                        {project.name}
                      </h3>
                    </div>
                    <span className="mb-1 hidden shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors group-hover:text-cobalt sm:inline-flex">
                      Ver demo en vivo <span aria-hidden="true">↗</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cobalt text-lg text-black sm:hidden"
                    >
                      ↗
                    </span>
                  </div>
                </a>

                <div className="flex items-center justify-end gap-6">
                  <p className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-slate">
                    0{index + 1} <span className="text-white/20">/ 0{portfolioProjects.length}</span>
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        <div className="h-1 w-full bg-white/5">
          <motion.div
            className="h-full origin-left bg-cobalt"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}
