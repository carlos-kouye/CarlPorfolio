import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiCopy } from '../data/translations';

interface PageHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  breadcrumbLabel: string;
  onNavigate?: (path: string) => void;
  withFilters?: boolean;
}

export function PageHeader({
  eyebrow,
  titlePrefix,
  titleAccent,
  subtitle,
  breadcrumbLabel,
  onNavigate,
  withFilters = false,
}: PageHeaderProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);

  return (
    <section
      className={`relative overflow-hidden border-b border-[#e4e0d8] dark:border-[#262636] bg-[#f1efe9]/70 dark:bg-[#0d0d14] flex flex-col justify-center text-center ${
        withFilters
          ? 'min-h-[calc(100svh-76px)] sm:min-h-[calc(100svh-72px)] pt-28 pb-12 sm:pt-32 sm:pb-14'
          : 'min-h-[42svh] sm:min-h-[46svh] pt-28 pb-10 sm:pt-32 sm:pb-12'
      }`}
    >
      {/* Ambient Electric Violet + subtle Gold glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-[#7c3aed]/18 dark:bg-[#7c3aed]/18 blur-[85px]" />
        <div className="absolute -bottom-24 right-1/4 w-64 h-64 rounded-full bg-[#f5b042]/16 dark:bg-[#f5b042]/10 blur-[85px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-4">
          {eyebrow}
        </span>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0d0d14] dark:text-[#f8fafc] tracking-tight mb-4">
          {titlePrefix} <span className="text-[#7c3aed] dark:text-[#9d7bff]">{titleAccent}</span>
        </h1>

        <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af] max-w-2xl mx-auto leading-relaxed mb-6">
          {subtitle}
        </p>

        <nav
          aria-label="Fil d'Ariane"
          className="inline-flex items-center justify-center gap-2 text-xs font-medium text-[#525866] dark:text-[#9ca3af]"
        >
          <button
            type="button"
            onClick={() => (onNavigate ? onNavigate('/') : (window.location.href = '/'))}
            className="hover:text-[#7c3aed] dark:hover:text-[#9d7bff] transition-colors cursor-pointer"
          >
            {t.pages.breadcrumbHome}
          </button>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-[#c8820a] dark:text-[#f5b042] font-semibold">
            {breadcrumbLabel}
          </span>
        </nav>
      </div>
    </section>
  );
}
