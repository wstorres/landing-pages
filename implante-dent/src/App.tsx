import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import BenefitsSection from '@/components/BenefitsSection';
import TreatmentsSection from '@/components/TreatmentsSection';
import ProcessSection from '@/components/ProcessSection';
import DifferentialsSection from '@/components/DifferentialsSection';
import GallerySection from '@/components/GallerySection';
import FaqSection from '@/components/FaqSection';
import FinalCtaSection from '@/components/FinalCtaSection';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import MobileCtaBar from '@/components/MobileCtaBar';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <BenefitsSection />
        <TreatmentsSection />
        <ProcessSection />
        <DifferentialsSection />
        <GallerySection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileCtaBar />
    </div>
  );
}
