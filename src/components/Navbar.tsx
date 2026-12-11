import { useState, useEffect } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { getUiCopy } from '../data/translations';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const t = getUiCopy(lang);

  const navLinks = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.services, path: '/services' },
    { label: t.nav.offers, path: '/offres' },
    { label: t.nav.realisations, path: '/realisations' },
    { label: t.nav.blog, path: '/blog' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const handleLink = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full px-3 sm:px-6 pt-3 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto px-5 sm:px-7 h-14 md:h-[60px] rounded-full flex items-center justify-between gap-4 border transition-all duration-200 backdrop-blur-xl ${
          scrolled
            ? 'bg-white/95 dark:bg-[#0e0e16]/95 border-[#d5d0c5] dark:border-[#2e2e44] shadow-[0_10px_30px_rgba(13,13,20,0.12)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.6)]'
            : 'bg-white/88 dark:bg-[#12121b]/88 border-[#dfd9ce] dark:border-[#2a2a3e] shadow-[0_6px_22px_rgba(13,13,20,0.08)] dark:shadow-[0_6px_22px_rgba(0,0,0,0.45)]'
        }`}
      >
        {/* Brand wordmark */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none shrink-0"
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
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#0d0d14] dark:text-[#f8fafc] whitespace-nowrap">
            Carlos <span className="text-[#7c3aed] dark:text-[#9d7bff]">Kouye</span>
          </span>
        </button>

        {/* Nav links */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <button
                key={link.path}
                type="button"
                onClick={() => handleLink(link.path)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0d0d14] dark:text-white font-semibold'
                    : 'text-[#525866] dark:text-[#9ca3af] hover:text-[#0d0d14] dark:hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#7c3aed] dark:bg-[#9d7bff]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right controls: FR/EN + Theme toggle + Contact CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
            title={lang === 'fr' ? 'English' : 'Français'}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[#e4e0d8] dark:border-[#2a2a3c] bg-[#f9f8f6] dark:bg-[#181824] text-xs font-bold text-[#0d0d14] dark:text-[#f8fafc] hover:border-[#7c3aed] dark:hover:border-[#9d7bff] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 text-[#7c3aed] dark:text-[#9d7bff]" />
            <span>{lang === 'fr' ? 'FR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            title={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#e4e0d8] dark:border-[#2a2a3c] bg-[#f9f8f6] dark:bg-[#181824] text-[#0d0d14] dark:text-[#f8fafc] hover:border-[#7c3aed] dark:hover:border-[#9d7bff] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#f5b042]" />
            ) : (
              <Moon className="w-4 h-4 text-[#7c3aed]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLink('/contact')}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-semibold btn-brand-gradient whitespace-nowrap transition-all cursor-pointer"
          >
            {t.nav.contact}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#e4e0d8] dark:border-[#2a2a3c] bg-[#f9f8f6] dark:bg-[#181824] text-[#0d0d14] dark:text-[#f8fafc]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer (zero Admin button exposed) */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mt-2 max-w-7xl mx-auto rounded-3xl border border-[#dfd9ce] dark:border-[#262638] bg-white/95 dark:bg-[#101018]/95 backdrop-blur-xl shadow-xl px-4 py-5 space-y-2">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <button
                key={link.path}
                type="button"
                onClick={() => handleLink(link.path)}
                className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#7c3aed]/10 dark:bg-[#9d7bff]/15 text-[#7c3aed] dark:text-[#9d7bff] font-semibold'
                    : 'text-[#0d0d14] dark:text-[#f8fafc] hover:bg-[#f1efe9] dark:hover:bg-[#181824]'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          <div className="pt-3 border-t border-[#e4e0d8] dark:border-[#262638] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => handleLink('/contact')}
              className="w-full py-2.5 px-4 rounded-full text-sm font-semibold btn-brand-gradient text-center"
            >
              {t.nav.contact}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-full border border-[#e4e0d8] dark:border-[#2a2a3c] bg-[#f9f8f6] dark:bg-[#181824] text-xs font-semibold text-[#0d0d14] dark:text-[#f8fafc]"
            >
              <Globe className="w-4 h-4 text-[#7c3aed] dark:text-[#9d7bff]" />
              {lang === 'fr' ? 'Français → EN' : 'English → FR'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
