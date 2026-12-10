import { ArrowRight, CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { OWNER_PROFILE } from '../data/defaultData';
import { getUiCopy } from '../data/translations';

interface ProjectCtaBannerProps {
  onNavigate: (path: string) => void;
  showOffersButton?: boolean;
  alternateSurface?: boolean;
}

export function ProjectCtaBanner({
  onNavigate,
  showOffersButton = false,
  alternateSurface = false,
}: ProjectCtaBannerProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);

  return (
    <section
      className={`border-t border-[#e4e0d8] dark:border-[#262636] py-16 lg:py-20 ${
        alternateSurface
          ? 'bg-[#f1efe9] dark:bg-[#101017]'
          : 'bg-[#f9f8f6] dark:bg-[#09090d]'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-[#7c3aed]/25 dark:border-[#9d7bff]/25 bg-gradient-to-br from-[#7c3aed]/10 via-[#ffffff] to-[#f5b042]/12 dark:from-[#7c3aed]/16 dark:via-[#15151f] dark:to-[#f5b042]/10 px-6 py-11 sm:p-14 text-center shadow-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#f5b042]/20 blur-[75px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#7c3aed]/24 blur-[75px]"
          />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/15 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-5">
              <PhoneCall className="w-3.5 h-3.5" />
              {t.ctaBanner.eyebrow}
            </span>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0d0d14] dark:text-white mb-4">
              {t.ctaBanner.titleStart}{' '}
              <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.ctaBanner.titleAccent}</span>
            </h2>

            <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af] mb-8 max-w-xl mx-auto leading-relaxed">
              {t.ctaBanner.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="btn-brand-gradient inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all cursor-pointer"
              >
                {t.ctaBanner.primary}
                <ArrowRight className="w-4 h-4" />
              </button>

              {showOffersButton ? (
                <button
                  type="button"
                  onClick={() => onNavigate('/offres')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#0d0d14]/20 dark:border-white/20 text-[#0d0d14] dark:text-white hover:bg-[#7c3aed] hover:text-white hover:border-transparent font-semibold text-sm transition-all cursor-pointer"
                >
                  {t.ctaBanner.offersBtn}
                </button>
              ) : (
                <a
                  href={OWNER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-[1.5px] border-[#16a34a]/50 text-[#15803d] dark:text-[#4ade80] bg-white/80 dark:bg-[#15151f] hover:bg-[#16a34a] hover:text-white hover:border-transparent font-semibold text-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.ctaBanner.secondary}
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#525866] dark:text-[#9ca3af]">
              {t.ctaBanner.trust.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c8820a] dark:text-[#f5b042]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
