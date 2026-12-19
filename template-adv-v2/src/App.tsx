import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import {
  AboutSection,
  ContactSection,
  FaqSection,
  HowItWorksSection,
} from '@/components/OptionalSections';
import RecommendationsSection from '@/components/RecommendationsSection';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import MobileCtaBar from '@/components/MobileCtaBar';
import ConfigBanner from '@/components/ConfigBanner';
import TrackingScripts from '@/components/TrackingScripts';
import PrivacyPage from '@/components/PrivacyPage';

export default function App() {
  const isPrivacyPage =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/privacidade';

  if (isPrivacyPage) {
    return (
      <>
        <TrackingScripts />
        <PrivacyPage />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <ConfigBanner />
      <TrackingScripts />
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <AboutSection />
        <RecommendationsSection />
        <HowItWorksSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileCtaBar />
    </div>
  );
}
