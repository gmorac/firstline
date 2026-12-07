import { ArrowLeft, Check, CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  BillingCycle,
  PRICING_TIERS,
  PricingTier,
  RegisteredUser,
  SubscriptionOrder,
} from '../data/firstlineData';
import { BrandLogoMark } from './SketchImage';

interface CheckoutScreenProps {
  initialTier: PricingTier;
  initialCycle: BillingCycle;
  initialUser: RegisteredUser | null;
  onBackToLanding: () => void;
  onCompleteCheckout: (user: RegisteredUser, order: SubscriptionOrder) => void;
}

export function CheckoutScreen({
  initialTier,
  initialCycle,
  initialUser,
  onBackToLanding,
  onCompleteCheckout,
}: CheckoutScreenProps) {
  const [selectedTierId, setSelectedTierId] = useState<PricingTier['id']>(initialTier.id);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(initialCycle);

  const [name, setName] = useState(initialUser?.name ?? '');
  const [email, setEmail] = useState(initialUser?.email ?? '');
  const [level, setLevel] = useState(
    initialUser?.level ?? 'Principiante total (nunca dibujé en serio)',
  );

  const [cardHolder, setCardHolder] = useState(initialUser?.name ?? '');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('842');

  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const activeTier = PRICING_TIERS.find((t) => t.id === selectedTierId) ?? PRICING_TIERS[1];

  const amountLabel =
    billingCycle === 'monthly'
      ? `$${activeTier.monthlyPrice} USD / mes`
      : activeTier.id === 'monthly-tier'
        ? '$180 USD / año ($15/mes)'
        : `${activeTier.annualPriceLabel} USD / año`;

  const ctaPrice =
    billingCycle === 'monthly'
      ? `$${activeTier.monthlyPrice}/mes`
      : activeTier.id === 'monthly-tier'
        ? '$180/año'
        : `${activeTier.annualPriceLabel}/año`;

  const formatCardNumber = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedHolder = cardHolder.trim();
    const digits = cardNumber.replace(/\D/g, '');
    const expiryDigits = cardExpiry.replace(/\D/g, '');
    const cvcDigits = cardCvc.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Ingresa tu nombre completo para registrar tu libreta de alumno.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Ingresa un correo electrónico válido para activar tu acceso.');
      return;
    }
    if (trimmedHolder.length < 2) {
      setError('Ingresa el nombre del titular de la tarjeta.');
      return;
    }
    if (digits.length < 16) {
      setError('Ingresa los 16 dígitos de la tarjeta de prueba.');
      return;
    }
    if (expiryDigits.length < 4) {
      setError('Ingresa la fecha de vencimiento en formato MM/AA.');
      return;
    }
    if (cvcDigits.length < 3) {
      setError('Ingresa un código CVC de 3 o 4 dígitos.');
      return;
    }

    setError('');
    setIsProcessing(true);

    const user: RegisteredUser = {
      name: trimmedName,
      email: trimmedEmail,
      level,
    };

    const order: SubscriptionOrder = {
      folio: `FL-2025-${Math.floor(1000 + Math.random() * 9000)}`,
      tier: activeTier,
      billingCycle,
      amountLabel,
      createdAt: new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      cardLast4: digits.slice(-4),
    };

    window.setTimeout(() => {
      setIsProcessing(false);
      onCompleteCheckout(user, order);
    }, 450);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* Top Bar */}
      <header className="w-full border-b border-surface-variant bg-surface/90 backdrop-blur-xl sticky top-0 z-30">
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
            <span className="text-pencil-orange font-bold">01. Registro y Pago</span>
            <span aria-hidden="true">→</span>
            <span>02. Confirmación</span>
            <span aria-hidden="true">→</span>
            <span>03. Sesión de Formación</span>
          </div>

          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-on-surface font-display text-xs font-bold shadow-[2px_2px_0px_#0A0A0C] hover:bg-surface-bright transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a la landing</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 py-12">
        <div className="max-w-2xl mb-10">
          <span className="font-display text-xs text-pencil-orange tracking-widest uppercase font-bold">
            CHECKOUT E INSCRIPCIÓN
          </span>
          <h1 className="font-display text-3xl sm:text-[40px] sm:leading-[48px] text-on-surface font-bold tracking-[-0.02em] mt-1 [text-wrap:balance]">
            Crea tu cuenta de alumno y activa tu membresía
          </h1>
          <p className="font-body text-base text-on-surface-variant mt-2">
            Completa tus datos para registrar tu libreta y entrar de inmediato a tu primera sesión.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Registration + Payment (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Block 1: User Registration */}
            <section className="bg-surface-container rounded-xl p-6 sm:p-8 shadow-[6px_6px_0px_#0A0A0C] space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-on-surface">
                  01. Registro del dibujante
                </h2>
                <span className="font-display text-xs text-electric-lime font-semibold">
                  Sin experiencia requerida
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block font-display text-xs font-bold text-on-surface mb-1.5"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!cardHolder) setCardHolder(e.target.value);
                    }}
                    placeholder="Ej. Valeria Mendoza"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-surface-variant text-on-surface placeholder:text-sketch-lead focus:outline-none focus:border-pencil-orange"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block font-display text-xs font-bold text-on-surface mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="valeria@ejemplo.com"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-surface-variant text-on-surface placeholder:text-sketch-lead focus:outline-none focus:border-pencil-orange"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-level"
                    className="block font-display text-xs font-bold text-on-surface mb-1.5"
                  >
                    Nivel de partida
                  </label>
                  <select
                    id="checkout-level"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-surface-variant text-on-surface focus:outline-none focus:border-pencil-orange"
                  >
                    <option value="Principiante total (nunca dibujé en serio)">
                      Principiante total (nunca dibujé en serio)
                    </option>
                    <option value="Retomando el lápiz después de años">
                      Retomando el lápiz después de años
                    </option>
                    <option value="Dibujante ocasional buscando método">
                      Dibujante ocasional buscando método
                    </option>
                  </select>
                </div>
              </div>
            </section>

            {/* Block 2: Plan & Simulated Payment */}
            <section className="bg-surface-container rounded-xl p-6 sm:p-8 shadow-[6px_6px_0px_#0A0A0C] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-on-surface">
                  02. Plan y método de pago
                </h2>
                <div className="flex items-center gap-1 bg-surface-container-high p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-3 py-1.5 rounded text-xs font-display font-bold cursor-pointer transition-colors ${
                      billingCycle === 'monthly'
                        ? 'bg-surface text-on-surface'
                        : 'text-sketch-lead hover:text-on-surface'
                    }`}
                  >
                    Mensual
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle('annual')}
                    className={`px-3 py-1.5 rounded text-xs font-display font-bold cursor-pointer transition-colors ${
                      billingCycle === 'annual'
                        ? 'bg-pencil-orange text-pure-white'
                        : 'text-sketch-lead hover:text-on-surface'
                    }`}
                  >
                    Anual (-20%)
                  </button>
                </div>
              </div>

              {/* Tier Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRICING_TIERS.map((tier) => {
                  const isSelected = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-pencil-orange/15 border-pencil-orange shadow-[3px_3px_0px_#0A0A0C]'
                          : 'bg-surface-container-low border-surface-variant hover:border-sketch-lead'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-sm text-on-surface">
                          {tier.name}
                        </span>
                        {tier.isRecommended && (
                          <span className="text-[10px] font-display font-bold text-pencil-orange uppercase">
                            Popular
                          </span>
                        )}
                      </div>
                      <div className="font-display text-base font-bold text-electric-lime mt-1 tabular-nums">
                        {billingCycle === 'monthly'
                          ? `$${tier.monthlyPrice} / mes`
                          : `${tier.annualPriceLabel} ${tier.id === 'monthly-tier' ? '/ mes' : '/ año'}`}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Simulated Card Fields */}
              <div className="pt-2 space-y-4">
                <div className="flex items-center justify-between text-xs font-display text-sketch-lead">
                  <span className="flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-cerulean-blue" aria-hidden="true" />
                    <span>Tarjeta de prueba simulada (sin cargo real)</span>
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="card-holder"
                    className="block font-display text-xs font-bold text-on-surface mb-1.5"
                  >
                    Titular de la tarjeta
                  </label>
                  <input
                    id="card-holder"
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="Nombre como aparece en la tarjeta"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-surface-variant text-on-surface placeholder:text-sketch-lead focus:outline-none focus:border-pencil-orange"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="card-number"
                    className="block font-display text-xs font-bold text-on-surface mb-1.5"
                  >
                    Número de tarjeta
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="4242 4242 4242 4242"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-surface-variant text-on-surface font-display tabular-nums placeholder:text-sketch-lead focus:outline-none focus:border-pencil-orange"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="card-expiry"
                      className="block font-display text-xs font-bold text-on-surface mb-1.5"
                    >
                      Vencimiento (MM/AA)
                    </label>
                    <input
                      id="card-expiry"
                      type="text"
                      inputMode="numeric"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                      placeholder="08/29"
                      className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-surface-variant text-on-surface font-display tabular-nums placeholder:text-sketch-lead focus:outline-none focus:border-pencil-orange"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-cvc"
                      className="block font-display text-xs font-bold text-on-surface mb-1.5"
                    >
                      CVC
                    </label>
                    <input
                      id="card-cvc"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="842"
                      className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-surface-variant text-on-surface font-display tabular-nums placeholder:text-sketch-lead focus:outline-none focus:border-pencil-orange"
                      required
                    />
                  </div>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-error font-body font-medium bg-error-container/30 px-4 py-2.5 rounded-lg"
                >
                  {error}
                </p>
              )}
            </section>
          </div>

          {/* Right Column: Order Summary (5 cols) */}
          <aside className="lg:col-span-5 bg-surface-container-high rounded-xl p-6 sm:p-8 shadow-[8px_8px_0px_#0A0A0C] space-y-6 lg:sticky lg:top-28">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-xs text-pencil-orange font-bold uppercase tracking-wider">
                Resumen de suscripción
              </span>
              <span className="font-display text-xs text-sketch-lead">
                {billingCycle === 'monthly' ? 'Ciclo Mensual' : 'Ciclo Anual'}
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-on-surface">{activeTier.name}</h3>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                {activeTier.description}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-surface-container-lowest flex items-baseline justify-between gap-2">
              <span className="font-display text-sm text-sketch-lead">Total a confirmar</span>
              <span className="font-display text-2xl font-bold text-electric-lime tabular-nums">
                {amountLabel}
              </span>
            </div>

            <ul className="space-y-2.5 font-body text-sm text-on-surface">
              {activeTier.features
                .filter((f) => f.included)
                .map((feat) => (
                  <li key={feat.text} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-electric-lime shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat.text}</span>
                  </li>
                ))}
            </ul>

            <div className="space-y-3 pt-2">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-pencil-orange text-pure-white font-display text-base font-bold py-4 px-6 rounded-lg shadow-[4px_4px_0px_#0A0A0C] hover:shadow-[6px_6px_0px_#0A0A0C] hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-70 transition-all cursor-pointer"
              >
                {isProcessing
                  ? 'Confirmando suscripción...'
                  : `Adquirir suscripción · ${ctaPrice}`}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-sketch-lead font-display">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-electric-lime" aria-hidden="true" />
                  Garantía 14 días
                </span>
                <span className="inline-flex items-center gap-1">
                  <Lock className="w-4 h-4 text-electric-lime" aria-hidden="true" />
                  Cancelación libre
                </span>
              </div>
            </div>
          </aside>
        </form>
      </main>
    </div>
  );
}
