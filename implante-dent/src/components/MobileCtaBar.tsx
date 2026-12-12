import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-md sm:hidden">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-botao py-3 text-sm font-bold text-white shadow-md hover:bg-botao-hover"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span>Agende sua avaliação pelo WhatsApp</span>
      </a>
    </div>
  );
}
