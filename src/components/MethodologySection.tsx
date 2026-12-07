import { ArrowRight } from 'lucide-react';
import { METHODOLOGY_STEPS } from '../data/firstlineData';

interface MethodologySectionProps {
  onStartStep: () => void;
}

export function MethodologySection({ onStartStep }: MethodologySectionProps) {
  return (
    <section
      id="como-funciona"
      className="w-full bg-surface-container-low py-24 px-6 lg:px-12"
      aria-label="Cómo funciona la metodología"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-display text-xs text-pencil-orange tracking-widest uppercase font-bold">
            METODOLOGÍA SIMPLE
          </span>
          <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface font-bold tracking-[-0.02em] mt-1 [text-wrap:balance]">
            Cómo pasarás de la hoja en blanco al trazo seguro
          </h2>
          <p className="font-body text-base text-sketch-lead mt-3">
            Sin requisitos previos. Solo necesitas un lápiz de grafito escolar, una libreta de
            papel común y 15 minutos al día.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {METHODOLOGY_STEPS.map((step) => {
            const numeralColor =
              step.accentColor === 'orange'
                ? 'text-pencil-orange/25'
                : step.accentColor === 'blue'
                  ? 'text-cerulean-blue/25'
                  : 'text-electric-lime/25';

            const linkColor =
              step.accentColor === 'orange'
                ? 'text-pencil-orange'
                : step.accentColor === 'blue'
                  ? 'text-cerulean-blue'
                  : 'text-electric-lime';

            return (
              <div
                key={step.number}
                className="relative bg-surface-container p-6 rounded-xl shadow-[4px_4px_0px_#0A0A0C] flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`font-display text-[96px] leading-[96px] tracking-[-0.04em] font-bold select-none tabular-nums ${numeralColor}`}
                  >
                    {step.number}
                  </div>
                  <h3 className="font-display text-xl text-on-surface font-bold -mt-4 mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-sketch-lead leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onStartStep}
                  className={`mt-6 pt-2 font-display text-xs font-bold flex items-center gap-1.5 hover:underline cursor-pointer w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pencil-orange rounded ${linkColor}`}
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
