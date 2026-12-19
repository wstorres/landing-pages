import { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import DorSolucao from '@/components/DorSolucao';
import Inclui from '@/components/Inclui';
import ComoFunciona from '@/components/ComoFunciona';
import Faq from '@/components/Faq';
import CtaFinal from '@/components/CtaFinal';
import Footer from '@/components/Footer';
import { initTracking } from '@/lib/tracking';
import { whatsappUrl, WHATSAPP_MESSAGES } from '@/config';

export default function App() {
  useEffect(() => {
    initTracking();
  }, []);

  return (
    <div className="min-h-screen bg-surface text-ink">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <Hero />
        <DorSolucao />
        <Inclui />
        <ComoFunciona />
        <Faq />
        <CtaFinal />
      </main>

      <Footer />

      {/* Botão flutuante do WhatsApp (mobile) */}
      <a
        href={whatsappUrl(WHATSAPP_MESSAGES.ctaFinal)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 cursor-pointer items-center justify-center rounded-md bg-cta text-cta-ink transition-colors duration-200 hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:hidden"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
