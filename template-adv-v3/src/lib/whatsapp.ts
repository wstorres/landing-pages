import { BRAND_NAME, office, whatsapp } from '@/config';

export function buildWhatsAppUrl(
  template: string = whatsapp.messages.header,
  vars: Record<string, string> = {}
): string {
  const cleanNumber = office.whatsapp.replace(/\D/g, '');
  const replacements: Record<string, string> = {
    marca: BRAND_NAME,
    ...vars,
  };

  let text = template;
  for (const [key, value] of Object.entries(replacements)) {
    text = text.replace(new RegExp(`\\{${key}\\}`, 'g'), value || '');
  }

  if (!cleanNumber) {
    return '#quiz';
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text.trim())}`;
}
