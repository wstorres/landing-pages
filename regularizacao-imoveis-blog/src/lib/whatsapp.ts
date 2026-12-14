import { BRAND_NAME, WHATSAPP_NUMBER } from '@/config';

export function buildWhatsAppUrl(template: string, extra?: Record<string, string>): string {
  const clean = WHATSAPP_NUMBER.replace(/\D/g, '');
  let text = template.replace(/\{marca\}/g, BRAND_NAME);
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v || '');
    }
  }
  return `https://wa.me/${clean}?text=${encodeURIComponent(text.trim())}`;
}
