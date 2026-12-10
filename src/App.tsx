import { useCallback, useEffect, useState } from 'react';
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
