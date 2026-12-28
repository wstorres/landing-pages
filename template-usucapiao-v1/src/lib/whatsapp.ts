import { BRAND_NAME, WHATSAPP_NUMBER, whatsapp } from '@/config';

export function buildWhatsAppUrl(
  template: string = whatsapp.messages.header,
  vars: Record<string, string> = {}
): string {
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
  const replacements: Record<string, string> = {
    marca: BRAND_NAME,
    ...vars,
  };

  let text = template;
  for (const [key, value] of Object.entries(replacements)) {
    text = text.replace(new RegExp(`\\{${key}\\}`, 'g'), value || '');
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text.trim())}`;
}
