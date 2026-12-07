import { ArrowRight, BadgeCheck, Lightbulb, Pencil, PlayCircle } from 'lucide-react';
import { HERO_ARTWORK_URL } from '../data/firstlineData';
import { SketchImage } from './SketchImage';

interface HeroSectionProps {
  onJoinClick: () => void;
  onHowItWorksClick: () => void;
}

export function HeroSection({ onJoinClick, onHowItWorksClick }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-12 pb-24 px-6 lg:px-12 max-w-7xl mx-auto w-full"
    >
      {/* Ambient Kinetic Glows */}
      <div className="absolute -top-24 -left-20 w-96 h-96 bg-pencil-orange/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[30rem] h-[30rem] bg-cerulean-blue/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Hero Narrative (7 cols) */}
        <div className="lg:col-span-7 space-y-6 z-10">
          {/* Live Community Kicker */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high text-pencil-orange font-display text-xs font-semibold tracking-wider shadow-[2px_2px_0px_#0A0A0C]">
            <Pencil className="w-3.5 h-3.5 text-pencil-orange shrink-0" aria-hidden="true" />
            <span>NUEVA CONVOCATORIA 2025 ABIERTA</span>
            <span className="text-sketch-lead" aria-hidden="true">
              /
            </span>
            <span className="text-on-surface">Comunidad Activa</span>
          </div>

          {/* Monumental Hero Title */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] text-on-surface font-bold tracking-[-0.025em] leading-[1.08] [text-wrap:balance]">
            Aprende a dibujar{' '}
            <br className="hidden sm:inline" />
            <span className="relative inline-block text-pencil-orange underline decoration-pencil-orange/45 decoration-wavy decoration-2 underline-offset-4">
              desde cero.
            </span>
            <br />
            Tu primer trazo <br className="hidden sm:inline" />
            empieza aquí.
          </h1>

          {/* Warm Subtitle */}
          <p className="font-body text-lg sm:text-xl text-on-surface-variant max-w-xl leading-relaxed">
            Una comunidad cálida y guiada para amantes del dibujo tradicional que nunca supieron por
            dónde empezar. Sin frustración, a tu propio ritmo y con acompañamiento real de mentores.
          </p>

          {/* CTA Action Hub */}
          <div className="pt-1 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onJoinClick}
              className="group inline-flex items-center gap-2 bg-pencil-orange text-pure-white font-display text-base font-bold px-8 py-4 rounded-lg shadow-[4px_4px_0px_#0A0A0C] hover:shadow-[6px_6px_0px_#0A0A0C] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Unirme a la comunidad</span>
              <ArrowRight
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onHowItWorksClick}
              className="inline-flex items-center gap-2 bg-surface-container-high text-on-surface font-display text-base font-bold px-6 py-4 rounded-lg shadow-[2px_2px_0px_#0A0A0C] hover:bg-surface-bright transition-all cursor-pointer whitespace-nowrap"
            >
              <PlayCircle className="w-5 h-5 text-cerulean-blue" aria-hidden="true" />
              <span>Ver cómo funciona</span>
            </button>
          </div>

          {/* Social Proof Stats */}
          <div className="pt-3 flex flex-wrap items-center gap-6 text-sketch-lead">
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2.5">
                <span className="w-8 h-8 rounded-full bg-graphite-elevated flex items-center justify-center text-xs font-display font-bold text-electric-lime shadow-[2px_2px_0px_#0A0A0C]">
                  M
                </span>
                <span className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-xs font-display font-bold text-pencil-orange shadow-[2px_2px_0px_#0A0A0C]">
                  L
                </span>
                <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-display font-bold text-on-primary shadow-[2px_2px_0px_#0A0A0C]">
                  K
                </span>
              </div>
              <div className="font-display text-sm text-on-surface font-bold tracking-tight tabular-nums">
                +2,400{' '}
                <span className="font-body font-normal text-sketch-lead">dibujantes activos</span>
              </div>
            </div>

            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-surface-variant" aria-hidden="true" />

            <div className="flex items-center gap-1.5 font-display text-xs font-semibold text-on-surface">
              <BadgeCheck className="w-[18px] h-[18px] text-electric-lime shrink-0" aria-hidden="true" />
              <span>Sin experiencia previa requerida</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Artboard (5 cols) */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0">
          <div className="relative bg-graphite-surface rounded-xl p-4 shadow-[8px_8px_0px_#0A0A0C] transform lg:rotate-1 hover:rotate-0 transition-transform duration-300">
            {/* Floating Status Tag */}
            <div className="absolute -top-4 -right-3 z-20 bg-electric-lime text-carbon-black font-display text-xs px-3.5 py-1.5 rounded-md shadow-[3px_3px_0px_#0A0A0C] flex items-center gap-1.5 font-bold">
              <Pencil className="w-4 h-4" aria-hidden="true" />
              <span>EJERCICIO EN VIVO: DÍA 14</span>
            </div>

            {/* Sketch Process Image */}
            <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-graphite-base">
              <SketchImage
                src={HERO_ARTWORK_URL}
                alt="Fotografía en primer plano de un dibujo tradicional en grafito sobre papel marfil mostrando estudio anatómico de ojos humanos con líneas guía naranja y lápices mecánicos."
                fallbackType="hero"
                className="w-full h-full object-cover"
              />

              {/* Graphic Annotation Overlay */}
              <div className="absolute bottom-3 left-3 right-3 bg-surface-container-lowest/90 backdrop-blur-md p-3 rounded-lg flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-xs text-pencil-orange font-bold">
                    Línea de Acción y Volumen
                  </p>
                  <p className="font-body text-xs text-sketch-lead">
                    Práctica guiada por el mentor Carlos G.
                  </p>
                </div>
                <div className="flex items-center gap-1 text-electric-lime font-display text-xs font-semibold shrink-0">
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                  <span>8B Grafito</span>
                </div>
              </div>
            </div>

            {/* Bottom Micro Toolstrip */}
            <div className="mt-3 flex items-center justify-between px-1 text-xs font-display text-sketch-lead">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-pencil-orange" aria-hidden="true" />
                <span>Construcción gestual</span>
              </div>
              <div className="tabular-nums">Semana 02 / Módulo Base</div>
            </div>
          </div>

          {/* Overlapping Quick Tip Sticky */}
          <div className="absolute -bottom-6 -left-6 bg-paper-card text-carbon-black p-4 rounded-lg shadow-[6px_6px_0px_#0A0A0C] max-w-xs hidden md:block transform -rotate-3 hover:rotate-0 transition-transform">
            <div className="flex items-center gap-2 mb-1">
              <Lightbulb className="w-[18px] h-[18px] text-pencil-orange" aria-hidden="true" />
              <span className="font-display text-xs font-bold tracking-wide">
                Regla #1 Firstline
              </span>
            </div>
            <p className="font-body text-sm font-semibold leading-snug">
              "No dibujes lo que crees que ves; dibuja la luz, la sombra y el peso del objeto."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
