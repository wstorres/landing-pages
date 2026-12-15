# Project memory

## Product intent & audience

- **Regulariza SP**: single-page lead-capture landing page for a real-estate regularization consultancy in São Paulo; refactored into a **reusable, niche-agnostic landing page template** editable by a non-technical person via a single config file (no code changes needed).
- Audience: SP property owners with irregular documentation; leads captured via form + WhatsApp.
- Lead flow: form submit → configurable lead destination → success state with pre-filled WhatsApp CTA.

## Brand personality & voice

- Strong, clean, direct, fast — social-ad aesthetic.
- Tone: reassuring, expert, transparent; pt-BR throughout.
- No unverifiable claims (e.g., no % property value increase).

## Visual design & UX direction

- Palette: navy `#0B1F3A`, turquoise `#1FB8C9`, gold `#FBBF24` (primary CTA), white form card — applied via **CSS variables set at runtime from config**, no hardcoded colors in components.
- Font: Poppins or Inter (Google Fonts, preload, `font-display: swap`).
- Hero photo with ~70% navy gradient overlay, prioritized load; other images lazy.
- Rotating hero phrases: 3.5s cycle, fade + slide-up, pause on hover, respects `prefers-reduced-motion`.
- **Form attention effect (user-requested, refined)**: one-time subtle shake on page load + soft gold border glow pulsing every 8s; both stop permanently on first field interaction or after ~30s; fully disabled under `prefers-reduced-motion`. Continuous blinking was explicitly rejected as counterproductive while typing.
- **Full-viewport layout (user-requested)**: on desktop, header + hero + trust strip + footer fit exactly in one screen, no scrolling. Mobile keeps natural scroll with fixed bottom "Falar com especialista" bar.
- **WhatsApp branding**: official WhatsApp glyph (brand green) used on all three buttons (top, floating, post-submit CTA) instead of generic Lucide icon.
- Trust strip of 4 icon items; minimal footer (brand, LGPD notice, year); no nav menu.
- Mobile-first; floating WhatsApp button bottom-right.
- Inline validation on blur (soft red, no popups), honeypot + double-submit block, loading state, accessible labels/visible focus/semantic HTML, AA contrast, Lighthouse 90+ target.

## Decisions, constraints & rationale

- **Template structure**:
  - Single `src/config.ts` with plain-Portuguese comments as sole source for: brand (name, city, logo path, favicon), contacts, colors, hero image, all texts, form config (dropdown options, email toggle, required fields), SEO, tracking IDs, and `leadDestination`.
  - Logo/favicon as files in `public/`; config points to path — layperson replaces the file.
  - `src/lib/leads.ts` adapters keyed by `leadDestination.type`: `webhook` (Make/Zapier/n8n/Trello/ClickUp), `googleSheets` (POST `text/plain` to Apps Script Web App to avoid CORS), `hubspot` (public Forms API), `whatsappOnly`. Every send includes date/time, origin page, UTM params. On failure: friendly message + WhatsApp fallback button.
  - **Security rule**: no secret keys/tokens in front-end; Trello/ClickUp via Make/Zapier webhook.
  - Dev-mode config validation: console warning + discreet on-screen banner (Vite env check) — absent in production build.
  - Components are "dumb": receive everything from config.
  - Docs: `GUIA-DE-CONFIGURACAO.md` (11 sections incl. per-destination tutorials, pixel setup, testing, Vercel/Netlify deploy, troubleshooting, checklist), `config.exemplo-nutricionista.ts` (niche-change proof), short `README.md`.
- React + Vite + Tailwind only; lucide-react per global prompt config; `@/` path alias (see `.bolt/prompt`).
- BR phone mask (11) 99999-9999, numeric keyboard on mobile.
- Build passes without errors.

## Open questions & assumptions

- WhatsApp number and webhook URL are placeholders — need real values from client.
- Tracking IDs (Meta Pixel, Google Tag) empty placeholders pending client accounts.
- Hero image may need client approval/swap; LGPD privacy link is placeholder.
- User should review the new form attention effect rhythm and full-screen desktop fit in browser; may request tuning of glow cadence or section heights.