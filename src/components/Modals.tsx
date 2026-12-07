import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EvolutionItem } from '../data/firstlineData';
import { SketchImage } from './SketchImage';

export function GalleryLightboxModal({
  item,
  onClose,
}: {
  item: EvolutionItem;
  onClose: () => void;
}) {
  const [sliderPos, setSliderPos] = useState(50);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-carbon-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Evolución de ${item.studentName}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-surface-container rounded-2xl shadow-[8px_8px_0px_#0A0A0C] border border-surface-variant p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <h3 className="font-display text-2xl font-bold text-on-surface">
            Evolución de {item.studentName}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-9 h-9 rounded-lg bg-surface-container-high text-on-surface hover:bg-pencil-orange hover:text-pure-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-display">
            <span className="text-on-surface-variant">{item.role}</span>
            <span className="text-electric-lime font-bold tabular-nums">{item.hoursLogged}</span>
          </div>

          <div className="relative w-full h-72 sm:h-96 rounded-xl overflow-hidden bg-graphite-base select-none shadow-[4px_4px_0px_#0A0A0C]">
            <div className="absolute inset-0">
              <SketchImage
                src={item.afterImage}
                alt={item.afterAlt}
                fallbackType={item.afterFallbackKey}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <SketchImage
                src={item.beforeImage}
                alt={item.beforeAlt}
                fallbackType={item.beforeFallbackKey}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="absolute top-0 bottom-0 w-0.5 bg-pencil-orange shadow-[0_0_8px_#0A0A0C] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-pencil-orange text-pure-white flex items-center justify-center shadow-[2px_2px_0px_#0A0A0C] font-display text-xs font-bold">
                ↔
              </div>
            </div>

            <span className="absolute top-3 left-3 bg-carbon-black/85 text-on-surface font-display text-xs font-bold px-2.5 py-1 rounded">
              {item.beforeLabel}
            </span>
            <span className="absolute top-3 right-3 bg-pencil-orange text-pure-white font-display text-xs font-bold px-2.5 py-1 rounded">
              {item.afterLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-display text-sketch-lead shrink-0">{item.beforeLabel}</span>
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Deslizador comparativo antes y después"
              className="w-full accent-pencil-orange cursor-pointer"
            />
            <span className="text-xs font-display text-pencil-orange font-bold shrink-0">
              {item.afterLabel}
            </span>
          </div>

          <div className="bg-surface-container-low p-4 rounded-xl space-y-2">
            <p className="font-body text-sm text-on-surface italic">{item.quote}</p>
            <p className="font-body text-xs text-sketch-lead">
              <strong className="text-electric-lime font-display">Nota del mentor:</strong>{' '}
              {item.mentorNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
