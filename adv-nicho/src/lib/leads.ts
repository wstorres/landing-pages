// Integração central de leads.
//
// CONTRATO: envia POST JSON para LEAD_API_URL. A API valida os dados,
// identifica a organização no servidor (nunca confiar no navegador) e grava.
// Enquanto LEAD_API_URL estiver vazio, NÃO simulamos sucesso: o formulário
// informa que a captura online ainda não está ativa e oferece o WhatsApp.
// Documentação completa em INTEGRATION-CONTRACT.md.

import { LP_ID, LEAD_API_URL, FORM_CONFIG } from '@/config';
import type { FieldValues } from '@/lib/validation';

export interface LeadPayload {
  lp_id: string;
  projeto: string;
  dados_visitante: Record<string, string>;
  servico_interesse: string;
  data_hora: string;
  origem: string;
  utms: { utm_source?: string; utm_medium?: string; utm_campaign?: string };
  referenciador: string;
  versao_formulario: string;
}

export type LeadResult =
  | { ok: true }
  | { ok: false; motivo: 'api-ausente' | 'erro-rede' | 'rejeitado'; mensagem: string };

const FORM_VERSION = 'v1';

export function buildLeadPayload(values: FieldValues): LeadPayload {
  const params = new URLSearchParams(window.location.search);
  const utm = (key: string) => params.get(key) ?? undefined;

  return {
    lp_id: LP_ID,
    projeto: LP_ID,
    dados_visitante: values,
    servico_interesse: values['area'] ?? 'Landing Page Pro para Advogados',
    data_hora: new Date().toISOString(),
    origem: window.location.origin + window.location.pathname,
    utms: {
      utm_source: utm('utm_source'),
      utm_medium: utm('utm_medium'),
      utm_campaign: utm('utm_campaign'),
    },
    referenciador: document.referrer || '',
    versao_formulario: FORM_VERSION,
  };
}

export async function enviarLead(values: FieldValues): Promise<LeadResult> {
  if (!LEAD_API_URL) {
    return {
      ok: false,
      motivo: 'api-ausente',
      mensagem:
        'Não conseguimos registrar seu contato agora. Fale diretamente pelo WhatsApp que atendemos na hora.',
    };
  }

  try {
    const response = await fetch(LEAD_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildLeadPayload(values)),
    });

    if (response.ok) {
      return { ok: true };
    }
    return {
      ok: false,
      motivo: 'rejeitado',
      mensagem:
        'Não foi possível registrar seu contato no momento. Seus dados NÃO foram gravados. Tente novamente ou fale pelo WhatsApp.',
    };
  } catch {
    return {
      ok: false,
      motivo: 'erro-rede',
      mensagem:
        'Sem conexão com o serviço de contato agora. Seus dados NÃO foram gravados. Fale pelo WhatsApp para não perder tempo.',
    };
  }
}

// Monta a mensagem pronta do WhatsApp a partir dos campos do formulário.
export function buildWhatsAppFormMessage(values: FieldValues): string {
  const campos = FORM_CONFIG.campos
    .filter((c) => values[c.name])
    .map((c) => `${c.label}: ${values[c.name]}`)
    .join('\n');
  return `${'Olá! Preenchi o formulário no site e quero minha Landing Page Pro para advogados.'}\n${campos}`;
}
