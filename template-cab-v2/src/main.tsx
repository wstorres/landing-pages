import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { theme } from './config.ts'

function applyThemeVariables() {
  const root = document.documentElement
  root.style.setProperty('--color-dark', theme.dark)
  root.style.setProperty('--color-primary', theme.primary)
  root.style.setProperty('--color-accent', theme.accent)
  root.style.setProperty('--color-accent-text', theme.accentText)
  root.style.setProperty('--color-button', theme.button)
  root.style.setProperty('--color-button-hover', theme.buttonHover)
  root.style.setProperty('--color-text', theme.text)
  root.style.setProperty('--color-text-muted', theme.textMuted)
  root.style.setProperty('--color-text-on-dark', theme.textOnDark)
  root.style.setProperty('--color-card-bg', theme.cardBg)
  root.style.setProperty('--color-light-bg', theme.lightBg)
  root.style.setProperty('--color-border', theme.border)
  root.style.setProperty('--color-accent-soft', theme.accentSoft)
  root.style.setProperty('--color-pill-bg', theme.pillBg)
  root.style.setProperty('--color-pill-border', theme.pillBorder)
  root.style.setProperty('--color-whatsapp', theme.whatsapp)
  root.style.setProperty('--color-whatsapp-hover', theme.whatsappHover)
  root.style.setProperty('--hero-from', theme.heroFrom)
  root.style.setProperty('--hero-via', theme.heroVia)
  root.style.setProperty('--hero-to', theme.heroTo)
  root.style.setProperty('--hero-angle', theme.heroAngle)
  root.style.setProperty('--hero-overlay', theme.overlay)
  root.style.setProperty('--hero-overlay-opacity', theme.overlayOpacity)
}

applyThemeVariables()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
