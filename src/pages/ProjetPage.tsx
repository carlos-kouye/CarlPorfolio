import { ArrowLeft, ArrowRight, Calendar, Clock, ExternalLink, User } from 'lucide-react';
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
          {project.serviceLabel}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#141a26] dark:text-[#f1f5f9] max-w-4xl mb-4">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-[#566070] dark:text-[#9aa7bd] max-w-3xl mb-8">
          {project.summary}
        </p>

        {/* Hero Visual */}
        <div className="aspect-[16/9] max-h-[520px] w-full rounded-2xl overflow-hidden border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#eeebe3] dark:bg-[#13131f] mb-12">
          <SmartImage
            src={project.imageUrl}
            alt={`${project.title} — ${project.serviceLabel} par Carlos Kouye`}
            fallbackTitle={project.title}
            priority
            className="w-full h-full object-cover"
          />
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
    </div>
  );
}
