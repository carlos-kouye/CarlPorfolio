import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiCopy } from '../data/translations';
import { PageHeader } from '../components/PageHeader';
import { ProjectCtaBanner } from '../components/ProjectCtaBanner';
import { ScrollReveal } from '../components/ScrollReveal';
import type { OfferItem } from '../types/portfolio';

interface OffresPageProps {
  offers: OfferItem[];
  onNavigate: (path: string) => void;
}

export function OffresPage({ offers, onNavigate }: OffresPageProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);
  const [selectedCategory, setSelectedCategory] = useState<OfferItem['category']>('web');
  const resultsRef = useRef<HTMLElement>(null);

  const categories: { id: OfferItem['category']; label: string }[] = [
    { id: 'web', label: lang === 'en' ? 'Web Development' : 'Développement web' },
    { id: 'tunnel', label: lang === 'en' ? 'Sales Funnels' : 'Tunnels de vente' },
    { id: 'design', label: lang === 'en' ? 'Design + AI Shooting' : 'Design + IA & Shooting' },
    { id: 'formations', label: lang === 'en' ? 'Courses & Products' : 'Formations & Produits' },
  ];

  const filteredOffers = useMemo(
    () =>
      offers
        .filter((o) => o.category === selectedCategory)
        .sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
    [offers, selectedCategory],
  );

  const handleCategoryClick = (catId: OfferItem['category']) => {
    setSelectedCategory(catId);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={t.pages.offers.eyebrow}
        titlePrefix={t.pages.offers.titleStart}
        titleAccent={t.pages.offers.titleAccent}
        subtitle={t.pages.offers.subtitle}
        breadcrumbLabel={t.pages.offers.breadcrumb}
        onNavigate={onNavigate}
        withFilters
      >
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  title={cat.label}
                  className={`px-2 sm:px-4 py-2.5 rounded-xl text-[10.5px] min-[390px]:text-[11px] sm:text-sm font-semibold truncate sm:whitespace-nowrap sm:shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'btn-brand-gradient shadow-md'
                      : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </PageHeader>

      {/* Pricing Cards Grid */}
      <section ref={resultsRef} className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        {filteredOffers.length === 0 ? (
          <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] p-12 text-center">
            <p className="text-sm text-[#566070] dark:text-[#9aa7bd]">
              {lang === 'en'
                ? 'No offers published in this category yet.'
                : 'Aucune offre publiée dans cette catégorie pour le moment.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredOffers.map((offer, oIdx) => (
              <ScrollReveal
                key={offer.id}
                delay={oIdx * 0.08}
                className={
                  oIdx === 2 && filteredOffers.length === 3 ? 'md:col-span-2 lg:col-span-1' : ''
                }
              >
              <div
                className={`h-full rounded-2xl p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                  offer.popular
                    ? 'border-2 border-[#6d4aff] dark:border-[#a07cff] bg-white dark:bg-[#181832] shadow-md'
                    : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#181832] shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#6d4aff] dark:text-[#a07cff]">
                      {offer.tier}
                    </span>
                    {offer.popular && (
                      <span className="text-xs font-bold text-[#b5780c] dark:text-[#f5b042]">
                        {t.pages.offers.recommended}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-2xl font-bold text-[#141a26] dark:text-[#f1f5f9] mb-2">
                    {offer.title}
                  </h2>

                  <div className="mb-4 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold font-mono-nums text-[#141a26] dark:text-[#f1f5f9]">
                      {offer.price}
                    </span>
                    {offer.currency && (
                      <span className="text-sm font-semibold text-[#566070] dark:text-[#9aa7bd]">
                        {offer.currency}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#566070] dark:text-[#9aa7bd] leading-relaxed mb-6 pb-6 border-b border-[#e0dbcf] dark:border-[#2a2a4a]">
                    {offer.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {offer.features.map((feat) => (
                      <li key={feat.label} className="flex items-start gap-2.5 text-sm">
                        {feat.included ? (
                          <Check className="w-4 h-4 text-[#6d4aff] dark:text-[#a07cff] shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-[#566070]/50 dark:text-[#9aa7bd]/40 shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            feat.included
                              ? 'text-[#141a26] dark:text-[#f1f5f9]'
                              : 'text-[#566070]/60 dark:text-[#9aa7bd]/50 line-through'
                          }
                        >
                          {feat.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate(`/contact?service=${encodeURIComponent(offer.title)}`)
                  }
                  className={`w-full py-3 px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    offer.popular
                      ? 'btn-brand-gradient'
                      : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] text-[#141a26] dark:text-[#f1f5f9] hover:border-[#6d4aff] dark:hover:border-[#a07cff]'
                  }`}
                >
                  {t.pages.offers.choose}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>

      {/* Guarantees */}
      <section className="bg-[#eeebe3] dark:bg-[#0e0e1d] border-t border-[#e0dbcf] dark:border-[#2a2a4a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 justify-center text-center sm:text-left">
          <div className="w-11 h-11 rounded-xl bg-[#6d4aff]/10 dark:bg-[#a07cff]/15 text-[#6d4aff] dark:text-[#a07cff] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-base sm:text-lg text-[#141a26] dark:text-[#f1f5f9]">
              {t.pages.offers.guaranteeTitle}
            </h3>
            <p className="text-sm text-[#566070] dark:text-[#9aa7bd] mt-0.5">
              {t.pages.offers.guaranteeDesc}
            </p>
          </div>
        </div>
      </section>

      <ProjectCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
