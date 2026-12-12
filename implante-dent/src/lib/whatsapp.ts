import { WHATSAPP_NUMBER, WHATSAPP_MESSAGES } from '@/config';

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
  const message = customMessage ?? WHATSAPP_MESSAGES.default;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
