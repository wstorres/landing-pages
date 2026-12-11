// Faixa de confiança com 4 itens curtos e ícones. Textos vêm do config.
import { Zap, Search, FileCheck, ShieldCheck } from 'lucide-react';
import { TRUST_ITEMS } from '@/config';

const ICONES = [Zap, Search, FileCheck, ShieldCheck];

export default function TrustBar() {
  return (
    <section aria-label="Por que nos escolher" className="bg-marca-escuro py-4 sm:py-6 lg:shrink-0">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:px-6 md:grid-cols-4">
        {TRUST_ITEMS.slice(0, 4).map((texto, i) => {
          const Icone = ICONES[i] ?? ShieldCheck;
          return (
            <li key={texto} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-destaque-claro ring-1 ring-destaque/40">
                <Icone className="h-5 w-5 text-destaque" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold leading-snug text-white sm:text-sm">{texto}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
