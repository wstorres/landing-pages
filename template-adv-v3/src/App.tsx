import { useState } from 'react';
import { defaultLanding, landings } from '@/config';
import { useLandingSeo } from '@/lib/seo';
import type { LandingConfig } from '@/types/landing';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import LandingSections from '@/components/LandingSections';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import MobileCtaBar from '@/components/MobileCtaBar';
import TrackingScripts from '@/components/TrackingScripts';
import PrivacyPage from '@/components/PrivacyPage';

function resolveLandingFromPath(): LandingConfig {
  if (typeof window === 'undefined') return landings[defaultLanding];
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/previdenciario') return landings.previdenciario;
  if (path === '/civil') return landings.civil;
  if (path === '/familia') return landings.familia;
  return landings[defaultLanding];
}

export default function App() {
  const isPrivacyPage =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/privacidade';

  const landing = resolveLandingFromPath();
  useLandingSeo(landing.seo);

  const [preselectedSituation, setPreselectedSituation] = useState<string | null>(
    null
  );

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
      <TrackingScripts />
      <Header />
      <main className="flex-1">
        <Hero landing={landing} preselectedSituation={preselectedSituation} />
        <LandingSections
          landing={landing}
          onSelectSituation={(title) => setPreselectedSituation(title)}
        />
      </main>
      <Footer />
      <WhatsAppFloat landing={landing} />
      <MobileCtaBar landing={landing} />
    </div>
  );
}
