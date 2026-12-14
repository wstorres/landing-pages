import { BRAND_LEGAL_NAME, BRAND_NAME, CONTACT_INFO, NAV_ITEMS } from '@/config';
import { CATEGORIES } from '@/content/categories';
import SocialIcons from './icons/SocialIcons';

export default function Footer({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <footer className="bg-marca-escuro py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-extrabold text-white">{BRAND_NAME}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Conteúdo informativo sobre saúde bucal e implantes dentários em São Paulo (Brás).
            </p>
            <div className="mt-4">
              <SocialIcons darkBg />
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">Navegação</h4>
            <ul className="mt-3 space-y-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (!item.href.startsWith('/#')) {
                        e.preventDefault();
                        onNavigate(item.href);
                      }
                    }}
                    className="hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/privacidade"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacidade');
                  }}
                  className="hover:text-white"
                >
                  Privacidade (LGPD)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">Categorias do Blog</h4>
            <ul className="mt-3 space-y-2 text-xs">
              {Object.values(CATEGORIES).map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={`/categoria/${cat.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/categoria/${cat.slug}`);
                    }}
                    className="hover:text-white"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-xs space-y-2">
            <h4 className="text-sm font-bold text-white">Contato</h4>
            <p>{CONTACT_INFO.address}</p>
            <p>{CONTACT_INFO.hours}</p>
            <p>{CONTACT_INFO.email}</p>
            {CONTACT_INFO.professionalReg && (
              <p className="text-slate-400">{CONTACT_INFO.professionalReg}</p>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {BRAND_LEGAL_NAME}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
