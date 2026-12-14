import { useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiCopy } from '../data/translations';
import { subscribeNewsletter } from '../lib/portfolioApi';
import type { ArticleItem } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { ProjectCtaBanner } from '../components/ProjectCtaBanner';
import { SmartImage } from '../components/SmartImage';

interface BlogPageProps {
  articles: ArticleItem[];
  onNavigate: (path: string) => void;
}

export function BlogPage({ articles, onNavigate }: BlogPageProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle',
  );
  const [newsletterMsg, setNewsletterMsg] = useState('');
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleFilterClick = (cat: string) => {
    setSelectedCategory(cat);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const categories = useMemo(() => {
    const set = new Set<string>(['ALL']);
    articles.forEach((a) => {
      if (a.category) set.add(a.category);
    });
    return Array.from(set);
  }, [articles]);

  const featuredArticle = useMemo(
    () => articles.find((a) => a.featured) || articles[0] || null,
    [articles],
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'ALL') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterState('error');
      setNewsletterMsg(
        lang === 'en'
          ? 'Please enter a valid email address.'
          : 'Veuillez saisir une adresse e-mail valide.',
      );
      return;
    }

    setNewsletterState('loading');
    setNewsletterMsg('');
    try {
      await subscribeNewsletter(email);
      setNewsletterState('success');
      setNewsletterEmail('');
      setNewsletterMsg(
        lang === 'en'
          ? 'Thank you! Your newsletter subscription is saved.'
          : 'Merci ! Votre inscription à la newsletter est enregistrée.',
      );
    } catch {
      setNewsletterState('error');
      setNewsletterMsg(
        lang === 'en'
          ? 'Could not save your subscription right now.'
          : 'Impossible d’enregistrer votre inscription pour le moment.',
      );
    }
  };

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={t.pages.blog.eyebrow}
        titlePrefix={t.pages.blog.titleStart}
        titleAccent={t.pages.blog.titleAccent}
        subtitle={t.pages.blog.subtitle}
        breadcrumbLabel={t.pages.blog.breadcrumb}
        onNavigate={onNavigate}
        withFilters
      >
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === 'ALL' ? t.pages.blog.allCategory : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleFilterClick(cat)}
                  title={label}
                  className={`px-2 sm:px-4 py-2.5 rounded-xl text-[10.5px] min-[390px]:text-[11px] sm:text-sm font-semibold truncate sm:whitespace-nowrap sm:shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'btn-brand-gradient shadow-md'
                      : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </PageHeader>

      <div ref={resultsRef} className="scroll-mt-20">
      {/* Featured Article (shown in ALL view) */}
      {selectedCategory === 'ALL' && featuredArticle && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
          <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            <button
              type="button"
              onClick={() => onNavigate(`/blog/${featuredArticle.id}`)}
              className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden cursor-pointer"
            >
              <SmartImage
                src={featuredArticle.imageUrl}
                alt={`${featuredArticle.title} — ${featuredArticle.category}`}
                fallbackTitle={featuredArticle.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </button>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-mono-nums text-[#566070] dark:text-[#9aa7bd] mb-3">
                <span className="text-[#b5780c] dark:text-[#f5b042] font-semibold">
                  {t.pages.blog.featured}
                </span>{' '}
                · {featuredArticle.category} · {featuredArticle.date} · {featuredArticle.readTime}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141a26] dark:text-[#f1f5f9] mb-4">
                {featuredArticle.title}
              </h2>
              <p className="text-sm sm:text-base text-[#566070] dark:text-[#9aa7bd] leading-relaxed mb-6">
                {featuredArticle.excerpt}
              </p>
              <button
                type="button"
                onClick={() => onNavigate(`/blog/${featuredArticle.id}`)}
                className="btn-brand-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold self-start transition-all cursor-pointer"
              >
                {t.pages.blog.readFull}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art) => (
            <article
              key={art.id}
              className="group rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] overflow-hidden flex flex-col shadow-sm hover:-translate-y-1 transition-all"
            >
              <button
                type="button"
                onClick={() => onNavigate(`/blog/${art.id}`)}
                className="block aspect-[16/10] w-full overflow-hidden cursor-pointer"
              >
                <SmartImage
                  src={art.imageUrl}
                  alt={`${art.title} — ${art.category}`}
                  fallbackTitle={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-mono-nums text-[#566070] dark:text-[#9aa7bd] mb-2">
                    <span className="text-[#6d4aff] dark:text-[#a07cff] font-semibold">
                      {art.category}
                    </span>{' '}
                    · {art.date} · {art.readTime}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#141a26] dark:text-[#f1f5f9] mb-2">
                    {art.title}
                  </h3>
                  <p className="text-sm text-[#566070] dark:text-[#9aa7bd] line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/blog/${art.id}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6d4aff] dark:text-[#a07cff] hover:underline self-start cursor-pointer"
                >
                  {t.blog.readMore}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#eeebe3] dark:bg-[#0e0e1d] border-t border-[#e0dbcf] dark:border-[#2a2a4a] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-11 h-11 rounded-xl bg-[#6d4aff]/10 dark:bg-[#a07cff]/15 text-[#6d4aff] dark:text-[#a07cff] flex items-center justify-center mx-auto mb-4">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141a26] dark:text-[#f1f5f9] mb-3">
            {t.pages.blog.newsletterTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#566070] dark:text-[#9aa7bd] mb-6">
            {t.pages.blog.newsletterDesc}
          </p>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="votre@email.com"
              aria-label="Adresse e-mail pour la newsletter"
              className="flex-1 px-4 py-3 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
            />
            <button
              type="submit"
              disabled={newsletterState === 'loading'}
              className="btn-brand-gradient px-6 py-3 rounded-xl font-semibold text-sm disabled:opacity-60 cursor-pointer"
            >
              {newsletterState === 'loading' ? '...' : t.pages.blog.subscribe}
            </button>
          </form>

          {newsletterMsg && (
            <p
              className={`mt-3 text-xs font-medium inline-flex items-center gap-1.5 ${
                newsletterState === 'success'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {newsletterState === 'success' && <CheckCircle2 className="w-4 h-4" />}
              {newsletterMsg}
            </p>
          )}
        </div>
      </section>

      </div>

      <ProjectCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
