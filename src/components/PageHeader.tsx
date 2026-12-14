import type { ReactNode } from 'react';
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
  children?: ReactNode;
}

export function PageHeader({
  eyebrow,
  titlePrefix,
  titleAccent,
  subtitle,
  breadcrumbLabel,
  onNavigate,
  withFilters = false,
  children,
}: PageHeaderProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);

  return (
    <section
      className={`relative overflow-hidden border-b border-[#e4e0d8] dark:border-[#262636] bg-[#f1efe9]/70 dark:bg-[#0d0d14] flex flex-col justify-between ${
        withFilters || children
          ? 'min-h-[100svh]'
          : 'min-h-[54svh] sm:min-h-[58svh] justify-center'
      }`}
    >
      {/* Ambient Electric Violet + subtle Gold glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#7c3aed]/16 dark:bg-[#7c3aed]/18 blur-[95px]" />
        <div className="absolute bottom-12 right-1/4 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-[#f5b042]/16 dark:bg-[#f5b042]/10 blur-[95px]" />
      </div>

      {/* Main centered editorial hero content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-8 sm:pb-10">
        <span className="inline-block px-3.5 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-5">
          {eyebrow}
        </span>

        <h1 className="font-display text-[32px] min-[390px]:text-[36px] sm:text-5xl lg:text-[54px] font-extrabold text-[#0d0d14] dark:text-[#f8fafc] tracking-tight leading-[1.08] mb-5">
          {titlePrefix} <span className="text-[#7c3aed] dark:text-[#9d7bff]">{titleAccent}</span>
        </h1>

        <p className="text-sm min-[390px]:text-[15px] sm:text-base lg:text-lg text-[#525866] dark:text-[#9ca3af] max-w-2xl mx-auto leading-relaxed mb-7">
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

      {/* Bottom anchored bar inside the 100svh initial viewport (filters / quick bar) */}
      {children && (
        <div className="relative z-10 w-full border-t border-[#e4e0d8]/80 dark:border-[#262636]/80 bg-[#f9f8f6]/90 dark:bg-[#09090d]/90 backdrop-blur-md">
          {children}
        </div>
      )}
    </section>
  );
}
