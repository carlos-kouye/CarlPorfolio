import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiCopy } from '../data/translations';
import type { ProjectItem, ServiceItem } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { ProjectCtaBanner } from '../components/ProjectCtaBanner';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServiceEnvelopes } from '../components/ServiceEnvelopes';
import { SmartImage } from '../components/SmartImage';

interface RealisationsPageProps {
  services: ServiceItem[];
  projects: ProjectItem[];
  initialServiceSlug?: string | null;
  onNavigate: (path: string) => void;
}

export function RealisationsPage({
  services,
  projects,
  initialServiceSlug = null,
  onNavigate,
}: RealisationsPageProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);

  const [activeSlug, setActiveSlug] = useState<string | null>(initialServiceSlug);
  const [filterService, setFilterService] = useState<string>(initialServiceSlug || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const resultsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setActiveSlug(initialServiceSlug);
    if (initialServiceSlug) {
      setFilterService(initialServiceSlug);
    }
  }, [initialServiceSlug]);

  const handleSelectEnvelope = (slug: string | null) => {
    setActiveSlug(slug);
    if (slug) {
      setFilterService(slug);
      window.history.replaceState({}, '', `/realisations?service=${encodeURIComponent(slug)}`);
    } else {
      window.history.replaceState({}, '', '/realisations');
    }
  };

  const handleTopFilterClick = (slug: string | null) => {
    handleSelectEnvelope(slug);
    if (!slug) {
      setFilterService('all');
    }
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((proj) => {
      const matchesService = filterService === 'all' || proj.serviceSlug === filterService;
      if (!matchesService) return false;
      if (!q) return true;
      const hay = [
        proj.title,
        proj.summary,
        proj.client,
        proj.serviceLabel,
        proj.subCategory || '',
        ...proj.technologies,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [projects, filterService, searchQuery]);

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={t.pages.realisations.eyebrow}
        titlePrefix={t.pages.realisations.titleStart}
        titleAccent={t.pages.realisations.titleAccent}
        subtitle={t.pages.realisations.subtitle}
        breadcrumbLabel={t.pages.realisations.breadcrumb}
        onNavigate={onNavigate}
        withFilters
      >
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2 lg:flex-nowrap">
            <button
              type="button"
              onClick={() => handleTopFilterClick(null)}
              title={`${t.pages.realisations.allCategory} (${projects.length})`}
              className={`px-2 sm:px-3 xl:px-3.5 py-2.5 rounded-xl text-[10.5px] min-[390px]:text-[11px] xl:text-xs font-semibold truncate sm:whitespace-nowrap sm:shrink-0 transition-all cursor-pointer ${
                filterService === 'all' && !activeSlug
                  ? 'btn-brand-gradient shadow-md'
                  : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]'
              }`}
            >
              {t.pages.realisations.allCategory} ({projects.length})
            </button>
            {services.map((svc) => {
              const count = projects.filter((p) => p.serviceSlug === svc.slug).length;
              const active = activeSlug === svc.slug || (!activeSlug && filterService === svc.slug);
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => handleTopFilterClick(svc.slug)}
                  title={`${svc.title} (${count})`}
                  className={`px-2 sm:px-3 xl:px-3.5 py-2.5 rounded-xl text-[10.5px] min-[390px]:text-[11px] xl:text-xs font-semibold truncate sm:whitespace-nowrap sm:shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'btn-brand-gradient shadow-md'
                      : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]'
                  }`}
                >
                  {svc.title} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </PageHeader>

      {/* 1. Compact Square Service Envelopes */}
      <section ref={resultsRef} className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <p className="text-center text-xs font-mono-nums text-[#566070] dark:text-[#9aa7bd] mb-6">
          <span className="font-semibold text-[#b5780c] dark:text-[#f5b042]">{services.length}</span>{' '}
          {t.pages.realisations.envelopesCount} ·{' '}
          <span className="font-semibold text-[#6d4aff] dark:text-[#a07cff]">{projects.length}</span>{' '}
          {t.pages.realisations.projectsCount}
        </p>
        <ServiceEnvelopes
          services={services}
          projects={projects}
          activeSlug={activeSlug}
          onSelectEnvelope={handleSelectEnvelope}
          onOpenProject={(id) => onNavigate(`/realisations/${id}`)}
        />
      </section>

      {/* 2. Searchable & Filterable Portfolio Catalogue */}
      <section className="border-t border-[#e4e0d8] dark:border-[#262636] bg-[#f1efe9] dark:bg-[#101017] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[1.4px] bg-[#7c3aed]/10 dark:bg-[#9d7bff]/12 border border-[#7c3aed]/25 dark:border-[#9d7bff]/30 text-[#7c3aed] dark:text-[#c4b5fd] mb-3">
                {t.envelopes.badge}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0d0d14] dark:text-[#f8fafc]">
                {t.pages.realisations.explorerTitleStart}{' '}
                <span className="text-[#7c3aed] dark:text-[#9d7bff]">
                  {t.pages.realisations.explorerTitleAccent}
                </span>
              </h2>
            </div>

            {/* Search bar */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#566070] dark:text-[#9aa7bd] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.pages.realisations.searchPlaceholder}
                aria-label={t.pages.realisations.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#566070] hover:text-[#141a26] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills/Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              type="button"
              onClick={() => setFilterService('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filterService === 'all'
                  ? 'btn-brand-gradient shadow-sm'
                  : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]'
              }`}
            >
              {t.pages.realisations.allCategory} ({projects.length})
            </button>
            {services.map((svc) => {
              const count = projects.filter((p) => p.serviceSlug === svc.slug).length;
              const active = filterService === svc.slug;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setFilterService(svc.slug)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'btn-brand-gradient shadow-sm'
                      : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]'
                  }`}
                >
                  {svc.title} ({count})
                </button>
              );
            })}
          </div>

          {/* Filtered Projects Grid */}
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] p-12 text-center">
              <p className="text-sm text-[#566070] dark:text-[#9aa7bd] mb-4">
                {t.pages.realisations.noResults}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilterService('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg btn-brand-gradient text-xs font-semibold cursor-pointer"
              >
                {t.pages.realisations.resetFilter}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((proj, pIdx) => {
                const topResult = proj.results[0];
                return (
                  <ScrollReveal key={proj.id} delay={pIdx * 0.05}>
                  <article
                    className="h-full group rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] overflow-hidden flex flex-col shadow-sm hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(`/realisations/${proj.id}`)}
                      className="block w-full aspect-[16/10] overflow-hidden cursor-pointer focus:outline-none"
                    >
                      <SmartImage
                        src={proj.imageUrl}
                        alt={`${proj.title} — ${proj.serviceLabel} par Carlos Kouye`}
                        fallbackTitle={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </button>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-mono-nums text-[#525866] dark:text-[#9ca3af] mb-2">
                          <span className="text-[#7c3aed] dark:text-[#9d7bff] font-semibold truncate">
                            {proj.subCategory
                              ? `${proj.serviceLabel} · ${proj.subCategory}`
                              : proj.serviceLabel}
                          </span>
                          <span className="shrink-0">{proj.date}</span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-[#0d0d14] dark:text-[#f8fafc] group-hover:text-[#7c3aed] dark:group-hover:text-[#9d7bff] transition-colors mb-2">
                          {proj.title}
                        </h3>

                        <p className="text-sm text-[#525866] dark:text-[#9ca3af] line-clamp-3 leading-relaxed mb-3">
                          {proj.summary}
                        </p>

                        {topResult && (
                          <p className="text-xs font-semibold text-[#c8820a] dark:text-[#f5b042] font-mono-nums mb-2">
                            {topResult.value} · {topResult.label}
                          </p>
                        )}

                        <p className="text-xs text-[#525866] dark:text-[#9ca3af]">
                          {proj.technologies.slice(0, 4).join(' · ')}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-[#e4e0d8] dark:border-[#262636] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/realisations/${proj.id}`)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c3aed] dark:text-[#9d7bff] hover:underline cursor-pointer"
                        >
                          {t.envelopes.exploreProject}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]"
                          >
                            {t.envelopes.visitLive}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ProjectCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
