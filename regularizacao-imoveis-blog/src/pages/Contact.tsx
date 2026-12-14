import { Clock, Mail, MapPin } from 'lucide-react';
import { CONTACT_INFO, PRIVACY_CONFIG, WHATSAPP_MESSAGES } from '@/config';
import { getAttribution } from '@/lib/attribution';
import { getPostBySlug } from '@/lib/posts';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/tracking';
import ContactForm from '@/components/ContactForm';
import SocialIcons from '@/components/icons/SocialIcons';

export default function Contact() {
  const attr = getAttribution();
  const originPost = attr.source_post_slug ? getPostBySlug(attr.source_post_slug) : undefined;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CONTACT_INFO.address
  )}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-marca sm:text-4xl">Contato e Agendamento</h1>
        <p className="mt-2 text-base text-slate-600">
          Preencha em 30 segundos. Retornamos pelo WhatsApp.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm originPostTitle={originPost?.title} />
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-marca">Informações de Atendimento</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-destaque" />
                <span>{CONTACT_INFO.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-destaque" />
                <span>{CONTACT_INFO.hours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-destaque" />
                <span>{CONTACT_INFO.email}</span>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.contact)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_sidebar' })}
                className="rounded-xl bg-botao px-4 py-2.5 text-xs font-bold text-white hover:bg-botao-hover"
              >
                Falar pelo WhatsApp
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-marca hover:border-destaque"
              >
                Como chegar
              </a>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="mb-2 text-xs font-semibold text-slate-500">Redes sociais</p>
              <SocialIcons darkBg={false} />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-600">
            <strong className="block text-marca">Aviso de Privacidade (LGPD)</strong>
            {PRIVACY_CONFIG.text}
          </div>
        </aside>
      </div>
    </div>
  );
}
