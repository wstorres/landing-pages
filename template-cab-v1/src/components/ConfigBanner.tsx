import { leadDestination, LEAD_API_URL, LOGO_PATH, WHATSAPP_NUMBER } from '@/config';

export default function ConfigBanner() {
  if (!import.meta.env.DEV) return null;

  const warnings: string[] = [];
  if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER === '5511999999999') {
    warnings.push('WHATSAPP_NUMBER ainda está com o número de exemplo');
  }
  if (!LOGO_PATH) {
    warnings.push('LOGO_PATH vazio (usando logotipo provisório)');
  }
  // Só cobra a API quando o envio for por ela
  if (leadDestination.type === 'centralApi' && !LEAD_API_URL) {
    warnings.push('VITE_LEAD_API_URL pendente (integração central aguardando configuração)');
  }

  if (warnings.length === 0) return null;

  return (
    <div className="bg-amber-100 px-4 py-2 text-center text-xs font-medium text-amber-900">
      <strong>Modo desenvolvimento:</strong> {warnings.join(' · ')}. Edite em{' '}
      <code>src/config.ts</code> ou <code>.env</code>.
    </div>
  );
}