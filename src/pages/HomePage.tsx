import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronDown,
  Code2,
  Cpu,
  Filter,
  GraduationCap,
  Layers,
  Minus,
  Paintbrush,
  Palette,
  Plus,
  Star,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  DEFAULT_FAQ,
  DEFAULT_TIMELINE,
  HERO_PORTRAIT_IMG,
  OWNER_PROFILE,
  SKILL_GROUPS,
  TECH_STACK_MARQUEE,
} from '../data/defaultData';
import { getUiCopy } from '../data/translations';
import type { ArticleItem, ProjectItem, ServiceItem } from '../types/portfolio';
import { ProjectCtaBanner } from '../components/ProjectCtaBanner';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServiceEnvelopes } from '../components/ServiceEnvelopes';
import { ServiceIcon } from '../components/ServiceIcon';
import { SmartImage } from '../components/SmartImage';
import { TechBadgeIcon } from '../components/TechBadgeIcon';

interface HomePageProps {
  services: ServiceItem[];
  projects: ProjectItem[];
  articles: ArticleItem[];
  onNavigate: (path: string) => void;
}

export function HomePage({ services, projects, articles, onNavigate }: HomePageProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);
  const prefersReducedMotion = useReducedMotion();

  const [serviceIndex, setServiceIndex] = useState(0);
  const [openEnvelopeSlug, setOpenEnvelopeSlug] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [openTimelineIdx, setOpenTimelineIdx] = useState<number | null>(0);
  const [mobileZoomKey, setMobileZoomKey] = useState(0);

  useEffect(() => {
    setServiceIndex(0);
  }, [lang]);

  useEffect(() => {
    const count = t.hero.animatedServices.length;
    if (count <= 1) return;

    const timer = window.setInterval(() => {
      setServiceIndex((prev) => (prev + 1) % count);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [t.hero.animatedServices.length]);

  const currentAnimatedService =
    t.hero.animatedServices[serviceIndex % t.hero.animatedServices.length];
  const recentArticles = articles.slice(0, 3);

  const renderGroupIcon = (icon: 'code' | 'layers' | 'paintbrush') => {
    switch (icon) {
      case 'layers':
        return <Layers className="w-5 h-5" />;
      case 'paintbrush':
        return <Paintbrush className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full">
      {/* 1. HERO (Adaptatif clair/sombre sur mobile & desktop · Titre positionnement + phrase service animée) */}
      <section
        onClick={() => {
          if (window.innerWidth < 768) {
            setMobileZoomKey((k) => k + 1);
          }
        }}
        className="relative overflow-hidden bg-[#f9f8f6] dark:bg-[#09090d] min-h-[100svh] md:min-h-0 flex flex-col md:block pt-20 pb-7 sm:pt-24 sm:pb-9 md:pt-28 lg:pt-24 md:pb-0 transition-colors duration-300"
      >
        {/* Mobile Portrait Background positioned cleanly below fixed Navbar */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_30%,rgba(124,58,237,0.14),rgba(249,248,246,0.96)_76%)] dark:bg-[radial-gradient(circle_at_50%_32%,rgba(124,58,237,0.32),rgba(9,9,13,0.98)_76%)] transition-colors duration-300"
        >
          <div className="absolute top-16 inset-x-0 bottom-0 overflow-hidden">
            <img
              key={mobileZoomKey}
              src={HERO_PORTRAIT_IMG}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="animate-hero-dezoom w-full h-full object-cover object-top opacity-[0.20] dark:opacity-35 transition-opacity duration-300"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#f9f8f6]/20 via-[#f9f8f6]/68 to-[#f9f8f6] dark:from-[#09090d]/35 dark:via-[#09090d]/70 dark:to-[#09090d]/96" />
        </div>

        {/* Desktop Atmospheric Blobs (Violet électrique + léger or) */}
        <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="animate-float-slow absolute -top-28 right-[8%] w-[420px] h-[420px] rounded-full bg-[#7c3aed]/20 dark:bg-[#7c3aed]/22 blur-[95px]" />
          <div className="animate-float-slow absolute -bottom-16 left-[5%] w-[320px] h-[320px] rounded-full bg-[#9d7bff]/15 dark:bg-[#9d7bff]/14 blur-[95px]" />
          <div className="hidden lg:block animate-float-slow absolute bottom-[14%] right-[16%] w-[210px] h-[210px] rounded-full bg-[#f5b042]/18 dark:bg-[#f5b042]/10 blur-[85px]" />

          <div className="animate-spin-slow absolute top-[14%] left-[6%] w-12 h-12 rounded border border-[#7c3aed]/20 dark:border-[#9d7bff]/20 rotate-45" />
          <div className="animate-spin-slow absolute bottom-[22%] right-[6%] w-9 h-9 rounded border border-[#f5b042]/25 rotate-12" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col md:block">
          <div className="flex flex-col md:grid md:grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 md:items-end flex-1 md:flex-initial">
            {/* Colonne gauche */}
            <div className="lg:col-span-7 text-center lg:text-left flex-1 md:flex-initial flex flex-col justify-between md:block md:self-center md:pb-6 lg:pb-14">
              <div className="my-auto md:my-0 py-4 md:py-0 md:mb-7">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[30px] bg-[#7c3aed]/[0.06] dark:bg-[#9d7bff]/[0.08] border border-[#7c3aed]/20 dark:border-[#9d7bff]/25 text-xs font-semibold tracking-wide text-[#7c3aed] dark:text-[#c4b5fd] mb-4 backdrop-blur-xs">
                  <i
                    aria-hidden="true"
                    className="fa-solid fa-signature text-[#c8820a] dark:text-[#f5b042] text-sm"
                  />
                  <span>{t.hero.eyebrow}</span>
                </div>

                <h1 className="font-display font-extrabold tracking-tight leading-[1.12] mb-3.5 text-[clamp(1.3rem,6.2vw,1.9rem)] sm:text-4xl lg:text-[46px] text-[#0d0d14] dark:text-white">
                  <span className="block whitespace-nowrap">{t.hero.headlineLead}</span>
                  <span className="flex flex-nowrap items-baseline justify-center lg:justify-start gap-1.5 sm:gap-2.5 leading-[1.15] whitespace-nowrap">
                    <span className="text-[clamp(1.12rem,5.2vw,1.65rem)] sm:text-4xl lg:text-[46px] shrink-0">
                      {t.hero.headlineConnector}
                    </span>
                    <span className="inline-grid align-baseline overflow-hidden py-0.5 pr-1">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={currentAnimatedService}
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="font-graceful inline-block whitespace-nowrap font-bold tracking-normal text-[clamp(1.34rem,6.3vw,2.05rem)] sm:text-[42px] lg:text-[52px] leading-[1.12] text-[#7c3aed] dark:text-[#d8b4fe]"
                        >
                          {currentAnimatedService}
                          <span className="text-[#c8820a] dark:text-[#f5b042]">.</span>
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af] text-center lg:text-left leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6">
                  {t.hero.desc}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('/contact');
                    }}
                    className="btn-brand-gradient inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer"
                  >
                    {t.hero.ctaPrimary}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('/realisations');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg border border-[#e4e0d8] dark:border-white/18 bg-white/85 dark:bg-white/[0.05] text-[#0d0d14] dark:text-white hover:border-[#7c3aed] dark:hover:border-[#9d7bff] hover:text-[#7c3aed] dark:hover:text-[#c4b5fd] font-medium text-sm transition-all cursor-pointer backdrop-blur-xs"
                  >
                    {t.hero.ctaSecondary}
                  </button>
                </div>
              </div>

              <div className="mt-auto md:mt-0 self-center lg:self-start inline-flex items-center gap-4 min-[380px]:gap-6 sm:gap-8 pt-5 border-t border-[#e4e0d8] dark:border-white/12">
                <div className="flex flex-col">
                  <span className="font-display text-2xl sm:text-[26px] font-extrabold font-mono-nums text-[#0d0d14] dark:text-white leading-none">
                    5
                    <span className="text-[#c8820a] dark:text-[#f5b042] text-lg font-bold">
                      +
                    </span>
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#525866] dark:text-[#9ca3af] mt-1.5">
                    {t.hero.statProjects}
                  </span>
                </div>

                <div className="w-px h-8 bg-[#e4e0d8] dark:bg-white/12" />

                <div className="flex flex-col">
                  <span className="font-display text-2xl sm:text-[26px] font-extrabold font-mono-nums text-[#0d0d14] dark:text-white leading-none">
                    100
                    <span className="text-[#c8820a] dark:text-[#f5b042] text-lg font-bold">
                      %
                    </span>
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#525866] dark:text-[#9ca3af] mt-1.5">
                    {t.hero.statSatisfaction}
                  </span>
                </div>

                <div className="w-px h-8 bg-[#e4e0d8] dark:bg-white/12" />

                <div className="flex flex-col">
                  <span className="font-display text-2xl sm:text-[26px] font-extrabold font-mono-nums text-[#0d0d14] dark:text-white leading-none">
                    2
                    <span className="text-[#c8820a] dark:text-[#f5b042] text-lg font-bold ml-0.5">
                      {t.hero.statExpValue}
                    </span>
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#525866] dark:text-[#9ca3af] mt-1.5">
                    {t.hero.statExpLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Colonne droite Desktop : Portrait PNG détouré ancré tout en bas sur la bande déroulante */}
            <div className="hidden md:flex lg:col-span-5 justify-center self-end">
              <div className="relative w-full max-w-[440px] flex items-end justify-center pt-2">
                <div
                  aria-hidden="true"
                  className="absolute bottom-6 w-[340px] h-[340px] sm:w-[380px] sm:h-[380px] rounded-full bg-gradient-to-tr from-[#7c3aed]/25 via-[#9d7bff]/15 to-[#f5b042]/20 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-4 w-[320px] h-[320px] sm:w-[365px] sm:h-[365px] rounded-full border border-[#7c3aed]/25 dark:border-[#9d7bff]/28"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-10 w-[270px] h-[270px] sm:w-[310px] sm:h-[310px] rounded-full border border-[#c8820a]/25 dark:border-[#f5b042]/22"
                />

                <div className="relative z-10 w-[330px] sm:w-[390px] h-[420px] lg:h-[470px] flex items-end justify-center">
                  <img
                    src={HERO_PORTRAIT_IMG}
                    alt="Carlos Kouye, développeur web, créateur de tunnels de vente et designer graphique & IA"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-contain object-bottom block drop-shadow-[0_18px_38px_rgba(124,58,237,0.26)]"
                  />
                </div>

                {/* 4 Badges flottants autour du portrait */}
                <div className="animate-float-slow flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/95 dark:bg-[#15151f]/95 backdrop-blur-md border border-[#e4e0d8] dark:border-[#7c3aed]/40 shadow-lg absolute top-8 -left-2 z-20 text-xs font-semibold text-[#0d0d14] dark:text-slate-100">
                  <Code2 className="w-4 h-4 text-[#7c3aed] dark:text-[#9d7bff]" />
                  <span>{t.hero.badgeDev}</span>
                </div>

                <div className="animate-float-slow flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/95 dark:bg-[#15151f]/95 backdrop-blur-md border border-[#e4e0d8] dark:border-[#7c3aed]/40 shadow-lg absolute top-20 -right-2 z-20 text-xs font-semibold text-[#0d0d14] dark:text-slate-100">
                  <Palette className="w-4 h-4 text-[#7c3aed] dark:text-[#9d7bff]" />
                  <span>{t.hero.badgeDesign}</span>
                </div>

                <div className="animate-float-slow flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/95 dark:bg-[#15151f]/95 backdrop-blur-md border border-[#e4e0d8] dark:border-[#7c3aed]/40 shadow-lg absolute bottom-20 -left-4 z-20 text-xs font-semibold text-[#0d0d14] dark:text-slate-100">
                  <Cpu className="w-4 h-4 text-[#7c3aed] dark:text-[#c4b5fd]" />
                  <span>{t.hero.badgeAi}</span>
                </div>

                <div className="animate-float-slow flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/95 dark:bg-[#15151f]/95 backdrop-blur-md border border-[#e4e0d8] dark:border-[#f5b042]/35 shadow-lg absolute bottom-10 -right-2 z-20 text-xs font-semibold text-[#0d0d14] dark:text-slate-100">
                  <Filter className="w-4 h-4 text-[#c8820a] dark:text-[#f5b042]" />
                  <span>{t.hero.badgeFunnel}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BANDE TECH DÉFILANTE (collée directement sous le portrait desktop) */}
      <section
        aria-label="Technologies maîtrisées"
        className="relative border-y border-[#e4e0d8] dark:border-[#262636] bg-[#f1efe9] dark:bg-[#101017] py-4 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#f1efe9] dark:from-[#101017] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#f1efe9] dark:from-[#101017] to-transparent z-10" />

        <div className="animate-marquee flex items-center gap-4">
          {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] shadow-xs shrink-0"
            >
              <TechBadgeIcon
                iconUrl={tech.iconUrl}
                fallbackKey={tech.fallbackKey}
                alt={tech.name}
                className="w-5 h-5"
              />
              <span className="text-xs sm:text-sm font-medium text-[#0d0d14] dark:text-[#e2e8f0] whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. À PROPOS */}
      <section id="a-propos" className="bg-[#f1efe9] dark:bg-[#101017] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal className="lg:col-span-5 relative">
              <div className="relative rounded-2xl border border-[#e4e0d8] dark:border-[#262636] bg-gradient-to-br from-[#ede9fe] via-[#f5f3ff] to-[#fef3c7]/60 dark:from-[#1d1738] dark:via-[#151524] dark:to-[#101017] overflow-hidden aspect-[4/5] max-h-[470px] mx-auto flex items-end justify-center pt-5">
                <SmartImage
                  src={HERO_PORTRAIT_IMG}
                  alt="Portrait professionnel de Carlos Kouye, développeur et designer IA"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(124,58,237,0.22)]"
                />
              </div>

              <div className="absolute -bottom-4 right-4 sm:-right-4 flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white dark:bg-[#15151f] border border-[#e4e0d8] dark:border-[#262636] shadow-xl">
                <Star className="w-6 h-6 text-[#f5b042] fill-[#f5b042] shrink-0" />
                <div>
                  <strong className="block font-display text-base font-bold text-[#7c3aed] dark:text-[#9d7bff]">
                    {t.about.expYears}
                  </strong>
                  <span className="text-xs text-[#525866] dark:text-[#9ca3af]">
                    {t.about.expLabel}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-3.5">
                {t.about.badge}
              </span>

              <h2 className="font-display text-[22px] min-[390px]:text-2xl sm:text-3xl lg:text-[34px] font-bold leading-snug text-[#0d0d14] dark:text-[#f8fafc] mb-4">
                {t.about.titleStart}{' '}
                <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.about.titleAccent}</span>
              </h2>

              <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af] text-justify lg:text-left hyphens-auto leading-relaxed mb-3">
                {t.about.p1Start}{' '}
                <strong className="text-[#0d0d14] dark:text-[#f8fafc] font-semibold">
                  {OWNER_PROFILE.name}
                </strong>
                {t.about.p1Body}
              </p>

              <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af] text-justify lg:text-left hyphens-auto leading-relaxed mb-6">
                {t.about.p2}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-5 border-y border-[#e4e0d8] dark:border-[#262636] mb-8">
                {[
                  { value: '5+', label: t.about.statProjects },
                  { value: '100%', label: t.about.statSatisfaction },
                  { value: '48h', label: t.about.statDelay },
                  { value: `${services.length}`, label: t.about.statSkills },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <span className="block font-display text-2xl font-extrabold font-mono-nums text-[#0d0d14] dark:text-white">
                      {stat.value}
                    </span>
                    <span className="text-[11px] font-medium text-[#525866] dark:text-[#9ca3af]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="btn-brand-gradient inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all cursor-pointer"
                >
                  {t.about.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. SERVICES : 4 CARTES SUR UNE LIGNE SUR DESKTOP */}
      <section id="services" className="bg-[#f9f8f6] dark:bg-[#09090d] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-4">
              {t.services.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-3">
              {t.services.titleStart}{' '}
              <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.services.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af]">
              {t.services.subtitle}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc, idx) => (
              <ScrollReveal key={svc.id} delay={idx * 0.06}>
                <article className="h-full rounded-2xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] p-6 flex flex-col justify-between gap-5 shadow-sm hover:-translate-y-1.5 hover:border-[#7c3aed]/50 dark:hover:border-[#9d7bff]/50 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="font-display text-3xl font-extrabold font-mono-nums leading-none text-[#c8820a]/30 dark:text-[#f5b042]/28">
                        0{idx + 1}.
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-[#7c3aed]/10 dark:bg-[#9d7bff]/15 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#9d7bff] flex items-center justify-center shrink-0">
                        <ServiceIcon name={svc.icon} className="w-6 h-6" />
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-2.5 leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#525866] dark:text-[#9ca3af] leading-relaxed mb-4">
                      {svc.shortDesc}
                    </p>
                    <p className="text-xs font-medium text-[#7c3aed] dark:text-[#c4b5fd]">
                      {svc.technologies.slice(0, 3).join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#e4e0d8]/80 dark:border-[#262636] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0d0d14] dark:text-[#f8fafc] hover:text-[#7c3aed] dark:hover:text-[#9d7bff] hover:underline cursor-pointer"
                    >
                      {t.services.more}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/realisations?service=${svc.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#7c3aed] dark:text-[#9d7bff] hover:underline cursor-pointer"
                    >
                      {t.services.envelope}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPÉTENCES : 3 cartes avec vraies icônes Devicon SVG */}
      <section
        id="competences"
        className="bg-[#f1efe9] dark:bg-[#101017] border-y border-[#e4e0d8] dark:border-[#262636] py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-4">
              {t.skills.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-3">
              {t.skills.titleStart}{' '}
              <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.skills.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af]">
              {t.skills.subtitle}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_GROUPS.map((group, gIdx) => (
              <ScrollReveal
                key={group.title}
                delay={gIdx * 0.08}
                className={gIdx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <div className="h-full rounded-2xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] p-6 sm:p-7 shadow-sm hover:-translate-y-1.5 hover:border-[#7c3aed]/50 dark:hover:border-[#9d7bff]/50 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#e4e0d8] dark:border-[#262636]">
                    <div className="w-11 h-11 rounded-xl bg-[#7c3aed]/10 dark:bg-[#9d7bff]/14 text-[#7c3aed] dark:text-[#9d7bff] flex items-center justify-center shrink-0">
                      {renderGroupIcon(group.icon)}
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0d0d14] dark:text-[#f8fafc]">
                      {t.skills.groups[gIdx] || group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f9f8f6] dark:bg-[#0d0d14] border border-[#e4e0d8] dark:border-[#262636] hover:border-[#7c3aed] dark:hover:border-[#9d7bff] text-xs font-medium text-[#0d0d14] dark:text-[#e2e8f0] transition-colors"
                      >
                        <TechBadgeIcon
                          iconUrl={item.iconUrl}
                          fallbackKey={item.fallbackKey}
                          alt={item.name}
                          className="w-[18px] h-[18px]"
                        />
                        <span>{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MES RÉALISATIONS */}
      <section id="realisations" className="bg-[#f9f8f6] dark:bg-[#09090d] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-4">
              {t.envelopes.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-3">
              {t.envelopes.titleStart}{' '}
              <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.envelopes.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af]">
              {t.envelopes.subtitle}
            </p>
          </ScrollReveal>

          <ServiceEnvelopes
            services={services}
            projects={projects}
            activeSlug={openEnvelopeSlug}
            onSelectEnvelope={setOpenEnvelopeSlug}
            onOpenProject={(id) => onNavigate(`/realisations/${id}`)}
            onOpenFullRealisations={(slug) => onNavigate(`/realisations?service=${slug}`)}
            compactHeader
          />

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => onNavigate('/realisations')}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl border border-[#0d0d14]/20 dark:border-white/20 text-[#0d0d14] dark:text-white hover:bg-[#7c3aed] hover:text-white hover:border-transparent font-semibold text-sm transition-all cursor-pointer"
            >
              {t.envelopes.allProjectsBtn}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. ARTICLES RÉCENTS */}
      <section
        id="blog"
        className="bg-[#f1efe9] dark:bg-[#101017] border-y border-[#e4e0d8] dark:border-[#262636] py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-4">
              {t.blog.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-3">
              {t.blog.titleStart}{' '}
              <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.blog.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af]">
              {t.blog.subtitle}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentArticles.map((art, aIdx) => (
              <ScrollReveal
                key={art.id}
                delay={aIdx * 0.08}
                className={aIdx === 2 && recentArticles.length === 3 ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <article className="h-full group rounded-2xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] overflow-hidden flex flex-col shadow-sm hover:-translate-y-1.5 hover:border-[#7c3aed]/50 dark:hover:border-[#9d7bff]/50 transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/blog/${art.id}`)}
                    className="block aspect-[16/10] w-full overflow-hidden cursor-pointer"
                  >
                    <SmartImage
                      src={art.imageUrl}
                      alt={`${art.title} — ${art.category}`}
                      fallbackTitle={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono-nums text-[#525866] dark:text-[#9ca3af] mb-2">
                        <span className="text-[#7c3aed] dark:text-[#9d7bff] font-semibold">
                          {art.category}
                        </span>{' '}
                        · {art.date} · {art.readTime}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#0d0d14] dark:text-[#f8fafc] group-hover:text-[#7c3aed] dark:group-hover:text-[#9d7bff] transition-colors mb-2">
                        {art.title}
                      </h3>
                      <p className="text-sm text-[#525866] dark:text-[#9ca3af] line-clamp-3 leading-relaxed">
                        {art.excerpt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/blog/${art.id}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c3aed] dark:text-[#9d7bff] hover:gap-2.5 transition-all self-start cursor-pointer"
                    >
                      {t.blog.readMore}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl border border-[#0d0d14]/20 dark:border-white/20 text-[#0d0d14] dark:text-white hover:bg-[#7c3aed] hover:text-white hover:border-transparent font-semibold text-sm transition-all cursor-pointer"
            >
              {t.blog.allArticles}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. PARCOURS : 2 colonnes + Accordéon interactif avec en-tête cohérent Carlos Kouye */}
      <section className="relative bg-[#f9f8f6] dark:bg-[#09090d] py-20 lg:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/4 w-[380px] h-[380px] rounded-full bg-[#7c3aed]/10 dark:bg-[#7c3aed]/10 blur-[120px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Colonne gauche */}
            <ScrollReveal className="lg:col-span-5 text-center lg:text-left">
              <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-4">
                {t.timeline.badge}
              </span>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0d0d14] dark:text-[#f8fafc] leading-[1.18] mb-4">
                {t.timeline.titleStart}{' '}
                <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.timeline.titleAccent}</span>
              </h2>

              <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af] text-justify lg:text-left hyphens-auto leading-relaxed mb-7">
                {t.timeline.subtitle}
              </p>

              {/* Carte Disponibilité avec portrait carré */}
              <div className="rounded-2xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] p-4 flex items-center gap-4 shadow-sm mb-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-gradient-to-br from-[#7c3aed]/15 to-[#f5b042]/15 border border-[#e4e0d8] dark:border-[#262636] shrink-0">
                  <SmartImage
                    src={HERO_PORTRAIT_IMG}
                    alt={OWNER_PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-display font-bold text-sm sm:text-base text-[#0d0d14] dark:text-[#f8fafc]">
                    <span className="w-2 h-2 rounded-full bg-[#22c55e] shrink-0" />
                    <span className="truncate">{t.timeline.availableTitle}</span>
                  </div>
                  <p className="text-xs text-[#525866] dark:text-[#9ca3af] mt-0.5">
                    {t.timeline.availableSub}
                  </p>
                </div>
              </div>

              {/* 2 Cartes Diplômes / Certificats */}
              <div className="space-y-2.5 mb-7">
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] text-xs font-medium text-[#0d0d14] dark:text-[#f8fafc] w-full">
                  <Award className="w-4 h-4 text-[#c8820a] dark:text-[#f5b042] shrink-0" />
                  <span>{t.timeline.cred1}</span>
                </div>
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] text-xs font-medium text-[#0d0d14] dark:text-[#f8fafc] w-full">
                  <GraduationCap className="w-4 h-4 text-[#7c3aed] dark:text-[#9d7bff] shrink-0" />
                  <span>{t.timeline.cred2}</span>
                </div>
              </div>

              {/* Boutons CTA */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="btn-brand-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer"
                >
                  {t.timeline.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={OWNER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] text-sm font-semibold text-[#0d0d14] dark:text-[#f8fafc] hover:border-[#7c3aed] dark:hover:border-[#9d7bff] transition-colors"
                >
                  {t.timeline.ctaSecondary}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>

            {/* Colonne droite : Liste Accordéon Interactive */}
            <ScrollReveal delay={0.08} className="lg:col-span-7 space-y-3.5">
              {DEFAULT_TIMELINE.map((item, idx) => {
                const isOpen = openTimelineIdx === idx;
                const initial = item.title.trim().charAt(0).toUpperCase();

                return (
                  <div
                    key={item.title}
                    className={`rounded-2xl border bg-white dark:bg-[#15151f] transition-all overflow-hidden ${
                      isOpen
                        ? 'border-[#7c3aed]/50 dark:border-[#9d7bff]/55 shadow-md'
                        : 'border-[#e4e0d8] dark:border-[#262636] shadow-xs'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenTimelineIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-[#f9f8f6] dark:bg-[#0d0d14] border border-[#e4e0d8] dark:border-[#262636] font-display font-bold text-base text-[#7c3aed] dark:text-[#9d7bff] flex items-center justify-center shrink-0">
                          {initial}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-base sm:text-lg text-[#0d0d14] dark:text-[#f8fafc] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#525866] dark:text-[#9ca3af] truncate mt-0.5">
                            {item.institution}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                        <span className="hidden sm:inline text-xs font-mono-nums text-[#525866] dark:text-[#9ca3af]">
                          {item.period}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                            isOpen
                              ? 'btn-brand-gradient shadow-sm'
                              : 'bg-[#f1efe9] dark:bg-[#0d0d14] text-[#0d0d14] dark:text-[#f8fafc]'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 sm:pl-[84px]">
                        <p className="sm:hidden text-xs font-mono-nums font-semibold text-[#c8820a] dark:text-[#f5b042] mb-1.5">
                          {item.period}
                        </p>
                        <p className="text-sm text-[#525866] dark:text-[#9ca3af] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="bg-[#f1efe9] dark:bg-[#101017] border-t border-[#e4e0d8] dark:border-[#262636] py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-4">
              {t.faq.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-3">
              {t.faq.titleStart}{' '}
              <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.faq.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af]">
              {t.faq.subtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.06} className="space-y-3">
            {DEFAULT_FAQ.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-xl border transition-all overflow-hidden bg-white dark:bg-[#15151f] ${
                    isOpen
                      ? 'border-[#7c3aed]/60 dark:border-[#9d7bff]/60 shadow-md'
                      : 'border-[#e4e0d8] dark:border-[#262636]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left font-display font-semibold text-sm sm:text-base cursor-pointer transition-colors ${
                      isOpen
                        ? 'text-[#7c3aed] dark:text-[#9d7bff]'
                        : 'text-[#0d0d14] dark:text-[#f8fafc]'
                    }`}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#7c3aed] dark:text-[#9d7bff] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-[#525866] dark:text-[#9ca3af] leading-relaxed border-t border-[#e4e0d8]/60 dark:border-[#262636]/60 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* 10. CTA FINALE */}
      <ProjectCtaBanner onNavigate={onNavigate} showOffersButton />
    </div>
  );
}
