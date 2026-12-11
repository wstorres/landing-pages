// Página inteira: header fixo + conteúdo em coluna que ocupa exatamente a tela
// (no desktop, tudo fica visível sem rolar) + botões fixos de WhatsApp.
import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import MobileCtaBar from '@/components/MobileCtaBar';
import ConfigBanner from '@/components/ConfigBanner';
import TrackingScripts from '@/components/TrackingScripts';

export default function App() {
  // Atualiza a altura da tela em unidades reais de celular (barras do navegador)
  useEffect(() => {
    const ajustar = () => {
      document.documentElement.style.setProperty('--altura-real', `${window.innerHeight}px`);
    };
    ajustar();
    window.addEventListener('resize', ajustar);
    return () => window.removeEventListener('resize', ajustar);
  }, []);

  return (
    <div className="flex min-h-screen flex-col lg:h-[var(--altura-real,100vh)] lg:min-h-0 lg:overflow-hidden">
      <TrackingScripts />
      <Header />
      <main className="flex flex-1 flex-col lg:min-h-0">
        <Hero />
        <TrustBar />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileCtaBar />
      <ConfigBanner />
    </div>
  );
}
