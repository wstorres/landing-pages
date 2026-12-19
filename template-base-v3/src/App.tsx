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

export default function App() {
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
