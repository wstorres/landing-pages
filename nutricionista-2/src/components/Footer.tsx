// Rodapé mínimo: marca, texto do config e ano.
import { BRAND_NAME, FOOTER_TEXT } from '@/config';

export default function Footer() {
  const ano = new Date().getFullYear();
  return (
    <footer className="bg-marca-escuro py-4 text-center lg:shrink-0" role="contentinfo">
      <p className="text-sm font-extrabold uppercase tracking-widest text-white">{BRAND_NAME}</p>
      <p className="mx-auto mt-1 max-w-3xl px-4 text-[11px] leading-snug text-white/60">{FOOTER_TEXT}</p>
      <p className="mt-1 text-[11px] text-white/60">© {ano} {BRAND_NAME}. Todos os direitos reservados.</p>
    </footer>
  );
}
