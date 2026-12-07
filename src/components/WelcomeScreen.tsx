import { ArrowRight, BadgeCheck, Check, Pencil } from 'lucide-react';
import { RegisteredUser, SubscriptionOrder } from '../data/firstlineData';
import { BrandLogoMark } from './SketchImage';

interface WelcomeScreenProps {
  user: RegisteredUser;
  order: SubscriptionOrder;
  onEnterSession: () => void;
}

export function WelcomeScreen({ user, order, onEnterSession }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <header className="w-full border-b border-surface-variant bg-surface/90">
        <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogoMark className="h-8 w-auto object-contain" />
            <span className="font-display text-xl text-on-surface font-bold tracking-tight">
              Firstline{' '}
              <span className="text-pencil-orange text-xs font-semibold tracking-wider ml-1">
                Paso a Trazo
              </span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-display text-sketch-lead">
            <span>01. Registro y Pago</span>
            <span aria-hidden="true">→</span>
            <span className="text-electric-lime font-bold">02. Confirmación</span>
            <span aria-hidden="true">→</span>
            <span>03. Sesión de Formación</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-14 flex items-center">
        <div className="w-full bg-surface-container rounded-2xl p-8 sm:p-12 shadow-[8px_8px_0px_#0A0A0C] space-y-8 relative overflow-hidden">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric-lime/15 text-electric-lime font-display text-xs font-bold">
              <BadgeCheck className="w-4 h-4" aria-hidden="true" />
              <span>SUSCRIPCIÓN CONFIRMADA · FOLIO {order.folio}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-on-surface tracking-[-0.02em] leading-[1.1] [text-wrap:balance]">
              ¡Bienvenido a Firstline,{' '}
              <span className="text-pencil-orange">{user.name}</span>!
            </h1>

            <p className="font-body text-lg text-on-surface-variant max-w-2xl">
              Tu registro y membresía han quedado activos. Tu libreta digital está preparada para
              comenzar tu formación desde el primer trazo.
            </p>
          </div>

          {/* Plan Confirmation Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-lowest p-6 rounded-xl">
            <div className="space-y-1">
              <div className="font-display text-xs text-sketch-lead">Plan adquirido</div>
              <div className="font-display text-lg font-bold text-on-surface">
                {order.tier.name}
              </div>
              <div className="font-display text-xs text-pencil-orange font-semibold tabular-nums">
                {order.amountLabel}
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-display text-xs text-sketch-lead">Alumno registrado</div>
              <div className="font-display text-base font-bold text-on-surface">{user.email}</div>
              <div className="font-body text-xs text-sketch-lead">{user.level}</div>
            </div>

            <div className="space-y-1">
              <div className="font-display text-xs text-sketch-lead">Fecha de activación</div>
              <div className="font-display text-sm font-semibold text-on-surface tabular-nums">
                {order.createdAt}
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-display text-xs text-sketch-lead">Método confirmado</div>
              <div className="font-display text-sm font-semibold text-on-surface tabular-nums">
                Tarjeta terminada en •••• {order.cardLast4}
              </div>
            </div>
          </div>

          {/* Starter Checklist */}
          <div className="bg-surface-container-low p-5 rounded-xl space-y-3">
            <div className="font-display text-sm font-bold text-on-surface flex items-center gap-2">
              <Pencil className="w-4 h-4 text-pencil-orange" aria-hidden="true" />
              <span>Todo listo para iniciar tu formación</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-body text-on-surface-variant">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-electric-lime shrink-0" aria-hidden="true" />
                <span>4 módulos base desbloqueados</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-electric-lime shrink-0" aria-hidden="true" />
                <span>Guía de lápices HB, 2B y 4B</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-electric-lime shrink-0" aria-hidden="true" />
                <span>Libreta de prácticas preparada</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-electric-lime shrink-0" aria-hidden="true" />
                <span>Acceso inmediato a tu sesión</span>
              </li>
            </ul>
          </div>

          {/* Primary CTA to enter training session */}
          <div className="pt-2">
            <button
              type="button"
              onClick={onEnterSession}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-pencil-orange text-pure-white font-display text-base font-bold px-8 py-4 rounded-lg shadow-[4px_4px_0px_#0A0A0C] hover:shadow-[6px_6px_0px_#0A0A0C] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Ingresar a mi sesión de formación</span>
              <ArrowRight
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
