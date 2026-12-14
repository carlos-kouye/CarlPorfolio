import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  DEFAULT_ARTICLES,
  DEFAULT_OFFERS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
} from './data/defaultData';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SignatureLoader } from './components/SignatureLoader';
import {
  fetchPublicArticles,
  fetchPublicOffers,
  fetchPublicProjects,
  fetchPublicServices,
  trackSiteVisit,
} from './lib/portfolioApi';
import { AdminPage } from './pages/AdminPage';
import { ArticlePage } from './pages/ArticlePage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { OffresPage } from './pages/OffresPage';
import { ProjetPage } from './pages/ProjetPage';
import { RealisationsPage } from './pages/RealisationsPage';
import { ServicesPage } from './pages/ServicesPage';
import type { ArticleItem, OfferItem, ProjectItem, ServiceItem } from './types/portfolio';

function PortfolioShell() {
  const [locationState, setLocationState] = useState<{ pathname: string; search: string }>(() => ({
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  }));

  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [articles, setArticles] = useState<ArticleItem[]>(DEFAULT_ARTICLES);
  const [offers, setOffers] = useState<OfferItem[]>(DEFAULT_OFFERS);
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    const path = window.location.pathname || '/';
    return path !== '/admin' && !path.startsWith('/admin/');
  });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const loadPublicCatalog = useCallback(async () => {
    try {
      const [s, p, a, o] = await Promise.all([
        fetchPublicServices(),
        fetchPublicProjects(),
        fetchPublicArticles(),
        fetchPublicOffers(),
      ]);
      setServices(s);
      setProjects(p);
      setArticles(a);
      setOffers(o);
    } catch {
      // Fallback to default bundled data gracefully
    }
  }, []);

  useEffect(() => {
    loadPublicCatalog();
  }, [loadPublicCatalog]);

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: window.location.pathname || '/',
        search: window.location.search || '',
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    trackSiteVisit(locationState.pathname);
  }, [locationState.pathname]);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    if (url.pathname !== window.location.pathname || url.search !== window.location.search) {
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
      setLocationState({ pathname: url.pathname, search: url.search });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const { pathname, search } = locationState;
  const searchParams = new URLSearchParams(search);
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  useEffect(() => {
    const defaultOgImg = `${window.location.origin}/og-preview.jpg`;
    let pageTitle = 'Carlos Kouye (Le Pionnier Digital) | Dev Web, Tunnels & Design IA';
    let pageDesc =
      'Carlos Kouye, alias Le Pionnier Digital — Développeur web, créateur de tunnels de vente, designer graphique & IA. Sites et pages pensés pour convertir.';
    let pageImage = defaultOgImg;
    let pageImageAlt = 'Carlos Kouye (Le Pionnier Digital) — Développeur Web, Tunnels, Design Graphique & IA';
    let ogType = 'website';
    let matchedArticle: ArticleItem | undefined;
    let matchedProject: ProjectItem | undefined;

    if (isAdminRoute) {
      pageTitle = 'Administration | Carlos Kouye';
      pageDesc = 'Espace d’administration privé du portfolio Carlos Kouye.';
    } else if (pathname === '/services') {
      pageTitle = 'Services Web, Mobile, Tunnels, SEO & IA | Carlos Kouye';
      pageDesc =
        'Découvrez mes 6 services : développement web, applications mobiles, tunnels de vente, design IA, référencement SEO et maintenance informatique.';
    } else if (pathname === '/offres') {
      pageTitle = 'Offres & Tarifs en FCFA | Carlos Kouye';
      pageDesc =
        'Consultez les packs transparents en FCFA pour votre site web, tunnel de vente, identité IA ou formation digitale.';
    } else if (pathname === '/realisations') {
      pageTitle = 'Réalisations & Projets | Carlos Kouye';
      pageDesc =
        'Explorez mes projets livrés classés par service : sites web, apps mobiles, tunnels de vente, design IA, référencement SEO et maintenance.';
    } else if (pathname.startsWith('/realisations/')) {
      const id = decodeURIComponent(pathname.replace('/realisations/', ''));
      matchedProject = projects.find((p) => p.id === id);
      if (matchedProject) {
        pageTitle = `${matchedProject.title} — Projet | Carlos Kouye`;
        pageDesc = matchedProject.summary || pageDesc;
        if (matchedProject.imageUrl && !matchedProject.imageUrl.startsWith('data:')) {
          pageImage = new URL(matchedProject.imageUrl, window.location.origin).href;
        }
        pageImageAlt = `${matchedProject.title} — ${matchedProject.serviceLabel}`;
      }
    } else if (pathname === '/blog') {
      pageTitle = 'Blog & Conseils Web, Tunnels & IA | Carlos Kouye';
      pageDesc =
        'Articles pratiques sur la conversion, les tunnels de vente, le développement web et l’intelligence artificielle.';
    } else if (pathname.startsWith('/blog/')) {
      const id = decodeURIComponent(pathname.replace('/blog/', ''));
      matchedArticle = articles.find((a) => a.id === id);
      if (matchedArticle) {
        ogType = 'article';
        pageTitle = `${matchedArticle.title} | Blog Carlos Kouye`;
        pageDesc = matchedArticle.excerpt || pageDesc;
        if (matchedArticle.imageUrl && !matchedArticle.imageUrl.startsWith('data:')) {
          pageImage = new URL(matchedArticle.imageUrl, window.location.origin).href;
        }
        pageImageAlt = `${matchedArticle.title} — ${matchedArticle.category}`;
      }
    } else if (pathname === '/contact') {
      pageTitle = 'Contact & Devis Gratuit | Carlos Kouye';
      pageDesc =
        'Discutons de votre projet web, app mobile, tunnel de vente, design IA ou maintenance informatique. Réponse rapide sous 24h.';
    }

    document.title = pageTitle;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const canonicalUrl = `${window.location.origin}${pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    setMeta('name', 'description', pageDesc);
    setMeta('name', 'robots', isAdminRoute ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDesc);
    setMeta('property', 'og:image', pageImage);
    setMeta('property', 'og:image:alt', pageImageAlt);
    setMeta('name', 'twitter:title', pageTitle);
    setMeta('name', 'twitter:description', pageDesc);
    setMeta('name', 'twitter:image', pageImage);
    setMeta('name', 'twitter:image:alt', pageImageAlt);

    let ldScript = document.getElementById('dynamic-seo-ldjson') as HTMLScriptElement | null;
    if (!isAdminRoute) {
      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.id = 'dynamic-seo-ldjson';
        ldScript.type = 'application/ld+json';
        document.head.appendChild(ldScript);
      }
      const schemaPayload = matchedArticle
        ? {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: matchedArticle.title,
            description: matchedArticle.excerpt,
            image: pageImage,
            author: { '@type': 'Person', name: 'Carlos Kouye' },
            mainEntityOfPage: canonicalUrl,
          }
        : matchedProject
          ? {
              '@context': 'https://schema.org',
              '@type': 'CreativeWork',
              name: matchedProject.title,
              description: matchedProject.summary,
              image: pageImage,
              creator: { '@type': 'Person', name: 'Carlos Kouye' },
              url: canonicalUrl,
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: pageTitle,
              description: pageDesc,
              url: canonicalUrl,
              primaryImageOfPage: pageImage,
            };
      ldScript.textContent = JSON.stringify(schemaPayload);
    } else if (ldScript) {
      ldScript.remove();
    }
  }, [pathname, isAdminRoute, projects, articles]);

  const renderPage = () => {
    if (isAdminRoute) {
      return <AdminPage onNavigate={navigate} onRefreshPublicCatalog={loadPublicCatalog} />;
    }

    if (pathname === '/services') {
      return <ServicesPage services={services} onNavigate={navigate} />;
    }

    if (pathname === '/offres') {
      return <OffresPage offers={offers} onNavigate={navigate} />;
    }

    if (pathname === '/realisations') {
      return (
        <RealisationsPage
          services={services}
          projects={projects}
          initialServiceSlug={searchParams.get('service')}
          onNavigate={navigate}
        />
      );
    }

    if (pathname.startsWith('/realisations/')) {
      const id = decodeURIComponent(pathname.replace('/realisations/', ''));
      return <ProjetPage projectId={id} projects={projects} onNavigate={navigate} />;
    }

    if (pathname === '/blog') {
      return <BlogPage articles={articles} onNavigate={navigate} />;
    }

    if (pathname.startsWith('/blog/')) {
      const id = decodeURIComponent(pathname.replace('/blog/', ''));
      return <ArticlePage articleId={id} articles={articles} onNavigate={navigate} />;
    }

    if (pathname === '/contact') {
      return (
        <ContactPage
          services={services}
          preselectedService={searchParams.get('service') || ''}
          onNavigate={navigate}
        />
      );
    }

    return (
      <HomePage
        services={services}
        projects={projects}
        articles={articles}
        onNavigate={navigate}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f8f6] dark:bg-[#09090d] text-[#0d0d14] dark:text-[#f8fafc]">
      <AnimatePresence>
        {showIntro && !isAdminRoute && <SignatureLoader onComplete={handleIntroComplete} />}
      </AnimatePresence>
      {!isAdminRoute && <Navbar currentPath={pathname} onNavigate={navigate} />}
      <main className="flex-1">{renderPage()}</main>
      {!isAdminRoute && (
        <>
          <Footer services={services} onNavigate={navigate} />
          <FloatingActions />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          <AuthProvider>
            <PortfolioShell />
          </AuthProvider>
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
