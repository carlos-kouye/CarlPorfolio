import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiCopy } from '../data/translations';
import type { ServiceItem } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { ProjectCtaBanner } from '../components/ProjectCtaBanner';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServiceIcon } from '../components/ServiceIcon';

interface ServicesPageProps {
  services: ServiceItem[];
  onNavigate: (path: string) => void;
}

export function ServicesPage({ services, onNavigate }: ServicesPageProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);
  const [selectedSlug, setSelectedSlug] = useState<string>('all');
  const resultsRef = useRef<HTMLElement>(null);

  const visibleServices = useMemo(
    () => (selectedSlug === 'all' ? services : services.filter((s) => s.slug === selectedSlug)),
    [services, selectedSlug],
  );

  const handleFilterClick = (slug: string) => {
    setSelectedSlug(slug);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={t.pages.services.eyebrow}
        titlePrefix={t.pages.services.titleStart}
        titleAccent={t.pages.services.titleAccent}
        subtitle={t.pages.services.subtitle}
        breadcrumbLabel={t.pages.services.breadcrumb}
        onNavigate={onNavigate}
        withFilters
      >
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2 lg:flex-nowrap">
            <button
              type="button"
              onClick={() => handleFilterClick('all')}
              title={`${lang === 'en' ? 'All services' : 'Tous'} (${services.length})`}
              className={`px-2 sm:px-3.5 py-2.5 rounded-xl text-[10.5px] min-[390px]:text-[11px] sm:text-xs font-semibold truncate sm:whitespace-nowrap sm:shrink-0 transition-all cursor-pointer ${
                selectedSlug === 'all'
                  ? 'btn-brand-gradient shadow-md'
                  : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]'
              }`}
            >
              {lang === 'en' ? 'All services' : 'Tous'} ({services.length})
            </button>
            {services.map((svc) => {
              const active = selectedSlug === svc.slug;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => handleFilterClick(svc.slug)}
                  title={svc.title}
                  className={`px-2 sm:px-3.5 py-2.5 rounded-xl text-[10.5px] min-[390px]:text-[11px] sm:text-xs font-semibold truncate sm:whitespace-nowrap sm:shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'btn-brand-gradient shadow-md'
                      : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]'
                  }`}
                >
                  {svc.title}
                </button>
              );
            })}
          </div>
        </div>
      </PageHeader>

      {/* Alternating Detailed Service Blocks */}
      <section ref={resultsRef} className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 space-y-8">
        {visibleServices.map((svc) => {
          const idx = services.findIndex((item) => item.id === svc.id);
          return (
          <ScrollReveal key={svc.id} delay={idx * 0.05}>
          <div
            className="rounded-2xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-sm"
          >
            <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-display font-mono-nums text-2xl font-extrabold text-[#c8820a]/30 dark:text-[#f5b042]/28">
                  0{idx + 1}.
                </span>
                <div className="w-11 h-11 rounded-xl bg-[#7c3aed]/10 dark:bg-[#9d7bff]/15 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#9d7bff] flex items-center justify-center">
                  <ServiceIcon name={svc.icon} className="w-5 h-5" />
                </div>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-3">
                {svc.title}
              </h2>
              <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af] leading-relaxed mb-5">
                {svc.fullDesc || svc.shortDesc}
              </p>

              <p className="text-xs font-medium text-[#525866] dark:text-[#9ca3af] mb-6">
                {t.pages.services.stack}{' '}
                <span className="text-[#0d0d14] dark:text-[#f8fafc]">
                  {svc.technologies.join(' · ')}
                </span>
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(`/contact?service=${encodeURIComponent(svc.title)}`)}
                  className="btn-brand-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
                >
                  {t.pages.services.quote}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(`/realisations?service=${svc.slug}`)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#e4e0d8] dark:border-[#262636] bg-[#f9f8f6] dark:bg-[#0d0d14] text-[#0d0d14] dark:text-[#f8fafc] text-sm font-semibold hover:border-[#7c3aed] dark:hover:border-[#9d7bff] transition-colors cursor-pointer"
                >
                  {t.pages.services.openEnvelope}
                </button>
              </div>
            </div>

            <div
              className={`lg:col-span-5 rounded-xl border border-[#e4e0d8] dark:border-[#262636] bg-[#f9f8f6] dark:bg-[#0d0d14] p-6 ${
                idx % 2 === 1 ? 'lg:order-1' : ''
              }`}
            >
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#0d0d14] dark:text-[#f8fafc] mb-4">
                {t.pages.services.included}
              </h3>
              <ul className="space-y-3">
                {svc.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#0d0d14] dark:text-[#f8fafc]"
                  >
                    <Check className="w-4 h-4 text-[#7c3aed] dark:text-[#9d7bff] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </ScrollReveal>
          );
        })}
      </section>

      {/* Comment je travaille — Processus connecté en 4 étapes */}
      <section className="relative bg-[#f1efe9] dark:bg-[#101017] border-y border-[#e4e0d8] dark:border-[#262636] py-16 lg:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-72 h-72 rounded-full bg-[#7c3aed]/12 blur-[95px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-3">
              {t.workflow.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-3">
              {t.workflow.titleStart}{' '}
              <span className="text-[#7c3aed] dark:text-[#9d7bff]">{t.workflow.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#525866] dark:text-[#9ca3af]">
              {t.workflow.subtitle}
            </p>
          </div>

          <div className="relative">
            {/* Ligne de connexion horizontale desktop entre les 4 étapes */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#7c3aed]/50 via-[#9d7bff]/70 to-[#f5b042]/60"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.workflow.steps.map((step, sIdx) => (
                <ScrollReveal key={step.num} delay={sIdx * 0.07}>
                <div
                  className="h-full relative rounded-2xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] p-6 shadow-sm hover:-translate-y-1.5 hover:border-[#7c3aed]/45 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-full btn-brand-gradient font-display font-mono-nums font-bold text-sm flex items-center justify-center shadow-[0_0_0_5px_rgba(124,58,237,0.14)] relative z-10">
                      {step.num}
                    </div>
                    <span className="text-[11px] font-mono-nums font-semibold text-[#c8820a] dark:text-[#f5b042]">
                      {step.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#525866] dark:text-[#9ca3af] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi me choisir */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Clock,
              title: lang === 'en' ? 'On-time delivery' : 'Délais respectés',
              desc:
                lang === 'en'
                  ? 'Fast turnaround with regular milestone updates throughout the project.'
                  : 'Livraison rapide avec points d’avancement réguliers à chaque étape clé.',
            },
            {
              icon: Sparkles,
              title: lang === 'en' ? 'Conversion-driven design' : 'Design orienté conversion',
              desc:
                lang === 'en'
                  ? 'Every screen is crafted for visual clarity and concrete user action.'
                  : 'Chaque interface vise la clarté visuelle et l’action concrète de vos visiteurs.',
            },
            {
              icon: ShieldCheck,
              title: lang === 'en' ? 'Full autonomy after launch' : 'Autonomie après livraison',
              desc:
                lang === 'en'
                  ? 'Manage your projects, blog, and offers easily through your Admin dashboard.'
                  : 'Grâce à votre espace Admin et aux guides fournis, vous gardez la main sur votre site.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] p-6"
            >
              <item.icon className="w-6 h-6 text-[#7c3aed] dark:text-[#9d7bff] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#525866] dark:text-[#9ca3af]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ProjectCtaBanner onNavigate={onNavigate} alternateSurface />
    </div>
  );
}
