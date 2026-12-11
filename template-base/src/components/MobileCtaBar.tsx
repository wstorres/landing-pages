// Barra fixa no rodapé (só no celular) que rola até o formulário.
import { linkWhatsApp } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function MobileCtaBar() {
  const rolarParaFormulario = () => {
    document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-marca/95 p-3 backdrop-blur sm:hidden">
      <button
        onClick={rolarParaFormulario}
        className="flex-1 rounded-xl bg-botao px-4 py-3.5 text-sm font-extrabold uppercase tracking-wide text-marca shadow-md transition active:scale-[0.99]"
      >
        Falar com especialista
      </button>
      <a
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="flex items-center justify-center rounded-xl bg-[#25D366] px-4 text-white shadow-md"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
