import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  RotateCcw,
  User,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { SmartImage } from '../components/SmartImage';

interface ProjetPageProps {
  projectId: string;
  projects: ProjectItem[];
  onNavigate: (path: string) => void;
}

export function ProjetPage({ projectId, projects, onNavigate }: ProjetPageProps) {
  const index = projects.findIndex((p) => p.id === projectId);
  const project = index >= 0 ? projects[index] : projects[0];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState<number>(1);

  const photos = useMemo(() => {
    if (!project) return [];
    return Array.from(
      new Set([project.imageUrl, ...(project.gallery || [])].map((u) => u.trim()).filter(Boolean)),
    );
  }, [project]);

  useEffect(() => {
    setActivePhotoIndex(0);
    setZoomOpen(false);
    setZoomScale(1);
  }, [project?.id]);

  useEffect(() => {
    setZoomScale(1);
  }, [activePhotoIndex, zoomOpen]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomOpen(false);
        return;
      }
      if (photos.length <= 1) return;
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((i) => (i + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((i) => (i - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen, photos.length]);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-28 pb-20 text-center">
        <h1 className="font-display text-2xl font-bold mb-4">Projet introuvable</h1>
        <button
          type="button"
          onClick={() => onNavigate('/realisations')}
          className="px-5 py-2.5 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-sm font-semibold cursor-pointer"
        >
          Retour aux réalisations
        </button>
      </div>
    );
  }

  const prevProj = index > 0 ? projects[index - 1] : null;
  const nextProj = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null;
  const currentPhoto = photos[activePhotoIndex] || project.imageUrl;

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={() => onNavigate(`/realisations?service=${project.serviceSlug}`)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#566070] dark:text-[#9aa7bd] hover:text-[#6d4aff] dark:hover:text-[#a07cff] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l’enveloppe {project.serviceLabel}
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6d4aff] hover:bg-[#5b38f0] dark:bg-[#a07cff] dark:hover:bg-[#b294ff] text-white dark:text-[#0a0a14] text-xs font-semibold transition-colors"
            >
              Visiter le projet en ligne
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Title & Summary */}
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6d4aff] dark:text-[#a07cff] mb-2">
          {project.subCategory
            ? `${project.serviceLabel} · ${project.subCategory}`
            : project.serviceLabel}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#141a26] dark:text-[#f1f5f9] max-w-4xl mb-4">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-[#566070] dark:text-[#9aa7bd] max-w-3xl mb-8">
          {project.summary}
        </p>

        {/* Hero Visual + Click-to-Zoom Interactive Gallery */}
        <div className="mb-12 space-y-4">
          <div className="relative group aspect-[16/9] max-h-[540px] w-full rounded-2xl overflow-hidden border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#eeebe3] dark:bg-[#13131f]">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Agrandir et zoomer sur le visuel"
              className="block w-full h-full cursor-zoom-in focus:outline-none"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhoto}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <SmartImage
                    src={currentPhoto}
                    alt={`${project.title} — ${project.serviceLabel} par Carlos Kouye`}
                    fallbackTitle={project.title}
                    priority
                    className="w-full h-full object-contain bg-[#0d0d14]/5 dark:bg-[#09090d] transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </motion.div>
              </AnimatePresence>
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhotoIndex((i) => (i - 1 + photos.length) % photos.length);
                  }}
                  aria-label="Visuel précédent"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-[#7c3aed] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhotoIndex((i) => (i + 1) % photos.length);
                  }}
                  aria-label="Visuel suivant"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-[#7c3aed] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/70 text-white text-xs font-mono-nums">
                  {activePhotoIndex + 1} / {photos.length}
                </span>
              </>
            )}
          </div>

          {photos.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {photos.map((url, idx) => (
                <button
                  key={`${url}-${idx}`}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  onDoubleClick={() => {
                    setActivePhotoIndex(idx);
                    setZoomOpen(true);
                  }}
                  className={`w-24 sm:w-28 aspect-[4/3] shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === activePhotoIndex
                      ? 'border-[#6d4aff] dark:border-[#a07cff] shadow-md opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={url}
                    alt={`${project.title} — visuel ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <section>
              <h2 className="font-display text-2xl font-bold text-[#141a26] dark:text-[#f1f5f9] mb-4">
                Contexte & présentation du projet
              </h2>
              <p className="text-base text-[#566070] dark:text-[#9aa7bd] leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </section>

            {project.challenges.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-bold text-[#141a26] dark:text-[#f1f5f9] mb-5">
                  Défis rencontrés & solutions apportées
                </h2>
                <div className="space-y-4">
                  {project.challenges.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-5 sm:p-6 space-y-3"
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#b5780c] dark:text-[#f5b042] mb-1">
                          Défi 0{idx + 1}
                        </p>
                        <p className="text-sm font-medium text-[#141a26] dark:text-[#f1f5f9]">
                          {c.challenge}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#e0dbcf] dark:border-[#2a2a4a]">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#6d4aff] dark:text-[#a07cff] mb-1">
                          Solution mise en place
                        </p>
                        <p className="text-sm text-[#566070] dark:text-[#9aa7bd]">{c.solution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-6 space-y-4">
              <h3 className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9] pb-3 border-b border-[#e0dbcf] dark:border-[#2a2a4a]">
                Fiche technique
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[#566070] dark:text-[#9aa7bd]">
                    <User className="w-4 h-4" />
                    Client
                  </span>
                  <span className="font-medium text-[#141a26] dark:text-[#f1f5f9] text-right">
                    {project.client}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[#566070] dark:text-[#9aa7bd]">
                    <Calendar className="w-4 h-4" />
                    Date
                  </span>
                  <span className="font-mono-nums font-medium text-[#141a26] dark:text-[#f1f5f9]">
                    {project.date}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[#566070] dark:text-[#9aa7bd]">
                    <Clock className="w-4 h-4" />
                    Durée
                  </span>
                  <span className="font-mono-nums font-medium text-[#141a26] dark:text-[#f1f5f9]">
                    {project.duration}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#e0dbcf] dark:border-[#2a2a4a]">
                <p className="text-xs text-[#566070] dark:text-[#9aa7bd] mb-1.5">
                  Technologies utilisées
                </p>
                <p className="text-sm font-medium text-[#141a26] dark:text-[#f1f5f9]">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            {project.results.length > 0 && (
              <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-6">
                <h3 className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9] mb-4">
                  Résultats obtenus
                </h3>
                <div className="space-y-4">
                  {project.results.map((res) => (
                    <div key={res.label}>
                      <p className="font-display text-2xl font-extrabold font-mono-nums text-[#6d4aff] dark:text-[#a07cff]">
                        {res.value}
                      </p>
                      <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">{res.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                onNavigate(`/contact?service=${encodeURIComponent(project.serviceLabel)}`)
              }
              className="w-full py-3.5 px-5 rounded-xl bg-[#6d4aff] hover:bg-[#5b38f0] dark:bg-[#a07cff] dark:hover:bg-[#b294ff] text-white dark:text-[#0a0a14] font-semibold text-sm transition-colors cursor-pointer"
            >
              Commander un projet similaire
            </button>
          </aside>
        </div>

        {/* Prev / Next Navigation */}
        {(prevProj || nextProj) && (
          <div className="mt-14 pt-8 border-t border-[#e0dbcf] dark:border-[#2a2a4a] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {prevProj ? (
              <button
                type="button"
                onClick={() => onNavigate(`/realisations/${prevProj.id}`)}
                className="flex items-center gap-3 text-left p-4 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] hover:border-[#6d4aff] dark:hover:border-[#a07cff] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#6d4aff] dark:text-[#a07cff]" />
                <div>
                  <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">Projet précédent</p>
                  <p className="text-sm font-semibold text-[#141a26] dark:text-[#f1f5f9]">
                    {prevProj.title}
                  </p>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextProj && (
              <button
                type="button"
                onClick={() => onNavigate(`/realisations/${nextProj.id}`)}
                className="flex items-center justify-end gap-3 text-right p-4 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] hover:border-[#6d4aff] dark:hover:border-[#a07cff] transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">Projet suivant</p>
                  <p className="text-sm font-semibold text-[#141a26] dark:text-[#f1f5f9]">
                    {nextProj.title}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6d4aff] dark:text-[#a07cff]" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Interactive Zoom Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — Vue zoomée`}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-[#09090d]/92 backdrop-blur-sm flex flex-col justify-between p-3 sm:p-5"
        >
          {/* Top Zoom Controls Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10"
          >
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#a07cff] truncate">
                {project.subCategory || project.serviceLabel}
              </p>
              <h2 className="font-display text-sm sm:text-base font-bold text-white truncate">
                {project.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {photos.length > 1 && (
                <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-xs font-mono-nums">
                  {activePhotoIndex + 1} / {photos.length}
                </span>
              )}
              <button
                type="button"
                onClick={() => setZoomScale((s) => Math.max(1, Number((s - 0.5).toFixed(2))))}
                disabled={zoomScale <= 1}
                aria-label="Dézoomer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white flex items-center justify-center cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="min-w-[48px] text-center text-xs font-mono-nums font-semibold text-white">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomScale((s) => Math.min(2.5, Number((s + 0.5).toFixed(2))))}
                disabled={zoomScale >= 2.5}
                aria-label="Zoomer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white flex items-center justify-center cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {zoomScale > 1 && (
                <button
                  type="button"
                  onClick={() => setZoomScale(1)}
                  aria-label="Réinitialiser le zoom"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Fermer le zoom"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer ml-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Zoomable Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 max-w-7xl w-full mx-auto my-3 overflow-auto flex items-center justify-center rounded-xl bg-[#0d0d14]"
          >
            <button
              type="button"
              onClick={() =>
                setZoomScale((s) => (s < 1.4 ? 1.5 : s < 1.9 ? 2 : s < 2.4 ? 2.5 : 1))
              }
              aria-label={zoomScale > 1 ? 'Changer ou réinitialiser le zoom' : 'Zoomer sur le visuel'}
              className={`relative max-w-full max-h-full flex items-center justify-center p-2 transition-transform duration-200 origin-center ${
                zoomScale >= 2.4
                  ? 'scale-[2.5] cursor-zoom-out'
                  : zoomScale >= 1.9
                    ? 'scale-[2] cursor-zoom-out'
                    : zoomScale >= 1.4
                      ? 'scale-150 cursor-zoom-in'
                      : 'scale-100 cursor-zoom-in'
              }`}
            >
              <SmartImage
                src={currentPhoto}
                alt={`${project.title} — vue agrandie ${activePhotoIndex + 1}`}
                fallbackTitle={project.title}
                className="max-h-[72vh] w-auto object-contain rounded-lg shadow-2xl"
              />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex((i) => (i - 1 + photos.length) % photos.length)}
                  aria-label="Visuel précédent"
                  className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#7c3aed] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex((i) => (i + 1) % photos.length)}
                  aria-label="Visuel suivant"
                  className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#7c3aed] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          {photos.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full mx-auto flex items-center justify-center gap-2 overflow-x-auto pt-2"
            >
              {photos.map((url, idx) => (
                <button
                  key={`zoom-thumb-${url}-${idx}`}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    idx === activePhotoIndex
                      ? 'border-[#a07cff] opacity-100 scale-105'
                      : 'border-white/20 opacity-55 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={url}
                    alt={`Miniature ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
