import { Globe, Mail, MapPin, MessageCircle, Moon, Sun } from 'lucide-react';
import { OWNER_PROFILE } from '../data/defaultData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { getUiCopy } from '../data/translations';
import type { ServiceItem } from '../types/portfolio';

interface FooterProps {
  services: ServiceItem[];
  onNavigate: (path: string) => void;
}

export function Footer({ services, onNavigate }: FooterProps) {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const t = getUiCopy(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e4e0d8] dark:border-[#262636] bg-[#f1efe9] dark:bg-[#101017] text-[#0d0d14] dark:text-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & bio */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2.5 mb-4 cursor-pointer"
            >
              <img
                src="/logo-light.png"
                alt="Logo Carlos Kouye"
                className="w-8 h-8 object-contain shrink-0 dark:hidden"
              />
              <img
                src="/logo-dark.png"
                alt="Logo Carlos Kouye"
                className="w-8 h-8 object-contain shrink-0 hidden dark:block"
              />
              <span className="font-display font-bold text-lg tracking-tight">
                Carlos <span className="text-[#7c3aed] dark:text-[#9d7bff]">Kouye</span>
              </span>
            </button>
            <p className="text-sm text-[#525866] dark:text-[#9ca3af] leading-relaxed mb-5">
              {t.footer.bio}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] text-xs font-medium text-[#0d0d14] dark:text-[#f8fafc] hover:border-[#7c3aed] dark:hover:border-[#9d7bff] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 text-[#f5b042]" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-[#7c3aed]" />
                )}
                {theme === 'dark' ? 'Clair' : 'Sombre'}
              </button>

              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] text-xs font-semibold text-[#0d0d14] dark:text-[#f8fafc] hover:border-[#7c3aed] dark:hover:border-[#9d7bff] transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#7c3aed] dark:text-[#9d7bff]" />
                {lang === 'fr' ? 'FR / EN' : 'EN / FR'}
              </button>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#0d0d14] dark:text-[#f8fafc] mb-4">
              {t.footer.navigation}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#525866] dark:text-[#9ca3af]">
              {[
                { label: t.nav.home, path: '/' },
                { label: t.nav.services, path: '/services' },
                { label: t.nav.offers, path: '/offres' },
                { label: t.nav.realisations, path: '/realisations' },
                { label: t.nav.blog, path: '/blog' },
                { label: t.nav.contact, path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="hover:text-[#7c3aed] dark:hover:text-[#9d7bff] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#0d0d14] dark:text-[#f8fafc] mb-4">
              {t.footer.expertises}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#525866] dark:text-[#9ca3af]">
              {services.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/realisations?service=${svc.slug}`)}
                    className="hover:text-[#7c3aed] dark:hover:text-[#9d7bff] transition-colors text-left cursor-pointer"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#0d0d14] dark:text-[#f8fafc] mb-4">
              {t.footer.directContact}
            </h3>
            <ul className="space-y-3 text-sm text-[#525866] dark:text-[#9ca3af]">
              <li>
                <a
                  href={`mailto:${OWNER_PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#7c3aed] dark:hover:text-[#9d7bff] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#7c3aed] dark:text-[#9d7bff]" />
                  <span>{OWNER_PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={OWNER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#7c3aed] dark:hover:text-[#9d7bff] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-[#7c3aed] dark:text-[#9d7bff]" />
                  <span className="font-mono-nums">{OWNER_PROFILE.whatsappDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 text-[#7c3aed] dark:text-[#9d7bff]" />
                <span>{OWNER_PROFILE.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#e4e0d8] dark:border-[#262636] flex items-center justify-center sm:justify-between gap-4 text-xs text-[#525866] dark:text-[#9ca3af]">
          <p>
            <span
              onDoubleClick={() => onNavigate('/admin')}
              title=""
              className="select-none"
            >
              © {year}
            </span>{' '}
            Carlos Kouye. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
