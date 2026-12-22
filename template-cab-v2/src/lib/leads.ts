import { FORM_CONFIG, LEAD_API_URL, LP_ID, PROJECT_ID } from '../config.ts'
import { captureUtms, trackEvent } from './tracking.ts'

export interface LeadPayload {
  lp_id: string
  project_id: string
  form_version: string
  submitted_at: string
  data: {
    name: string
    whatsapp: string
    email?: string
    service: string
  }
  origin: ReturnType<typeof captureUtms>
}

export interface LeadSubmitResult {
  ok: boolean
  pendingBackend?: boolean
  message: string
}

export async function submitLead(data: LeadPayload['data']): Promise<LeadSubmitResult> {
  trackEvent('form_submit', { service: data.service })

  if (!LEAD_API_URL) {
    return {
      ok: false,
      pendingBackend: true,
      message:
        'A captura automática aguarda a configuração da API central (VITE_LEAD_API_URL). Utilize o botão de WhatsApp abaixo para concluir seu agendamento',
    }
  }

  const payload: LeadPayload = {
    lp_id: LP_ID,
    project_id: PROJECT_ID,
    form_version: FORM_CONFIG.version,
    submitted_at: new Date().toISOString(),
    data,
    origin: captureUtms(),
  }

  try {
    const response = await fetch(LEAD_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      return {
        ok: false,
        message: 'Não foi possível registrar seu contato agora. Tente novamente ou fale pelo WhatsApp',
      }
    }

    trackEvent('lead_created', { service: data.service })
    trackEvent('conversion', { service: data.service })

    return {
      ok: true,
      message: 'Horário solicitado com sucesso! Em instantes nossa equipe retorna pelo WhatsApp',
    }
  } catch {
    return {
      ok: false,
      message: 'Falha de conexão ao enviar seus dados. Seus campos foram mantidos para tentar novamente',
    }
  }
}
