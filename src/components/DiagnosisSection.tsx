import { Check, CheckCircle2, EyeOff, Frown, Minus, SearchX, X } from 'lucide-react';

export function DiagnosisSection() {
  return (
    <section
      className="w-full bg-surface-container-low py-24 px-6 lg:px-12"
      aria-label="Diagnóstico y problemas habituales"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <span className="font-display text-xs text-pencil-orange tracking-widest uppercase font-bold">
            DIAGNÓSTICO SINCERO
          </span>
          <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface font-bold tracking-[-0.02em] mt-1 [text-wrap:balance]">
            ¿Amas dibujar pero sientes que la hoja en blanco te intimida?
          </h2>
          <p className="font-body text-lg text-on-surface-variant mt-3">
            El 92% de las personas que abandonan el dibujo no carecen de talento: carecen de un
            método amable que elimine el miedo a equivocarse en el papel.
          </p>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-surface-container p-6 rounded-xl shadow-[4px_4px_0px_#0A0A0C] space-y-3">
            <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-error">
              <Frown className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl text-on-surface font-bold">
              El mito del "don natural"
            </h3>
            <p className="font-body text-base text-sketch-lead leading-relaxed">
              Creer que sólo quienes nacieron con una libreta en la mano pueden hacer arte
              figurativo. El dibujo tradicional es 90% entrenamiento visual y 10% práctica repetida.
            </p>
          </div>

          <div className="bg-surface-container p-6 rounded-xl shadow-[4px_4px_0px_#0A0A0C] space-y-3">
            <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-pencil-orange">
              <SearchX className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl text-on-surface font-bold">
              Sobrecarga de tutoriales inconexos
            </h3>
            <p className="font-body text-base text-sketch-lead leading-relaxed">
              Ver cientos de videos en redes sociales sin saber por dónde empezar, saltando de
              anatomía avanzada a perspectiva sin haber dominado el pulso de la línea.
            </p>
          </div>

          <div className="bg-surface-container p-6 rounded-xl shadow-[4px_4px_0px_#0A0A0C] space-y-3">
            <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-cerulean-blue">
              <EyeOff className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl text-on-surface font-bold">
              Dibujar en total soledad
            </h3>
            <p className="font-body text-base text-sketch-lead leading-relaxed">
              Sin nadie que te diga por qué esa sombra se ve plana o cómo corregir la curvatura de
              la mandíbula sin juzgarte ni desanimarte.
            </p>
          </div>
        </div>

        {/* Asymmetrical Comparative Module: Solo vs Firstline */}
        <div className="bg-surface-container-lowest rounded-xl p-6 lg:p-10 shadow-[6px_6px_0px_#0A0A0C]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="space-y-4 p-4 sm:p-6 rounded-lg bg-surface-container-low/40">
              <div className="flex items-center gap-2 text-sketch-lead">
                <X className="w-5 h-5 text-error shrink-0" aria-hidden="true" />
                <span className="font-display text-base font-bold tracking-wider uppercase">
                  Aprender solo por internet
                </span>
              </div>
              <ul className="space-y-3 font-body text-base text-sketch-lead">
                <li className="flex items-start gap-2.5">
                  <Minus className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Cuadernos llenos de hojas arrancadas por la frustración del primer trazo.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Elegir materiales costosos recomendados sin saber cómo usarlos adecuadamente.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Cero feedback constructivo: no sabes qué corregir ni en qué enfocarte.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-4 p-4 sm:p-6 rounded-lg bg-pencil-orange/10 relative overflow-hidden">
              <div className="flex items-center gap-2 text-pencil-orange">
                <CheckCircle2 className="w-5 h-5 text-electric-lime shrink-0" aria-hidden="true" />
                <span className="font-display text-base font-bold tracking-wider uppercase text-pencil-orange">
                  Con Firstline - Paso a Trazo
                </span>
              </div>
              <ul className="space-y-3 font-body text-base text-on-surface">
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-electric-lime shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Ruta secuencial:</strong> Sabes con exactitud qué ejercicio hacer cada
                    mañana en 15 minutos.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-electric-lime shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Comunidad cálida:</strong> Cientos de principiantes celebrando tus
                    trazos y compartiendo errores comunes.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-electric-lime shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Revisiones de mentores:</strong> Correcciones en video dibujadas sobre
                    tus propios bocetos.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
