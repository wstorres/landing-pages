import { ShieldCheck } from 'lucide-react';
import {
  EMPRESA,
  PRIVACY_CONFIG,
  FAQ,
  WHATSAPP_NUMBER,
} from '@/config';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from '@/components/icons/SocialIcons';

export default function Footer() {
  const ano = new Date().getFullYear();
  const redes = [
    { url: EMPRESA.redes.facebook, label: 'Facebook', Icone: FacebookIcon },
    { url: EMPRESA.redes.instagram, label: 'Instagram', Icone: InstagramIcon },
    { url: EMPRESA.redes.linkedin, label: 'LinkedIn', Icone: LinkedInIcon },
    { url: EMPRESA.redes.youtube, label: 'YouTube', Icone: YouTubeIcon },
  ].filter((r) => r.url);

  const linksRapidos = [
    { href: '#beneficios', label: 'Por que ter uma' },
    { href: '#inclui', label: 'O que está incluso' },
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#faq', label: FAQ.titulo },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#0B0D10] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-base font-bold text-white">
              Landing Page <span className="text-[#0EA5E9]">Pro</span>
            </p>
            <p className="mt-2 text-sm text-gray-400">{EMPRESA.slogan}</p>
            {redes.length > 0 && (
              <div className="mt-4 flex items-center gap-3">
                {redes.map(({ url, label, Icone }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition hover:border-[#0EA5E9]/50 hover:text-[#0EA5E9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0EA5E9]"
                  >
                    <Icone className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav aria-label="Links rápidos">
            <p className="text-sm font-bold uppercase tracking-wider text-gray-300">
              Links rápidos
            </p>
            <ul className="mt-3 space-y-2">
              {linksRapidos.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-gray-300">
              Dados do responsável
            </p>
            <ul className="mt-3 space-y-2 text-sm text-gray-400">
              <li>{EMPRESA.razaoSocial}</li>
              <li>{EMPRESA.cnpj}</li>
              <li>{EMPRESA.endereco}</li>
              <li>Atendimento: WhatsApp {WHATSAPP_NUMBER}</li>
            </ul>
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
              <ShieldCheck className="h-3.5 w-3.5 text-cta-light" aria-hidden="true" />
              {PRIVACY_CONFIG.lgpdSelo}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center">
          <p className="text-xs leading-relaxed text-gray-400">
            {ano} © {EMPRESA.nome}. Todos os direitos reservados. Feito por{' '}
            <a
              href="https://www.upndata.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gray-300 transition-colors duration-200 hover:text-brand"
            >
              upndata-tecnologia · www.upndata.com.br
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
