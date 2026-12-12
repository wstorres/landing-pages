import { BRAND_NAME, LOGO_PATH, WHATSAPP_NUMBER, leadDestination } from '@/config';

export default function ConfigBanner() {
  if (!import.meta.env.DEV) return null;

  const warnings: string[] = [];
  if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER === '5511999999999') {
    warnings.push('WHATSAPP_NUMBER ainda está com o número de exemplo');
  }
  if (BRAND_NAME === 'OdontoImplante') {
    warnings.push('BRAND_NAME ainda está com o nome provisório');
  }
  if (!LOGO_PATH) {
    warnings.push('LOGO_PATH vazio (usando logotipo provisório)');
  }
  if (leadDestination.type === 'webhook' && !leadDestination.webhookUrl) {
    warnings.push('leadDestination.webhookUrl não configurado');
  }

  if (warnings.length === 0) return null;

  return (
    <div className="bg-amber-100 px-4 py-2 text-center text-xs font-medium text-amber-900">
      <strong>Modo desenvolvimento:</strong> {warnings.join(' · ')}. Edite em{' '}
      <code>src/config.ts</code>.
    </div>
  );
}
