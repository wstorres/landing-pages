import { FormEvent, useState } from 'react'
import { FORM_CONFIG, getWhatsAppUrl, WHATSAPP_NUMBER } from '../config.ts'
import { submitLead } from '../lib/leads.ts'
import { trackEvent } from '../lib/tracking.ts'
import { formatPhoneBR, isValidEmail, isValidPhoneBR } from '../lib/validation.ts'

export function LeadForm() {
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(
    FORM_CONFIG.fields.find((f) => f.name === 'service')?.options?.[0] || 'Corte masculino'
  )
  const [honeypot, setHoneypot] = useState('')
  const [started, setStarted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'pending'
    message: string
  } | null>(null)

  function handleStart() {
    if (!started) {
      setStarted(true)
      trackEvent('form_start')
    }
  }

  function validate(): boolean {
    const nextErrors: Record<string, string> = {}
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para continuarmos'
    }
    if (!isValidPhoneBR(whatsapp)) {
      nextErrors.whatsapp = 'Informe um WhatsApp válido com DDD'
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Informe um e-mail válido ou deixe em branco'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (loading) return
    if (honeypot) return // Proteção anti-spam

    if (!validate()) return

    setLoading(true)
    setFeedback(null)

    const result = await submitLead({
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim() || undefined,
      service,
    })

    setLoading(false)

    if (result.ok) {
      setFeedback({ type: 'success', message: result.message })
      setName('')
      setWhatsapp('')
      setEmail('')
    } else if (result.pendingBackend) {
      setFeedback({ type: 'pending', message: result.message })
    } else {
      setFeedback({ type: 'error', message: result.message })
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-light-bg p-6 shadow-sm sm:p-8"
    >
      <p className="text-sm font-semibold text-accent-text">{FORM_CONFIG.subtitle}</p>

      {/* Honeypot invisível para bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="lead-name" className="block text-sm font-semibold text-text">
            Seu nome *
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Como prefere ser chamado"
            value={name}
            onFocus={handleStart}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="mt-1.5 w-full rounded-xl border border-border bg-card-bg px-4 py-3 text-sm text-text outline-none transition focus:border-accent"
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="lead-whatsapp" className="block text-sm font-semibold text-text">
            WhatsApp com DDD *
          </label>
          <input
            id="lead-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="(11) 99999-9999"
            value={whatsapp}
            onFocus={handleStart}
            onChange={(e) => setWhatsapp(formatPhoneBR(e.target.value))}
            aria-invalid={Boolean(errors.whatsapp)}
            className="mt-1.5 w-full rounded-xl border border-border bg-card-bg px-4 py-3 text-sm text-text outline-none transition focus:border-accent"
          />
          {errors.whatsapp && <p className="mt-1 text-xs text-red-600">{errors.whatsapp}</p>}
        </div>

        <div>
          <label htmlFor="lead-email" className="block text-sm font-semibold text-text">
            E-mail (opcional)
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="seuemail@exemplo.com"
            value={email}
            onFocus={handleStart}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full rounded-xl border border-border bg-card-bg px-4 py-3 text-sm text-text outline-none transition focus:border-accent"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="lead-service" className="block text-sm font-semibold text-text">
            Serviço de interesse *
          </label>
          <select
            id="lead-service"
            name="service"
            value={service}
            onFocus={handleStart}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-card-bg px-4 py-3 text-sm text-text outline-none transition focus:border-accent"
          >
            {(FORM_CONFIG.fields.find((f) => f.name === 'service')?.options || []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 min-h-[48px] w-full rounded-full bg-button px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-text-on-dark transition hover:bg-button-hover disabled:opacity-60"
        >
          {loading ? 'ENVIANDO...' : FORM_CONFIG.submitLabel}
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`mt-4 rounded-xl border p-4 text-sm ${
            feedback.type === 'success'
              ? 'border-accent bg-accent-soft text-text'
              : 'border-border bg-card-bg text-text'
          }`}
        >
          <p>{feedback.message}</p>
          {WHATSAPP_NUMBER && (
            <a
              href={getWhatsAppUrl(`Olá! Gostaria de agendar: ${service}`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { origin: 'form_feedback' })}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-full bg-whatsapp px-5 py-2 text-xs font-bold uppercase tracking-wide text-text-on-dark transition hover:bg-whatsapp-hover"
            >
              Continuar pelo WhatsApp
            </a>
          )}
        </div>
      )}
    </form>
  )
}
