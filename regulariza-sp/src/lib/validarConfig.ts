// Valida a configuração em modo de desenvolvimento.
// Avisa no console e devolve a lista do que falta para mostrar na faixa da tela.
// Nada disso aparece no site publicado (build final).
import {
  BRAND_NAME,
  WHATSAPP_NUMBER,
  LEAD_DESTINATION,
} from '@/config';

export function checarConfig(): string[] {
  const problemas: string[] = [];

  if (!BRAND_NAME || BRAND_NAME === 'Regulariza SP') {
    problemas.push('Nome da marca (BRAND_NAME) ainda está no valor de exemplo.');
  }
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER) || WHATSAPP_NUMBER === '5511999999999') {
    problemas.push('Número do WhatsApp (WHATSAPP_NUMBER) está vazio ou no valor de exemplo.');
  }

  const d = LEAD_DESTINATION;
  if (d.type === 'webhook' && !d.webhookUrl) {
    problemas.push('Destino de leads é "webhook", mas webhookUrl está vazio.');
  }
  if (d.type === 'googleSheets' && !d.googleSheetsUrl) {
    problemas.push('Destino de leads é "googleSheets", mas googleSheetsUrl está vazio.');
  }
  if (d.type === 'hubspot' && (!d.hubspotPortalId || !d.hubspotFormGuid)) {
    problemas.push('Destino de leads é "hubspot", mas hubspotPortalId ou hubspotFormGuid está vazio.');
  }
  if (!['webhook', 'googleSheets', 'hubspot', 'whatsappOnly'].includes(d.type)) {
    problemas.push(`Destino de leads "${d.type}" não é válido (use webhook, googleSheets, hubspot ou whatsappOnly).`);
  }

  return problemas;
}

// Aviso no console do navegador (só em desenvolvimento)
export function avisarNoConsole() {
  if (!import.meta.env.DEV) return;
  const problemas = checarConfig();
  if (problemas.length > 0) {
    // eslint-disable-next-line no-console
    console.warn(
      '%c[Configuração pendente]%c\n' + problemas.map((p) => ` • ${p}`).join('\n') +
        '\nEdite o arquivo src/config.ts para resolver. Veja o GUIA-DE-CONFIGURACAO.md.',
      'font-weight:bold; color:#b45309',
      ''
    );
  }
}
