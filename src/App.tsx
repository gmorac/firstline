import { useEffect, useState } from 'react';
import { CheckoutScreen } from './components/CheckoutScreen';
import { DiagnosisSection } from './components/DiagnosisSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MethodologySection } from './components/MethodologySection';
import { GalleryLightboxModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { SessionScreen } from './components/SessionScreen';
import { TestimonialsAndPricing } from './components/TestimonialsAndPricing';
import { ValueSection } from './components/ValueSection';
import { WelcomeScreen } from './components/WelcomeScreen';
import {
  BillingCycle,
  EvolutionItem,
  FlowScreen,
  PRICING_TIERS,
  PricingTier,
  RegisteredUser,
  SubscriptionOrder,
} from './data/firstlineData';

export default function App() {
  const [screen, setScreen] = useState<FlowScreen>('landing');
  const [checkoutSelection, setCheckoutSelection] = useState<{
    tier: PricingTier;
    cycle: BillingCycle;
  }>({
    tier: PRICING_TIERS[1],
    cycle: 'monthly',
  });
  const [registeredUser, setRegisteredUser] = useState<RegisteredUser | null>(null);
  const [subscriptionOrder, setSubscriptionOrder] = useState<SubscriptionOrder | null>(null);
  const [selectedEvolution, setSelectedEvolution] = useState<EvolutionItem | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStartCheckout = (tier: PricingTier, cycle: BillingCycle) => {
    setCheckoutSelection({ tier, cycle });
    setScreen('checkout');
  };

  const handleCompleteCheckout = (user: RegisteredUser, order: SubscriptionOrder) => {
    setRegisteredUser(user);
    setSubscriptionOrder(order);
    setScreen('welcome');
  };

  if (screen === 'checkout') {
    return (
      <CheckoutScreen
        initialTier={checkoutSelection.tier}
        initialCycle={checkoutSelection.cycle}
        initialUser={registeredUser}
        onBackToLanding={() => setScreen('landing')}
        onCompleteCheckout={handleCompleteCheckout}
      />
    );
  }

  if (screen === 'welcome' && registeredUser && subscriptionOrder) {
    return (
      <WelcomeScreen
        user={registeredUser}
        order={subscriptionOrder}
        onEnterSession={() => setScreen('session')}
      />
    );
  }

  if (screen === 'session' && registeredUser && subscriptionOrder) {
    return (
      <SessionScreen
        user={registeredUser}
        order={subscriptionOrder}
        onBackToLanding={() => setScreen('landing')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-pencil-orange focus:text-carbon-black focus:font-bold focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-pure-white"
      >
        Saltar al contenido principal
      </a>

      <Navbar onJoinClick={() => scrollToSection('planes')} />

      <main id="main-content" className="w-full pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full text-on-surface">
          <HeroSection
            onJoinClick={() => scrollToSection('planes')}
            onHowItWorksClick={() => scrollToSection('como-funciona')}
          />

          <DiagnosisSection />

          <ValueSection onExplorePlans={() => scrollToSection('planes')} />

          <MethodologySection onStartStep={() => scrollToSection('planes')} />

          <GallerySection onSelectEvolution={(item) => setSelectedEvolution(item)} />

          <TestimonialsAndPricing onSelectPlan={handleStartCheckout} />
        </div>
      </main>

      <Footer />

      {selectedEvolution && (
        <GalleryLightboxModal
          item={selectedEvolution}
          onClose={() => setSelectedEvolution(null)}
        />
      )}
    </div>
  );
}
