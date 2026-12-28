import { lazy, Suspense } from 'react';
import Header from '@/components/Header';
import AnnouncementStrip from '@/components/AnnouncementStrip';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import MobileCtaBar from '@/components/MobileCtaBar';
import DemoBanner from '@/components/DemoBanner';
import TrackingScripts from '@/components/TrackingScripts';

const SpecialtiesSection = lazy(() => import('@/components/SpecialtiesSection'));
const AuthoritySection = lazy(() => import('@/components/AuthoritySection'));
const AboutSection = lazy(() =>
  import('@/components/OptionalSections').then((m) => ({ default: m.AboutSection }))
);
const HowItWorksSection = lazy(() =>
  import('@/components/OptionalSections').then((m) => ({ default: m.HowItWorksSection }))
);
const FaqSection = lazy(() =>
  import('@/components/OptionalSections').then((m) => ({ default: m.FaqSection }))
);
const ContactSection = lazy(() =>
  import('@/components/OptionalSections').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() => import('@/components/Footer'));
const PrivacyPage = lazy(() => import('@/components/PrivacyPage'));

export default function App() {
  const isPrivacyPage =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/privacidade';

  if (isPrivacyPage) {
    return (
      <>
        <TrackingScripts />
        <Suspense fallback={null}>
          <PrivacyPage />
        </Suspense>
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner />
      <TrackingScripts />
      <Header />
      <main className="flex-1">
        <AnnouncementStrip />
        <Hero />
        <TrustBar />
        <Suspense fallback={null}>
          <AuthoritySection />
          <AboutSection />
          <SpecialtiesSection />
          <HowItWorksSection />
          <FaqSection />
          <ContactSection />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <WhatsAppFloat />
      <MobileCtaBar />
    </div>
  );
}
