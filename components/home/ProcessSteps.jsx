import { processSteps } from '@/data/portfolioData';
import Icon from '@/components/shared/Icon';

export default function ProcessSteps() {
  return (
    <section id="proceso" className="py-20 sm:py-28 border-y border-slate-200">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-indigo-600/20 bg-indigo-600/5 px-3 py-1 text-xs font-bold text-indigo-700">
            Método WENBYA
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            De la idea al lanzamiento en<span className="text-indigo-600"> 4 pasos</span>
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Un proceso claro y transparente: siempre sabes en qué estado está tu proyecto.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s) => (
            <div key={s.step} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-600 text-white mb-4">
                <Icon name={s.icon} className="h-5 w-5" />
              </div>
              <span className="block text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                {s.step}
              </span>
              <h3 className="mt-2 text-base font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
