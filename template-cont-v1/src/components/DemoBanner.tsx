
import { BRAND_NAME, DEMO_BANNER_ENABLED } from '@/config';

export default function DemoBanner() {
  if (!DEMO_BANNER_ENABLED) return null;

  const phone = '5511985653852';
  const message = `Olá! Vi o modelo ${BRAND_NAME} e quero saber como ter uma landing page igual para o meu negócio.`;
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="w-full bg-black px-4 py-2 text-center text-sm text-white">
      <span>
        Este modelo de landing page está disponível para o seu negócio. Adaptamos tudo à sua necessidade 
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ml-3 inline-flex items-center rounded px-3 py-1 font-semibold text-black"
        style={{ backgroundColor: '#45ff4eff' }}
      >
        Quero a minha
      </a>
    </div>
  );
}
