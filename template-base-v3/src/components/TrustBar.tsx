import { ClipboardCheck, Clock, HeartHandshake, ShieldCheck } from 'lucide-react';
import { TRUST_BAR_ITEMS } from '@/config';

const ICON_MAP: Record<string, typeof Clock> = {
  clock: Clock,
  clipboard: ClipboardCheck,
  shield: ShieldCheck,
  heart: HeartHandshake,
};

export default function TrustBar() {
  return (
    <section aria-label="Diferenciais de atendimento" className="bg-marca py-5 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {TRUST_BAR_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon] || ShieldCheck;
          return (
            <div key={item.text} className="flex items-center gap-3">
              <Icon className="h-5 w-5 shrink-0 text-[#D4A017]" />
              <span className="text-xs font-semibold sm:text-sm">{item.text}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
