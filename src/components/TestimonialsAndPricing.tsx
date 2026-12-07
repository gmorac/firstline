import {
  Check,
  Lock,
  Pencil,
  ShieldCheck,
  Star,
  X,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { PRICING_TIERS, PricingTier, TESTIMONIALS } from '../data/firstlineData';

interface TestimonialsAndPricingProps {
  onSelectPlan: (tier: PricingTier, billingCycle: 'monthly' | 'annual') => void;
}

export function TestimonialsAndPricing({ onSelectPlan }: TestimonialsAndPricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <>
      {/* 6. TESTIMONIOS */}
      <section
        id="testimonios"
        className="w-full bg-surface-container-low py-24 px-6 lg:px-12"
        aria-label="Testimonios de alumnos"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="font-display text-xs text-cerulean-blue tracking-widest uppercase font-bold">
              HISTORIAS DE TRAZO
            </span>
            <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface font-bold tracking-[-0.02em] mt-1 [text-wrap:balance]">
              Lo que dicen quienes ya rompieron el miedo a la hoja
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="bg-surface-container p-6 rounded-xl shadow-[4px_4px_0px_#0A0A0C] flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex text-pencil-orange gap-1" aria-label="Calificación 5 de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-pencil-orange text-pencil-orange"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-base text-on-surface italic leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 bg-surface-container-low/40 p-2.5 rounded-lg">
                  <div
                    className={`w-10 h-10 rounded-full font-display text-sm flex items-center justify-center font-bold shrink-0 ${item.avatarBg} ${item.avatarText}`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <div className="font-display text-sm text-on-surface font-bold">
                      {item.name}
                    </div>
                    <div className="font-body text-xs text-sketch-lead">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PLANES DE SUSCRIPCIÓN */}
      <section
        id="planes"
        className="py-24 px-6 lg:px-12 max-w-7xl mx-auto w-full"
        aria-label="Planes de membresía"
      >
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-display text-xs text-pencil-orange tracking-widest uppercase font-bold">
            MEMBRESÍAS ACCESIBLES
          </span>
          <h2 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface font-bold tracking-[-0.02em] mt-1 [text-wrap:balance]">
            Empieza hoy a transformar tus trazos
          </h2>
          <p className="font-body text-base text-sketch-lead mt-3">
            Sin contratos forzosos. Cancela en cualquier momento con un solo clic.
          </p>

          {/* Billing Cycle Toggle */}
          <div
            className="mt-8 inline-flex items-center gap-2 p-1.5 rounded-full bg-surface-container-high shadow-[2px_2px_0px_#0A0A0C]"
            role="radiogroup"
            aria-label="Periodo de facturación"
          >
            <button
              type="button"
              role="radio"
              aria-checked={billingCycle === 'monthly'}
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-full font-display text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                billingCycle === 'monthly'
                  ? 'bg-surface text-on-surface shadow-[2px_2px_0px_#0A0A0C]'
                  : 'text-sketch-lead hover:text-on-surface'
              }`}
            >
              Facturación Mensual
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={billingCycle === 'annual'}
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2 rounded-full font-display text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                billingCycle === 'annual'
                  ? 'bg-surface text-on-surface shadow-[2px_2px_0px_#0A0A0C]'
                  : 'text-sketch-lead hover:text-on-surface'
              }`}
            >
              <span>Anual</span>
              <span className="bg-pencil-orange text-pure-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                Ahorra 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isRecommended = Boolean(tier.isRecommended);
            const displayPrice =
              billingCycle === 'monthly' ? `$${tier.monthlyPrice}` : tier.annualPriceLabel;
            const periodLabel = billingCycle === 'monthly' ? '/ mes' : tier.annualSubLabel;

            return (
              <div
                key={tier.id}
                className={`relative rounded-xl p-8 sm:p-10 flex flex-col justify-between ${
                  isRecommended
                    ? 'bg-surface-container-high shadow-[8px_8px_0px_#0A0A0C]'
                    : 'bg-surface-container shadow-[4px_4px_0px_#0A0A0C]'
                }`}
              >
                {isRecommended && (
                  <div className="absolute -top-3.5 right-8 bg-pencil-orange text-pure-white font-display text-xs px-4 py-1 rounded-full shadow-[3px_3px_0px_#0A0A0C] font-bold uppercase tracking-wider">
                    MÁS POPULAR
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3
                      className={`font-display text-2xl font-bold ${
                        isRecommended ? 'text-pencil-orange' : 'text-on-surface'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full font-display text-xs font-semibold ${
                        isRecommended
                          ? 'bg-pencil-orange/20 text-pencil-orange font-bold'
                          : 'bg-surface-container-high text-sketch-lead'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <p
                    className={`font-body text-base ${
                      isRecommended ? 'text-on-surface-variant' : 'text-sketch-lead'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-display text-5xl font-bold text-on-surface tabular-nums">
                      {displayPrice}
                    </span>
                    <span className="font-body text-base text-sketch-lead tabular-nums">
                      {periodLabel}
                    </span>
                  </div>

                  <div
                    className={`w-full h-px my-4 ${
                      isRecommended ? 'bg-pencil-orange/30' : 'bg-surface-variant'
                    }`}
                  />

                  <ul className="space-y-3 font-body text-base text-on-surface">
                    {tier.features.map((feat) => (
                      <li
                        key={feat.text}
                        className={`flex items-start gap-2.5 ${
                          feat.included ? '' : 'text-sketch-lead'
                        }`}
                      >
                        {feat.included ? (
                          <Check
                            className="w-5 h-5 text-electric-lime shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <X
                            className="w-5 h-5 text-sketch-lead shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span className={feat.included ? '' : 'line-through'}>
                          {feat.boldPrefix ? (
                            <>
                              <strong>{feat.boldPrefix}</strong>
                              {feat.text.slice(feat.boldPrefix.length)}
                            </>
                          ) : (
                            feat.text
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier, billingCycle)}
                    className={`w-full inline-flex items-center justify-center font-display text-base font-bold py-4 rounded-lg transition-all cursor-pointer ${
                      isRecommended
                        ? 'bg-pencil-orange text-pure-white shadow-[4px_4px_0px_#0A0A0C] hover:shadow-[6px_6px_0px_#0A0A0C] hover:-translate-x-0.5 hover:-translate-y-0.5'
                        : 'bg-surface-container-high text-on-surface hover:text-pencil-orange shadow-[3px_3px_0px_#0A0A0C] hover:bg-surface-bright'
                    }`}
                  >
                    Unirme a la comunidad
                  </button>
                  {tier.guaranteeText && (
                    <p className="text-center font-body text-xs text-sketch-lead mt-2.5">
                      {tier.guaranteeText}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. CIERRE DE CONVERSIÓN FINAL */}
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="relative bg-surface-container-lowest rounded-2xl p-8 sm:p-12 lg:p-20 shadow-[10px_10px_0px_#0A0A0C] overflow-hidden text-center">
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[36rem] h-48 bg-pencil-orange/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pencil-orange/20 text-pencil-orange font-display text-xs font-bold">
              <Pencil className="w-4 h-4" aria-hidden="true" />
              <span>TU CUADERNO TE ESPERA</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-[56px] lg:leading-[62px] text-on-surface font-bold tracking-[-0.025em] [text-wrap:balance]">
              El dibujo que siempre soñaste hacer está a un solo trazo de distancia.
            </h2>

            <p className="font-body text-lg sm:text-xl text-on-surface-variant max-w-xl mx-auto">
              No necesitas experiencia, solo ganas. Únete hoy a Firstline y descubre de lo que tus
              manos son verdaderamente capaces.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onSelectPlan(PRICING_TIERS[1], billingCycle)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-pencil-orange text-pure-white font-display text-base font-bold px-10 py-5 rounded-lg shadow-[6px_6px_0px_#0A0A0C] hover:shadow-[8px_8px_0px_#0A0A0C] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Unirme a la comunidad</span>
                <Pencil className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-6 text-sketch-lead font-display text-xs">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-[18px] h-[18px] text-electric-lime" aria-hidden="true" />
                <span>Garantía de 14 días sin preguntas</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="w-[18px] h-[18px] text-electric-lime" aria-hidden="true" />
                <span>Pago seguro y encriptado</span>
              </div>
              <div className="flex items-center gap-1.5">
                <XCircle className="w-[18px] h-[18px] text-electric-lime" aria-hidden="true" />
                <span>Cancela cuando quieras</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
