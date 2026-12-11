import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Share2 } from 'lucide-react';
import { HERO_PORTRAIT_IMG, OWNER_PROFILE } from '../data/defaultData';
import type { ArticleItem } from '../types/portfolio';
import { SmartImage } from '../components/SmartImage';

interface ArticlePageProps {
  articleId: string;
  articles: ArticleItem[];
  onNavigate: (path: string) => void;
}

function renderFormattedInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#141a26] dark:text-[#f1f5f9]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function ArticlePage({ articleId, articles, onNavigate }: ArticlePageProps) {
  const [copied, setCopied] = useState(false);
  const article = articles.find((a) => a.id === articleId) || articles[0];

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-28 pb-20 text-center">
        <h1 className="font-display text-2xl font-bold mb-4">Article introuvable</h1>
        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className="px-5 py-2.5 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-sm font-semibold cursor-pointer"
        >
          Retour au blog
        </button>
      </div>
    );
  }

  const otherArticles = articles.filter((a) => a.id !== article.id).slice(0, 3);
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const blocks = article.content.split(/\n\n+/);

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#566070] dark:text-[#9aa7bd] hover:text-[#6d4aff] dark:hover:text-[#a07cff] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour au blog
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Article body */}
          <article className="lg:col-span-8">
            <p className="text-xs font-mono-nums text-[#566070] dark:text-[#9aa7bd] mb-3">
              <span className="text-[#6d4aff] dark:text-[#a07cff] font-semibold">
                {article.category}
              </span>{' '}
              · {article.date} · {article.readTime} de lecture
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#141a26] dark:text-[#f1f5f9] leading-tight mb-6">
              {article.title}
            </h1>

            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#eeebe3] dark:bg-[#13131f] mb-8">
              <SmartImage
                src={article.imageUrl}
                alt={`${article.title} — ${article.category}`}
                fallbackTitle={article.title}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-5 text-base text-[#566070] dark:text-[#9aa7bd] leading-relaxed">
              {blocks.map((block, idx) => {
                const trimmed = block.trim();
                if (trimmed.startsWith('## ')) {
                  return (
                    <h2
                      key={idx}
                      className="font-display text-2xl font-bold text-[#141a26] dark:text-[#f1f5f9] pt-4"
                    >
                      {trimmed.slice(3)}
                    </h2>
                  );
                }
                if (trimmed.startsWith('- ')) {
                  const lines = trimmed.split('\n').map((l) => l.replace(/^- /, ''));
                  return (
                    <ul key={idx} className="list-disc pl-6 space-y-2">
                      {lines.map((line, li) => (
                        <li key={li}>{renderFormattedInline(line)}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={idx}>{renderFormattedInline(trimmed)}</p>;
              })}
            </div>

            {/* Share bar */}
            <div className="mt-10 pt-6 border-t border-[#e0dbcf] dark:border-[#2a2a4a] flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#566070] dark:text-[#9aa7bd]">
                <Share2 className="w-4 h-4 text-[#6d4aff] dark:text-[#a07cff]" />
                Partager cet article
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${shareUrl}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] text-xs font-semibold hover:border-[#6d4aff] dark:hover:border-[#a07cff]"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    shareUrl,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] text-xs font-semibold hover:border-[#6d4aff] dark:hover:border-[#a07cff]"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] text-xs font-semibold hover:border-[#6d4aff] dark:hover:border-[#a07cff] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Lien copié' : 'Copier le lien'}
                </button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-6">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#e0dbcf] dark:border-[#2a2a4a] shrink-0">
                  <SmartImage
                    src={HERO_PORTRAIT_IMG}
                    alt={OWNER_PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9]">
                    {OWNER_PROFILE.name}
                  </p>
                  <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">
                    Développeur Web & Funnel Builder
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#566070] dark:text-[#9aa7bd] mb-4">
                Besoin d’appliquer ces stratégies à votre projet ? Échangeons directement.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#6d4aff] hover:bg-[#5b38f0] dark:bg-[#a07cff] dark:hover:bg-[#b294ff] text-white dark:text-[#0a0a14] text-xs font-semibold cursor-pointer"
              >
                Discuter avec moi
              </button>
            </div>

            <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-6">
              <h3 className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9] mb-4">
                Articles récents
              </h3>
              <div className="space-y-4">
                {otherArticles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => onNavigate(`/blog/${art.id}`)}
                    className="w-full text-left group flex items-start justify-between gap-3 pb-3 border-b last:border-b-0 last:pb-0 border-[#e0dbcf] dark:border-[#2a2a4a] cursor-pointer"
                  >
                    <div>
                      <p className="text-xs text-[#6d4aff] dark:text-[#a07cff] font-medium">
                        {art.category} · {art.readTime}
                      </p>
                      <p className="text-sm font-semibold text-[#141a26] dark:text-[#f1f5f9] group-hover:text-[#6d4aff] dark:group-hover:text-[#a07cff] mt-0.5">
                        {art.title}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 text-[#566070] dark:text-[#9aa7bd] mt-1" />
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
