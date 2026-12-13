import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectItem } from '../types/portfolio';
import { SmartImage } from './SmartImage';

interface ProjectSpotlightDeckProps {
  projects: ProjectItem[];
  onOpenProject: (projectId: string) => void;
}

export function ProjectSpotlightDeck({ projects, onOpenProject }: ProjectSpotlightDeckProps) {
  const { lang } = useLanguage();

  // Select up to 5 eye-catching projects, favoring featured items with distinct visuals
  const spotlightProjects = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    const others = projects.filter((p) => !p.featured);
    const pool = [...featured, ...others];

    const picked: ProjectItem[] = [];
    const usedImages = new Set<string>();

    for (const proj of pool) {
      if (picked.length >= 5) break;
      const imgKey = proj.imageUrl.trim();
      if (!usedImages.has(imgKey)) {
        picked.push(proj);
        usedImages.add(imgKey);
      }
    }

    if (picked.length < 5) {
      const pickedIds = new Set(picked.map((p) => p.id));
      for (const proj of pool) {
        if (picked.length >= 5) break;
        if (!pickedIds.has(proj.id)) {
          picked.push(proj);
          pickedIds.add(proj.id);
        }
      }
    }

    return picked;
  }, [projects]);

  const [activeIndex, setActiveIndex] = useState(0);

  if (spotlightProjects.length === 0) return null;

  const safeIndex = activeIndex < spotlightProjects.length ? activeIndex : 0;
  const padNum = (n: number) => String(n + 1).padStart(2, '0');
  const totalPad = padNum(spotlightProjects.length - 1);

  return (
    <div className="w-full max-w-6xl mx-auto mb-10">
      {/* Desktop: Horizontal Expanding Accordion (bright unobstructed visuals + left readability gradient) */}
      <div className="hidden lg:flex items-stretch gap-2.5 h-[360px]">
        {spotlightProjects.map((proj, idx) => {
          const isActive = idx === safeIndex;

          return (
            <div
              key={proj.id}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              aria-label={proj.title}
              onClick={() => {
                if (!isActive) setActiveIndex(idx);
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !isActive) {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              className={`group relative rounded-2xl overflow-hidden border transition-[flex] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive
                  ? 'flex-[5.8] border-[#262636] dark:border-[#34344c] shadow-[0_18px_45px_rgba(9,9,13,0.2)] cursor-default'
                  : 'flex-[0.6] min-w-[62px] border-[#e4e0d8] dark:border-[#262636] hover:border-[#7c3aed]/70 dark:hover:border-[#9d7bff]/70 cursor-pointer'
              } bg-[#09090d]`}
            >
              {/* Full-clarity Background Image */}
              <SmartImage
                src={proj.imageUrl}
                alt={`${proj.title} — ${proj.serviceLabel}`}
                fallbackTitle={proj.title}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                  isActive
                    ? 'scale-100 opacity-100'
                    : 'scale-105 opacity-80 group-hover:scale-110 group-hover:opacity-95'
                }`}
              />

              {/* Subtle Directional Scrim (keeps right/center artwork bright while text stays crisp) */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#09090d]/85 via-[#09090d]/42 via-50% to-transparent'
                    : 'bg-gradient-to-b from-[#09090d]/60 via-[#09090d]/35 to-[#09090d]/70'
                }`}
              />

              {isActive ? (
                <div className="relative z-10 h-full p-7 flex flex-col justify-between">
                  {/* Top metadata row */}
                  <div className="flex items-center justify-between gap-4 text-xs text-white">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#09090d]/60 backdrop-blur-xs font-mono-nums truncate max-w-[75%]">
                      <span>{proj.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{proj.client}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#09090d]/65 backdrop-blur-xs font-mono-nums text-[11px] font-semibold text-white shrink-0">
                      {padNum(idx)} / {totalPad}
                    </span>
                  </div>

                  {/* Editorial Overlay Content anchored bottom-left */}
                  <div className="max-w-md space-y-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#f5b042] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                      {proj.subCategory || proj.serviceLabel}
                    </p>

                    <h3 className="font-display text-2xl xl:text-[27px] font-bold text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                      {proj.title}
                    </h3>

                    <p className="text-sm text-white/90 line-clamp-2 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                      {proj.summary}
                    </p>

                    <p className="text-xs font-mono-nums text-white/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                      {proj.technologies.slice(0, 4).join(' · ')}
                    </p>

                    <div className="pt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProject(proj.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#09090d] hover:bg-[#c4b5fd] text-xs font-bold shadow-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {lang === 'en' ? 'Case study' : 'Étude de cas'}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/35 bg-[#09090d]/55 hover:bg-[#09090d]/80 text-white text-xs font-semibold backdrop-blur-xs transition-colors whitespace-nowrap"
                        >
                          {lang === 'en' ? 'Visit site' : 'Voir le site'}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 h-full py-5 px-2 flex flex-col items-center justify-between text-white">
                  <span className="font-mono-nums text-xs font-bold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                    {padNum(idx)}
                  </span>

                  <span className="[writing-mode:vertical-rl] rotate-180 font-display text-xs font-bold tracking-wide text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] line-clamp-1 max-h-[215px] overflow-hidden text-ellipsis whitespace-nowrap">
                    {proj.title}
                  </span>

                  <span className="w-6 h-6 rounded-full bg-[#09090d]/45 flex items-center justify-center text-white group-hover:bg-[#7c3aed] transition-colors">
                    <Plus className="w-4 h-4" />
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet: Clean Vertical Accordion Column (all 5 projects visible, zero horizontal scroll) */}
      <div className="lg:hidden flex flex-col gap-2.5">
        {spotlightProjects.map((proj, idx) => {
          const isActive = idx === safeIndex;

          if (isActive) {
            return (
              <div
                key={`col-${proj.id}`}
                className="rounded-2xl overflow-hidden border border-[#e4e0d8] dark:border-[#262636] bg-white dark:bg-[#15151f] shadow-md"
              >
                {/* Unobscured crisp project visual on top */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#eeebe3] dark:bg-[#0d0d14]">
                  <SmartImage
                    src={proj.imageUrl}
                    alt={`${proj.title} — ${proj.serviceLabel}`}
                    fallbackTitle={proj.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#09090d]/70 backdrop-blur-xs font-mono-nums text-[11px] font-semibold text-white">
                    {padNum(idx)} / {totalPad}
                  </span>
                </div>

                {/* Crisp readable info below image */}
                <div className="p-4 sm:p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-nums text-[#525866] dark:text-[#9ca3af]">
                    <span className="font-semibold text-[#7c3aed] dark:text-[#9d7bff]">
                      {proj.subCategory || proj.serviceLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{proj.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{proj.client}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0d0d14] dark:text-[#f8fafc] leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#525866] dark:text-[#9ca3af] line-clamp-2 leading-relaxed">
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenProject(proj.id)}
                      className="btn-brand-gradient inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      {lang === 'en' ? 'Case study' : 'Étude de cas'}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#e4e0d8] dark:border-[#262636] text-xs font-semibold text-[#0d0d14] dark:text-[#f8fafc] hover:border-[#7c3aed] transition-colors"
                      >
                        {lang === 'en' ? 'Visit site' : 'Voir le site'}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          }

          return (
            <button
              key={`col-${proj.id}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative w-full h-14 sm:h-16 rounded-xl overflow-hidden border border-[#e4e0d8] dark:border-[#262636] bg-[#09090d] flex items-center justify-between gap-3 px-4 text-left hover:border-[#7c3aed]/70 dark:hover:border-[#9d7bff]/70 transition-colors cursor-pointer"
            >
              <SmartImage
                src={proj.imageUrl}
                alt={proj.title}
                fallbackTitle={proj.title}
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-75 transition-opacity"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#09090d]/85 via-[#09090d]/55 to-[#09090d]/70"
              />

              <div className="relative z-10 flex items-center gap-3 min-w-0">
                <span className="font-mono-nums text-xs font-bold text-[#f5b042] shrink-0">
                  {padNum(idx)}
                </span>
                <span className="font-display text-sm font-bold text-white truncate">
                  {proj.title}
                </span>
              </div>

              <span className="relative z-10 w-7 h-7 rounded-full bg-white/15 group-hover:bg-[#7c3aed] text-white flex items-center justify-center shrink-0 transition-colors">
                <Plus className="w-4 h-4" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
