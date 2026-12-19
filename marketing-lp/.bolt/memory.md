# Project memory

## Product intent & audience

- Lead-capture landing page for a digital marketing agency (segmento: marketing digital), optimized for sales/conversion.
- Primary goal: collect leads (name, WhatsApp, e-mail, company, investment range, challenge) saved to a database; visitors are prospective clients of digital marketing services.
- Intended as a reusable template/reference for future product landing pages (same structure, swap copy/images).
- Content and SEO configured in pt-BR (Brazilian Portuguese audience).

## Brand personality & voice

- Professional, confident, results-driven; conveys expertise without being generic.
- Persuasive sales copy: scarcity badges ("4 vagas"), urgency CTAs, concrete numeric proof (revenue generated, average ROAS), testimonial with 4.9/5 rating.

## Visual design & UX direction

- Dark premium theme with emerald-green accent (trust + professionalism); glow/ambient background effects.
- Typography: Sora (display/headings) + Inter (body).
- Sections (in order): hero with dual CTAs + lead proof stats, Solutions (6 services), Projects/Cases (4 portfolio items with real photos and results), 4-step Method, Testimonials, Lead form + final urgency CTA, footer.
- Forms: hero CTAs scroll to form; fields include qualification data (investment range, challenge); success/error states; leads write-only via app (no public read).
- Animations: moderate — scroll-triggered fade/entrance reveals, card hover lift, background glow. Avoid heavy/excessive motion.
- Fully responsive, mobile → desktop; Lucide React icons; repeated CTA in every section (single-funnel pattern).

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react icons, `@/` path alias — no extra UI/icon packages unless requested (per `.bolt/prompt`).
- SEO implemented via meta title/description/keywords, Open Graph + Twitter tags, schema.org structured data, `lang="pt-BR"` on the document.
- Reference pattern chosen deliberately: "dark premium + social proof + single CTA funnel" style (agency/SaaS conversion template) — chosen for reusability across future products.
- Reference assets from the existing site were intentionally not reused (user asked for a fresh direction).
- Lead form persists to database with secure write-only access; never expose leads via public site; no credentials or tokens stored in memory or code.

## Open questions & assumptions

- Assumed WhatsApp/email are the intended contact channels; no CRM/webhook integration yet — integration point unknown.
- Portfolio case photos and numeric metrics (revenue, ROAS, ratings) are placeholder-quality; real client data may need replacement.
- Agency name/brand identity not yet finalized by user; template text is generic enough to swap.
- Whether lead notifications (e.g., email alert on submission) are desired is unresolved.
- Exact conversion KPIs (target CTA, A/B plans) not defined.