import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DESIGN_SUBCATEGORIES } from '../data/defaultData';
import { getUiCopy } from '../data/translations';
import type { ProjectItem, ServiceItem } from '../types/portfolio';
import { ServiceIcon } from './ServiceIcon';
import { SmartImage } from './SmartImage';

interface ServiceEnvelopesProps {
  services: ServiceItem[];
  projects: ProjectItem[];
  activeSlug: string | null;
  onSelectEnvelope: (slug: string | null) => void;
  onOpenProject: (projectId: string) => void;
  onOpenFullRealisations?: (slug: string) => void;
  compactHeader?: boolean;
}

export function ServiceEnvelopes({
  services,
  projects,
  activeSlug,
  onSelectEnvelope,
  onOpenProject,
  onOpenFullRealisations,
  compactHeader = false,
}: ServiceEnvelopesProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);
  const [activeSubCategory, setActiveSubCategory] = useState<string>('all');

  useEffect(() => {
    setActiveSubCategory('all');
  }, [activeSlug]);

  const projectsByService = useMemo(() => {
    const map = new Map<string, ProjectItem[]>();
    services.forEach((s) => map.set(s.slug, []));
    projects.forEach((p) => {
      const existing = map.get(p.serviceSlug) || [];
      existing.push(p);
      map.set(p.serviceSlug, existing);
    });
    return map;
  }, [services, projects]);

  const activeService = useMemo(
    () => services.find((s) => s.slug === activeSlug) || null,
    [services, activeSlug],
  );

  const activeProjects = useMemo(
    () => (activeSlug ? projectsByService.get(activeSlug) || [] : []),
    [projectsByService, activeSlug],
  );

  const subCategories = useMemo(() => {
    const set = new Set<string>();
    if (activeService?.slug === 'design-ia') {
      DESIGN_SUBCATEGORIES.forEach((c) => set.add(c));
    }
    activeProjects.forEach((p) => {
      if (p.subCategory && p.subCategory.trim()) {
        set.add(p.subCategory.trim());
      }
    });
    return Array.from(set);
  }, [activeService, activeProjects]);

  const displayedProjects = useMemo(() => {
    if (activeSubCategory === 'all') return activeProjects;
    return activeProjects.filter((p) => p.subCategory === activeSubCategory);
  }, [activeProjects, activeSubCategory]);

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!activeService ? (
          <motion.div
            key="envelopes-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto"
          >
            {services.map((svc, idx) => {
              const svcProjects = projectsByService.get(svc.slug) || [];
              const previewItems = svcProjects.slice(0, 3);
              const isHighlighted = idx === 0;

              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onSelectEnvelope(svc.slug)}
                  className={`group relative flex flex-col justify-between text-left w-full min-h-[345px] sm:min-h-[370px] rounded-[26px] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7c3aed] dark:focus:ring-[#9d7bff] ${
                    isHighlighted
                      ? 'bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white border border-white/15 shadow-[0_18px_45px_rgba(124,58,237,0.28)]'
                      : 'bg-white dark:bg-[#15151f] text-[#0d0d14] dark:text-[#f8fafc] border border-[#e4e0d8] dark:border-[#262636] shadow-sm hover:border-[#7c3aed]/50 dark:hover:border-[#9d7bff]/50 hover:shadow-[0_18px_40px_rgba(124,58,237,0.14)]'
                  }`}
                >
                  {/* Top Title & Subtle Divider */}
                  <div className="w-full">
                    <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-current/12">
                      <div className="min-w-0">
                        <h3
                          className={`font-display text-lg sm:text-xl font-bold leading-snug truncate ${
                            isHighlighted
                              ? 'text-white'
                              : 'text-[#0d0d14] dark:text-[#f8fafc] group-hover:text-[#7c3aed] dark:group-hover:text-[#9d7bff] transition-colors'
                          }`}
                        >
                          {svc.title}
                        </h3>
                      </div>
                      <span
                        className={`text-xs font-mono-nums font-semibold shrink-0 ${
                          isHighlighted
                            ? 'text-white/85'
                            : 'text-[#c8820a] dark:text-[#f5b042]'
                        }`}
                      >
                        {svcProjects.length}{' '}
                        {svcProjects.length > 1
                          ? t.envelopes.projectsWord
                          : t.envelopes.projectWord}
                      </span>
                    </div>
                  </div>

                  {/* Stepped Envelope Folder Silhouette + Project Previews Inside */}
                  <div className="relative mt-4 flex-1 flex flex-col justify-end w-full">
                    <div
                      aria-hidden="true"
                      className={`w-[72%] mx-auto h-3 rounded-t-xl transition-transform duration-300 group-hover:-translate-y-1 ${
                        isHighlighted
                          ? 'bg-white/25'
                          : 'bg-[#e2ddd3] dark:bg-[#232333]'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`w-[86%] mx-auto h-3.5 rounded-t-xl transition-transform duration-300 group-hover:-translate-y-0.5 ${
                        isHighlighted
                          ? 'bg-white/45'
                          : 'bg-[#ede9e0] dark:bg-[#2d2d40]'
                      }`}
                    />

                    {/* Main Envelope Pocket Container */}
                    <div
                      className={`relative w-full h-[225px] sm:h-[245px] rounded-[20px] overflow-hidden flex items-end justify-center pt-5 px-4 pb-4 transition-colors ${
                        isHighlighted
                          ? 'bg-[#f6f4ff] border border-white/40'
                          : 'bg-[#f5f3ee] dark:bg-[#0d0d14] border border-[#e4e0d8] dark:border-[#2a2a3c]'
                      }`}
                    >
                      <svg
                        viewBox="0 0 400 120"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 w-full h-20 pointer-events-none opacity-45 dark:opacity-35"
                      >
                        <polygon
                          points="0,0 400,0 200,92"
                          className={
                            isHighlighted
                              ? 'fill-[#ede9fe]'
                              : 'fill-[#e6e1d7] dark:fill-[#191926]'
                          }
                        />
                        <polyline
                          points="0,0 200,92 400,0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className={
                            isHighlighted
                              ? 'text-[#c4b5fd]'
                              : 'text-[#cfc9bc] dark:text-[#323248]'
                          }
                        />
                      </svg>

                      {previewItems.length > 0 ? (
                        <div className="relative z-10 w-full h-[175px] sm:h-[192px] flex items-end justify-center">
                          {previewItems.map((proj, pIdx) => {
                            const layoutClass =
                              previewItems.length === 1
                                ? 'w-[78%] h-[168px] sm:h-[184px] z-20 group-hover:-translate-y-2'
                                : previewItems.length === 2
                                ? pIdx === 0
                                  ? 'w-[54%] h-[156px] sm:h-[172px] -mr-6 z-10 -rotate-3 group-hover:-rotate-6 group-hover:-translate-x-2 group-hover:-translate-y-1.5'
                                  : 'w-[58%] h-[168px] sm:h-[184px] z-20 rotate-2 group-hover:rotate-4 group-hover:translate-x-2 group-hover:-translate-y-2.5'
                                : pIdx === 0
                                ? 'w-[42%] h-[142px] -mr-5 z-10 -rotate-6 group-hover:-rotate-10 group-hover:-translate-x-2'
                                : pIdx === 1
                                ? 'w-[50%] h-[168px] sm:h-[182px] z-20 -translate-y-2 group-hover:-translate-y-4'
                                : 'w-[42%] h-[142px] -ml-5 z-10 rotate-6 group-hover:rotate-10 group-hover:translate-x-2';

                            return (
                              <div
                                key={proj.id}
                                className={`rounded-xl overflow-hidden border border-black/10 dark:border-white/15 bg-white dark:bg-[#15151f] shadow-[0_10px_25px_rgba(0,0,0,0.16)] transition-transform duration-300 ${layoutClass}`}
                              >
                                <SmartImage
                                  src={proj.imageUrl}
                                  alt={`${proj.title} — ${proj.serviceLabel}`}
                                  fallbackTitle={proj.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center text-[#525866] dark:text-[#9ca3af] px-4">
                          <ServiceIcon name={svc.icon} className="w-7 h-7 mb-2 opacity-75" />
                          <p className="text-xs font-medium">{t.envelopes.emptyFolder}</p>
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 bottom-0 h-8 z-20 ${
                          isHighlighted
                            ? 'bg-gradient-to-t from-[#ede9fe]/95 to-transparent'
                            : 'bg-gradient-to-t from-[#eae5dc]/95 dark:from-[#15151f]/95 to-transparent'
                        }`}
                      />
                    </div>

                    {/* Bottom-Right Circular Action Button */}
                    <div
                      aria-hidden="true"
                      className={`absolute -bottom-2 -right-2 z-30 w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                        isHighlighted
                          ? 'bg-[#9d7bff] text-white ring-[6px] ring-[#5b21b6] shadow-lg'
                          : 'bg-[#0d0d14] dark:bg-[#262636] text-white group-hover:bg-[#7c3aed] dark:group-hover:bg-[#9d7bff] dark:group-hover:text-[#09090d] ring-[6px] ring-white dark:ring-[#15151f] shadow-md'
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key={`opened-${activeService.slug}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] p-5 sm:p-8 shadow-sm"
          >
            {/* Opened Envelope Header + Switcher */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#e4e0d8] dark:border-[#262636]">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <button
                    type="button"
                    onClick={() => onSelectEnvelope(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525866] dark:text-[#9ca3af] hover:text-[#7c3aed] dark:hover:text-[#9d7bff] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {t.envelopes.allEnvelopes}
                  </button>
                  {compactHeader && onOpenFullRealisations && (
                    <>
                      <span className="text-[#525866] dark:text-[#9ca3af] text-xs">·</span>
                      <button
                        type="button"
                        onClick={() => onOpenFullRealisations(activeService.slug)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#7c3aed] dark:text-[#9d7bff] hover:underline cursor-pointer"
                      >
                        {t.envelopes.dedicatedPage}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#7c3aed]/10 dark:bg-[#9d7bff]/15 text-[#7c3aed] dark:text-[#9d7bff] flex items-center justify-center shrink-0">
                    <ServiceIcon name={activeService.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0d0d14] dark:text-[#f8fafc]">
                      {activeService.title}
                    </h3>
                    <p className="text-sm text-[#525866] dark:text-[#9ca3af]">
                      {activeService.shortDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Envelope Tabs */}
              <div className="flex flex-wrap gap-2">
                {services.map((svc) => {
                  const selected = svc.slug === activeService.slug;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => onSelectEnvelope(svc.slug)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? 'btn-brand-gradient shadow-sm'
                          : 'bg-[#f1efe9] dark:bg-[#0d0d14] text-[#525866] dark:text-[#9ca3af] hover:text-[#0d0d14] dark:hover:text-[#f8fafc]'
                      }`}
                    >
                      {svc.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sub-categories filter bar (e.g. Design : Affiches, Social Media, Shooting IA, UI/UX) */}
            {subCategories.length > 0 && (
              <div className="pt-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525866] dark:text-[#9ca3af] mr-1">
                  <Layers className="w-3.5 h-3.5 text-[#7c3aed] dark:text-[#9d7bff]" />
                  {lang === 'en' ? 'Sub-categories:' : 'Catégories :'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveSubCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeSubCategory === 'all'
                      ? 'bg-[#0d0d14] dark:bg-white text-white dark:text-[#0d0d14]'
                      : 'bg-[#f1efe9] dark:bg-[#0d0d14] text-[#525866] dark:text-[#9ca3af] hover:text-[#0d0d14] dark:hover:text-[#f8fafc]'
                  }`}
                >
                  {lang === 'en' ? 'All' : 'Tous'} ({activeProjects.length})
                </button>
                {subCategories.map((sub) => {
                  const subCount = activeProjects.filter((p) => p.subCategory === sub).length;
                  const active = activeSubCategory === sub;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setActiveSubCategory(sub)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#7c3aed] dark:bg-[#9d7bff] text-white dark:text-[#09090d]'
                          : 'bg-[#f1efe9] dark:bg-[#0d0d14] text-[#525866] dark:text-[#9ca3af] hover:text-[#0d0d14] dark:hover:text-[#f8fafc]'
                      }`}
                    >
                      {sub} ({subCount})
                    </button>
                  );
                })}
              </div>
            )}

            {/* Projects inside Opened Envelope */}
            {displayedProjects.length === 0 ? (
              <div className="py-14 text-center">
                <p className="text-sm text-[#566070] dark:text-[#9aa7bd]">
                  {t.envelopes.noPublished}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
                {displayedProjects.map((proj) => (
                  <article
                    key={proj.id}
                    className="group rounded-xl border border-[#e4e0d8] dark:border-[#262636] bg-[#f9f8f6] dark:bg-[#0d0d14] overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProject(proj.id)}
                      className="block w-full aspect-[4/3] overflow-hidden cursor-pointer focus:outline-none"
                    >
                      <SmartImage
                        src={proj.imageUrl}
                        alt={`${proj.title} — ${proj.serviceLabel}`}
                        fallbackTitle={proj.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <p className="text-xs font-mono-nums text-[#525866] dark:text-[#9ca3af]">
                            {proj.client} · {proj.date}
                          </p>
                          {proj.subCategory && (
                            <span className="text-[11px] font-semibold text-[#7c3aed] dark:text-[#9d7bff]">
                              {proj.subCategory}
                            </span>
                          )}
                        </div>
                        <h4 className="font-display text-lg font-bold text-[#0d0d14] dark:text-[#f8fafc] mb-2">
                          {proj.title}
                        </h4>
                        <p className="text-sm text-[#525866] dark:text-[#9ca3af] line-clamp-3 leading-relaxed">
                          {proj.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#e4e0d8] dark:border-[#262636] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenProject(proj.id)}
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
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#525866] dark:text-[#9ca3af] hover:text-[#0d0d14] dark:hover:text-[#f8fafc]"
                          >
                            {t.envelopes.visitLive}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
