import { config } from '../config';
import type { DiaDisponivel, RespostasMap } from '../types';

interface LeadPayload {
  action: 'save_lead' | 'book_slot';
  leadId: string;
  nome: string;
  whatsapp: string;
  honeypot: string;
  respostas: RespostasMap;
  pontuacao: number;
  classificacao: string;
  utms: Record<string, string>;
  agenda?: {
    calendarId: string;
    inicioIso: string;
    fimIso: string;
    tituloEvento: string;
    fusoHorario: string;
  };
  webhookUrl?: string;
}

export async function fetchAvailableDays(): Promise<DiaDisponivel[]> {
  const params = new URLSearchParams({
    action: 'get_slots',
    calendarId: config.agenda.calendarId,
    duracao: String(config.agenda.duracaoMinutos),
    intervalo: String(config.agenda.intervaloMinutos),
    diasAtendimento: config.agenda.diasAtendimento.join(','),
    inicio: config.agenda.horarioInicio,
    fim: config.agenda.horarioFim,
    antecedencia: String(config.agenda.antecedenciaMinimaHoras),
    diasAFrente: String(config.agenda.diasAFrente),
    feriados: config.agenda.feriados.join(','),
    fuso: config.agenda.fusoHorario,
  });

  const response = await fetch(`${config.integracoes.appsScriptUrl}?${params.toString()}`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Falha ao consultar horários.');
  }

  const data = await response.json();
  if (!data.ok) {
    throw new Error(data.error || 'Erro ao carregar agenda.');
  }

  return data.dias as DiaDisponivel[];
}

export async function postToAppsScript(payload: LeadPayload): Promise<{ ok: boolean; error?: string; conflict?: boolean }> {
  // Usa text/plain para evitar preflight CORS no Google Apps Script
  const response = await fetch(config.integracoes.appsScriptUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Falha na comunicação com o servidor.');
  }

  return response.json();
}
