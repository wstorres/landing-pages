import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Projects } from '@/components/Projects';
import { Method } from '@/components/Method';
import { Testimonials } from '@/components/Testimonials';
import { LeadForm } from '@/components/LeadForm';
import { FinalCTA, Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Method />
        <Testimonials />
        <LeadForm />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
