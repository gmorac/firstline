import { Expand } from 'lucide-react';
import { EVOLUTION_ITEMS, EvolutionItem } from '../data/firstlineData';
import { SketchImage } from './SketchImage';

interface GallerySectionProps {
  onSelectEvolution: (item: EvolutionItem) => void;
}

export function GallerySection({ onSelectEvolution }: GallerySectionProps) {
  return (
    <section
      id="galeria"
      className="py-24 px-6 lg:px-12 max-w-7xl mx-auto w-full"
      aria-label="Galería de evolución de alumnos"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
        <div>
          <span className="font-display text-xs text-pencil-orange tracking-widest uppercase font-bold">
            RESULTADOS AUTÉNTICOS
          </span>
          <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface font-bold tracking-[-0.02em] mt-1 [text-wrap:balance]">
            La evolución de nuestra comunidad en papel
          </h2>
        </div>
        <p className="font-body text-base text-sketch-lead max-w-md">
          Personas reales que empezaron sin saber trazar un círculo recto y ahora dibujan con
          soltura y expresión personal.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {EVOLUTION_ITEMS.map((item) => (
          <article
            key={item.id}
            className="bg-surface-container rounded-xl overflow-hidden shadow-[6px_6px_0px_#0A0A0C] flex flex-col group"
          >
            <button
              type="button"
              onClick={() => onSelectEvolution(item)}
              className="grid grid-cols-2 h-64 bg-graphite-base relative w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pencil-orange"
              aria-label={`Comparar progreso de ${item.studentName}: ${item.beforeLabel} vs ${item.afterLabel}`}
            >
              {/* Before */}
              <div className="relative overflow-hidden border-r border-carbon-black/60">
                <SketchImage
                  src={item.beforeImage}
                  alt={item.beforeAlt}
                  fallbackType={item.beforeFallbackKey}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-carbon-black/85 backdrop-blur-sm text-on-surface font-display text-xs font-semibold px-2.5 py-0.5 rounded">
                  {item.beforeLabel}
                </span>
              </div>

              {/* After */}
              <div className="relative overflow-hidden">
                <SketchImage
                  src={item.afterImage}
                  alt={item.afterAlt}
                  fallbackType={item.afterFallbackKey}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 bg-pencil-orange text-pure-white font-display text-xs px-2.5 py-0.5 rounded font-bold">
                  {item.afterLabel}
                </span>
              </div>

              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-carbon-black/80 text-on-surface text-[11px] font-display font-semibold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3 h-3 text-electric-lime" aria-hidden="true" />
                <span>Comparar trazos</span>
              </span>
            </button>

            <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5 text-xs">
                  <span className="font-display text-electric-lime font-bold">
                    {item.studentName}
                  </span>
                  <span className="text-sketch-lead" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-sketch-lead">{item.role}</span>
                </div>
                <p className="font-body text-sm text-on-surface leading-relaxed">{item.quote}</p>
              </div>

              <div className="pt-2 flex items-center justify-between gap-2 text-xs text-sketch-lead">
                <div className="flex items-center gap-2 font-display">
                  {item.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectEvolution(item)}
                  className="font-display font-semibold text-pencil-orange hover:underline cursor-pointer"
                >
                  Ver detalle
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
