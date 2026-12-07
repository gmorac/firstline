import { BadgeCheck, Flame, MessageSquare, Route } from 'lucide-react';
import { VALUE_PILLARS } from '../data/firstlineData';

interface ValueSectionProps {
  onExplorePlans: () => void;
}

export function ValueSection({ onExplorePlans }: ValueSectionProps) {
  return (
    <section
      id="beneficios"
      className="py-24 px-6 lg:px-12 max-w-7xl mx-auto w-full"
      aria-label="Beneficios y propuesta de valor"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
        <div>
          <span className="font-display text-xs text-electric-lime tracking-widest uppercase font-bold">
            VALOR TANGIBLE
          </span>
          <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface font-bold tracking-[-0.02em] mt-1 [text-wrap:balance]">
            Diseñado para desbloquear tu mano, día a día
          </h2>
        </div>
        <p className="font-body text-base text-sketch-lead max-w-md">
          Nuestras tres piedras angulares están pensadas para transformar la práctica tradicional en
          un hábito placentero e irrompible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {VALUE_PILLARS.map((pillar) => {
          const isOrange = pillar.accent === 'orange';
          const isBlue = pillar.accent === 'blue';

          const iconWrapClass = isOrange
            ? 'bg-pencil-orange/20 text-pencil-orange'
            : isBlue
              ? 'bg-cerulean-blue/20 text-cerulean-blue'
              : 'bg-electric-lime/20 text-electric-lime';

          const hoverTitleClass = isOrange
            ? 'group-hover:text-pencil-orange'
            : isBlue
              ? 'group-hover:text-cerulean-blue'
              : 'group-hover:text-electric-lime';

          return (
            <button
              key={pillar.id}
              type="button"
              onClick={onExplorePlans}
              className="group text-left bg-surface-container p-6 rounded-xl shadow-[4px_4px_0px_#0A0A0C] hover:shadow-[6px_6px_0px_#0A0A0C] hover:-translate-y-1 transition-all flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pencil-orange"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconWrapClass}`}>
                    {isOrange && <Route className="w-7 h-7" aria-hidden="true" />}
                    {isBlue && <MessageSquare className="w-7 h-7" aria-hidden="true" />}
                    {!isOrange && !isBlue && <Flame className="w-7 h-7" aria-hidden="true" />}
                  </span>
                  <span className="font-display text-xs font-semibold text-sketch-lead bg-surface-container-high px-2.5 py-1 rounded">
                    {pillar.tag}
                  </span>
                </div>

                <h3
                  className={`font-display text-2xl text-on-surface font-bold transition-colors ${hoverTitleClass}`}
                >
                  {pillar.title}
                </h3>

                <p className="font-body text-base text-on-surface-variant leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              {pillar.id === 'guided-learning' && (
                <div className="mt-6 bg-surface-container-low/60 p-3 rounded-lg w-full">
                  <div className="flex items-center justify-between font-display text-xs mb-1 text-on-surface">
                    <span>{pillar.footerLabel}</span>
                    <span className="text-pencil-orange font-bold tabular-nums">
                      {pillar.footerHighlight}
                    </span>
                  </div>
                  <svg className="w-full h-8 text-pencil-orange" fill="none" viewBox="0 0 200 30" aria-hidden="true">
                    <path
                      d="M0 25 C30 20, 60 22, 90 14 C120 6, 150 18, 200 4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="3"
                    />
                    <circle cx="200" cy="4" fill="currentColor" r="4" />
                  </svg>
                </div>
              )}

              {pillar.id === 'warm-community' && (
                <div className="mt-6 bg-surface-container-low/60 p-3 rounded-lg flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center font-display text-xs font-semibold text-on-surface">
                        A
                      </div>
                      <div className="w-7 h-7 rounded-full bg-graphite-elevated flex items-center justify-center font-display text-xs font-semibold text-cerulean-blue">
                        R
                      </div>
                      <div className="w-7 h-7 rounded-full bg-pencil-orange flex items-center justify-center font-display text-xs font-semibold text-pure-white">
                        +4
                      </div>
                    </div>
                    <span className="font-body text-sm text-sketch-lead tabular-nums">
                      {pillar.footerLabel}
                    </span>
                  </div>
                </div>
              )}

              {pillar.id === 'weekly-challenges' && (
                <div className="mt-6 bg-surface-container-low/60 p-3 rounded-lg flex items-center justify-between w-full">
                  <div className="font-display text-xs text-on-surface flex items-center gap-1.5">
                    <BadgeCheck className="w-[18px] h-[18px] text-electric-lime shrink-0" aria-hidden="true" />
                    <span>{pillar.footerLabel}</span>
                  </div>
                  <span className="font-display text-xs text-electric-lime font-bold">
                    {pillar.footerHighlight}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
