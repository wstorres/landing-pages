// Ajuda a montar o link do WhatsApp e a mensagem pronta.
import { WHATSAPP_MESSAGE_TEMPLATE, WHATSAPP_NUMBER } from '@/config';

// Substitui {nome} e {situacao} na mensagem do config
export function mensagemWhatsApp(nome: string, situacao: string): string {
  return WHATSAPP_MESSAGE_TEMPLATE.replace('{nome}', nome || '...').replace(
    '{situacao}',
    situacao || 'preciso de orientação'
  );
}

// Link do WhatsApp no formato wa.me, pronto para abrir em nova aba
export function linkWhatsApp(mensagem?: string): string {
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : '';
  return `https://wa.me/${WHATSAPP_NUMBER}${texto}`;
}
