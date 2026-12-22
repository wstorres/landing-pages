import { useEffect, useState } from 'react'
import { Check, ChevronDown, Menu, Scissors, ShieldCheck, X } from 'lucide-react'
import { BrandLogo } from './components/icons/BrandLogo.tsx'
import { SocialIcons } from './components/icons/SocialIcons.tsx'
import { CookieBanner } from './components/CookieBanner.tsx'
import { LeadForm } from './components/LeadForm.tsx'
import {
  BUSINESS_INFO,
  HERO_ROTATING_STYLE,
  SEO,
  SITE_CONTENT,
  getWhatsAppUrl,
  WHATSAPP_NUMBER,
} from './config.ts'
import { captureUtms, initConsentMode, trackEvent } from './lib/tracking.ts'

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [sliderValue, setSliderValue] = useState(50)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [cookieModalOpen, setCookieModalOpen] = useState(false)

  useEffect(() => {
    initConsentMode()
    captureUtms()
    trackEvent('page_view')
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_STYLE.phrases.length)
    }, HERO_ROTATING_STYLE.intervalMs)
    return () => clearInterval(timer)
  }, [])

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    name: BUSINESS_INFO.name,
    description: SEO.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SEO.city,
      addressRegion: 'SP',
      addressCountry: 'BR',
    },
    ...(BUSINESS_INFO.phone ? { telephone: BUSINESS_INFO.phone } : {}),
    ...(SEO.canonical ? { url: SEO.canonical } : {}),
  }

  return (
    <div className="min-h-screen bg-light-bg text-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* 1. Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-light-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-3" aria-label={BUSINESS_INFO.name}>
            <BrandLogo className="h-9 w-9" variant="dark" />
            <span className="text-sm font-extrabold uppercase tracking-wider text-dark sm:text-base">
              {BUSINESS_INFO.name}
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação principal">
            {SITE_CONTENT.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-bold uppercase tracking-wider text-text-muted transition hover:text-accent-text"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border text-text md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="border-t border-border bg-light-bg px-4 py-4 md:hidden" aria-label="Menu mobile">
            <div className="flex flex-col gap-3">
              {SITE_CONTENT.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] py-2 text-xs font-bold uppercase tracking-wider text-text"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 2. Hero */}
        <section className="hero-gradient relative overflow-hidden py-16 text-text-on-dark sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-text-on-dark/80">
                {SITE_CONTENT.hero.eyebrow}
              </p>
              <h1 className="mt-4 text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold uppercase leading-tight tracking-tight">
                {SITE_CONTENT.hero.title}
              </h1>
              <p className="mt-3 text-base font-semibold text-accent">
                {HERO_ROTATING_STYLE.phrases[phraseIndex]}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-on-dark/90 sm:text-lg">
                {SITE_CONTENT.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contato"
                  onClick={() => trackEvent('cta_click', { location: 'hero' })}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-button px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-button-hover"
                >
                  {SITE_CONTENT.hero.cta}
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-white/10"
                >
                  {SITE_CONTENT.hero.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Problema / Dor */}
        <section id="problema" className="bg-light-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-text">
              {SITE_CONTENT.problem.eyebrow}
            </p>
            <h2 className="mt-2 max-w-3xl text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
              {SITE_CONTENT.problem.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base text-text-muted">
              {SITE_CONTENT.problem.intro}
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card-bg p-6 sm:p-8">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-text-muted">
                  {SITE_CONTENT.problem.negativeTitle}
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-text-muted">
                  {SITE_CONTENT.problem.negativeItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-accent bg-accent-soft p-6 sm:p-8">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-accent-text">
                  {SITE_CONTENT.problem.positiveTitle}
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-text">
                  {SITE_CONTENT.problem.positiveItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Galeria / Transformação */}
        <section className="bg-card-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent-text">
                  {SITE_CONTENT.gallery.eyebrow}
                </p>
                <h2 className="mt-2 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
                  {SITE_CONTENT.gallery.title}
                </h2>
              </div>
              <a
                href="#contato"
                onClick={() => trackEvent('cta_click', { location: 'gallery' })}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-button px-7 py-3 text-xs font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-button-hover"
              >
                {SITE_CONTENT.gallery.cta}
              </a>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SITE_CONTENT.gallery.items.map((item, idx) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-light-bg p-6"
                >
                  <div className="flex h-40 items-center justify-center rounded-xl bg-card-bg">
                    <Scissors className="h-10 w-10 text-primary" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-accent-text">
                    0{idx + 1} / 0{SITE_CONTENT.gallery.items.length}
                  </p>
                  <h3 className="mt-1 text-base font-bold uppercase">{item.title}</h3>
                  <p className="mt-2 text-sm text-text-muted">{item.caption}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Destaque */}
        <section className="bg-light-bg py-14 text-center sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
              {SITE_CONTENT.highlight.title}
            </h2>
            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-text-muted">
              {SITE_CONTENT.highlight.subtitle}
            </p>
            <div className="mt-7">
              <a
                href="#contato"
                onClick={() => trackEvent('cta_click', { location: 'highlight' })}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-button px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-button-hover"
              >
                {SITE_CONTENT.highlight.cta}
              </a>
            </div>
          </div>
        </section>

        {/* 6. Os 5 Diferenciais */}
        <section id="diferenciais" className="bg-card-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
              {SITE_CONTENT.differentials.title}
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SITE_CONTENT.differentials.items.map((diff) => (
                <div
                  key={diff.number}
                  className="rounded-2xl border border-border bg-light-bg p-6"
                >
                  <span className="text-sm font-extrabold text-accent-text">{diff.number}</span>
                  <h3 className="mt-2 text-base font-bold uppercase">{diff.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {diff.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="#contato"
                onClick={() => trackEvent('cta_click', { location: 'differentials' })}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-button px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-button-hover"
              >
                {SITE_CONTENT.differentials.cta}
              </a>
            </div>
          </div>
        </section>

        {/* 7. Como Funciona */}
        <section id="como-funciona" className="bg-light-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-text">
              {SITE_CONTENT.howItWorks.eyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
              {SITE_CONTENT.howItWorks.title}
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SITE_CONTENT.howItWorks.steps.map((step) => (
                <div
                  key={step.step}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card-bg p-6"
                >
                  <div>
                    <span className="inline-block rounded-full bg-pill-bg px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-text">
                      {step.step}
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold uppercase">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {step.description}
                    </p>
                  </div>
                  <a
                    href="#contato"
                    onClick={() => trackEvent('cta_click', { location: step.step })}
                    className="mt-6 inline-flex text-xs font-bold uppercase tracking-wider text-accent-text underline"
                  >
                    {step.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Comparador Interativo */}
        <section className="bg-card-bg py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-text">
              {SITE_CONTENT.comparator.eyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
              {SITE_CONTENT.comparator.title}
            </h2>
            <p className="mt-3 text-sm font-bold uppercase tracking-wider text-text-muted">
              {SITE_CONTENT.comparator.subtitle}
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-light-bg p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-text-muted">
                <span>Sem alinhamento</span>
                <span>Padrão Juventus ({sliderValue}%)</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                aria-label="Comparar visual antes e depois"
                className="mt-4 w-full accent-accent"
              />
              <p className="mt-4 text-sm text-text-muted">
                {SITE_CONTENT.comparator.description}
              </p>
            </div>
          </div>
        </section>

        {/* 9. Análise Técnica / Métricas */}
        <section className="bg-light-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent-text">
                  {SITE_CONTENT.metrics.eyebrow}
                </p>
                <h2 className="mt-2 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
                  {SITE_CONTENT.metrics.title}
                </h2>
                <ul className="mt-6 space-y-3 text-sm text-text-muted">
                  {SITE_CONTENT.metrics.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {SITE_CONTENT.metrics.cards.map((card) => (
                  <div
                    key={card.label}
                    className="flex items-center justify-between rounded-2xl border border-border bg-card-bg p-5"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      {card.label}
                    </span>
                    <span className="text-lg font-extrabold text-accent-text">{card.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. Localização & 11. Escassez */}
        <section className="bg-card-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-light-bg p-8">
                <h2 className="text-xl font-extrabold uppercase">{SITE_CONTENT.location.title}</h2>
                <h3 className="mt-3 text-base font-bold uppercase text-accent-text">
                  {SITE_CONTENT.location.unitTitle}
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  {SITE_CONTENT.location.description}
                </p>
                <a
                  href="#contato"
                  onClick={() => trackEvent('cta_click', { location: 'location' })}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-button px-7 py-3 text-xs font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-button-hover"
                >
                  {SITE_CONTENT.location.cta}
                </a>
              </div>

              <div className="rounded-2xl border border-border bg-light-bg p-8">
                <h2 className="text-xl font-extrabold uppercase">{SITE_CONTENT.scarcity.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {SITE_CONTENT.scarcity.description}
                </p>
                <a
                  href="#contato"
                  onClick={() => trackEvent('cta_click', { location: 'scarcity' })}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-button px-7 py-3 text-xs font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-button-hover"
                >
                  {SITE_CONTENT.scarcity.cta}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 12. FAQ */}
        <section id="faq" className="bg-light-bg py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-center text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
              {SITE_CONTENT.faq.title}
            </h2>

            <div className="mt-10 space-y-3">
              {SITE_CONTENT.faq.items.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-border bg-card-bg"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-text"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-border px-6 py-4 text-sm text-text-muted">
                        {item.answer}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 13. CTA Final + Formulário de Contato */}
        <section id="contato" className="bg-card-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase leading-tight">
                  {SITE_CONTENT.finalCta.title}
                </h2>
                <p className="mt-4 text-base text-text-muted">
                  {SITE_CONTENT.finalCta.description}
                </p>

                {WHATSAPP_NUMBER && (
                  <div className="mt-6">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { location: 'contact_section' })}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-whatsapp px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-whatsapp-hover"
                    >
                      Falar direto no WhatsApp
                    </a>
                  </div>
                )}
              </div>

              <LeadForm />
            </div>
          </div>
        </section>
      </main>

      {/* 14. Rodapé */}
      <footer className="bg-dark py-12 text-text-on-dark">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <BrandLogo className="h-9 w-9" variant="light" />
                <span className="text-base font-extrabold uppercase tracking-wider">
                  {BUSINESS_INFO.name}
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm text-text-on-dark/75">
                {BUSINESS_INFO.slogan}
              </p>
              {BUSINESS_INFO.cnpj && (
                <p className="mt-2 text-xs text-text-on-dark/60">CNPJ: {BUSINESS_INFO.cnpj}</p>
              )}
              <div className="mt-4 flex items-center gap-2 text-xs text-text-on-dark/70">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span>Dados protegidos · LGPD</span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-on-dark/60">
                Navegue
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {SITE_CONTENT.nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-text-on-dark/80 hover:text-accent">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-on-dark/60">
                Localização & Suporte
              </h3>
              <p className="mt-3 text-sm text-text-on-dark/80">{BUSINESS_INFO.address}</p>
              <button
                type="button"
                onClick={() => setCookieModalOpen(true)}
                className="mt-3 text-xs text-text-on-dark/70 underline hover:text-accent"
              >
                Gerenciar cookies
              </button>
              <div className="mt-4">
                <SocialIcons />
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-text-on-dark/60">
            upndata-tecnologia · www.upndata.com.br
          </div>
        </div>
      </footer>

      <CookieBanner
        forceOpen={cookieModalOpen}
        onClose={() => setCookieModalOpen(false)}
      />
    </div>
  )
}

export default App
