import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Briefcase,
  Check,
  Database,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  ImagePlus,
  Images,
  Layers,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MessageSquare,
  Moon,
  Plus,
  RefreshCw,
  ShieldAlert,
  Sun,
  Tag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  DESIGN_AI_IMG,
  DESIGN_SUBCATEGORIES,
  ECOMMERCE_IMG,
  FUNNEL_IMG,
  HERO_PORTRAIT_IMG,
  MAINTENANCE_IMG,
  OWNER_PROFILE,
  SERVICE_SUBCATEGORIES_MAP,
  WORKSPACE_IMG,
} from '../data/defaultData';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  deleteArticleItem,
  deleteContactMessage,
  deleteOfferItem,
  deleteProjectItem,
  deleteServiceItem,
  fetchAdminArticles,
  fetchAdminMessages,
  fetchAdminOffers,
  fetchAdminProjects,
  fetchAdminServices,
  fetchAdminVisits,
  fetchNewsletterSubscribers,
  saveArticleItem,
  saveOfferItem,
  saveProjectItem,
  saveServiceItem,
  seedInitialPortfolioData,
  seedMissingCatalogDefaults,
  updateContactMessageStatus,
  uploadPortfolioImage,
} from '../lib/portfolioApi';
import type {
  ArticleItem,
  ContactMessageItem,
  MessageStatus,
  NewsletterSubscriberItem,
  OfferItem,
  ProjectItem,
  ServiceItem,
  SiteVisitItem,
} from '../types/portfolio';
import { AnalyticsCharts } from '../components/AnalyticsCharts';
import { SmartImage } from '../components/SmartImage';

interface AdminPageProps {
  onNavigate: (path: string) => void;
  onRefreshPublicCatalog: () => Promise<void>;
}

type AdminTab =
  | 'overview'
  | 'messages'
  | 'projects'
  | 'articles'
  | 'services'
  | 'offers'
  | 'newsletter';

const IMAGE_PRESETS = [
  { label: 'Tunnel & Webinaire', url: FUNNEL_IMG },
  { label: 'E-commerce & Web', url: ECOMMERCE_IMG },
  { label: 'Design & Shooting IA', url: DESIGN_AI_IMG },
  { label: 'Maintenance & PC', url: MAINTENANCE_IMG },
  { label: 'Studio Workspace', url: WORKSPACE_IMG },
];

const SERVICE_ICONS = ['code', 'funnel', 'sparkles', 'wrench', 'smartphone', 'bot', 'globe', 'layers', 'rocket', 'shield'];
const AUTH_GUARD_KEY = 'carlos_admin_auth_guard_v1';
const MAX_AUTH_ATTEMPTS = 3;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000;

export function AdminPage({ onNavigate, onRefreshPublicCatalog }: AdminPageProps) {
  const {
    authMode,
    user,
    authReady,
    isAdmin,
    authError,
    clearAuthError,
    signInWithEmailPassword,
    signInWithGoogle,
    signOutAdmin,
  } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loadingData, setLoadingData] = useState(false);
  const [bannerMsg, setBannerMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submittingLogin, setSubmittingLogin] = useState(false);
  const [lockUntil, setLockUntil] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(AUTH_GUARD_KEY);
      return raw ? JSON.parse(raw).lockUntil || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [nowTs, setNowTs] = useState<number>(() => Date.now());

  const [visits, setVisits] = useState<SiteVisitItem[]>([]);
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [offers, setOffers] = useState<OfferItem[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriberItem[]>([]);

  // Messages filter & active note editing
  const [msgFilter, setMsgFilter] = useState<'tous' | MessageStatus>('tous');
  const [selectedMsgId, setSelectedMsgId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  // Editors
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [serviceFeaturesText, setServiceFeaturesText] = useState('');
  const [serviceTechText, setServiceTechText] = useState('');

  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [projTechText, setProjTechText] = useState('');
  const [projChallengesText, setProjChallengesText] = useState('');
  const [projResultsText, setProjResultsText] = useState('');

  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [editingOffer, setEditingOffer] = useState<OfferItem | null>(null);
  const [offerFeaturesText, setOfferFeaturesText] = useState('');
  const [uploadingImage, setUploadingImage] = useState<'project' | 'article' | null>(null);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [galleryUrlInput, setGalleryUrlInput] = useState('');

  const flashBanner = (type: 'ok' | 'err', text: string) => {
    setBannerMsg({ type, text });
    window.setTimeout(() => setBannerMsg(null), type === 'err' ? 12000 : 4500);
  };

  const loadAllAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    try {
      const [v, m, initialS, initialP, initialA, initialO, sub] = await Promise.all([
        fetchAdminVisits(),
        fetchAdminMessages(),
        fetchAdminServices(),
        fetchAdminProjects(),
        fetchAdminArticles(),
        fetchAdminOffers(),
        fetchNewsletterSubscribers(),
      ]);

      let s = initialS;
      let p = initialP;
      let a = initialA;
      let o = initialO;

      const missing = {
        services: s.length === 0,
        projects: p.length === 0,
        articles: a.length === 0,
        offers: o.length === 0,
      };
      const hasAnyMissing =
        missing.services || missing.projects || missing.articles || missing.offers;
      const autoSeedKey = `ck_auto_seeded_${authMode}_v1`;
      let alreadyAutoSeeded = false;
      try {
        alreadyAutoSeeded = localStorage.getItem(autoSeedKey) === '1';
      } catch {
        alreadyAutoSeeded = false;
      }

      if (hasAnyMissing && !alreadyAutoSeeded) {
        await seedMissingCatalogDefaults(missing);
        try {
          localStorage.setItem(autoSeedKey, '1');
        } catch {
          // ignore storage errors
        }
        [s, p, a, o] = await Promise.all([
          fetchAdminServices(),
          fetchAdminProjects(),
          fetchAdminArticles(),
          fetchAdminOffers(),
        ]);
        await onRefreshPublicCatalog();
        flashBanner('ok', 'Données du portfolio pré-remplies automatiquement dans votre base.');
      }

      setVisits(v);
      setMessages(m);
      setServices(s);
      setProjects(p);
      setArticles(a);
      setOffers(o);
      setSubscribers(sub);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erreur lors du chargement des données.';
      const lowerMsg = msg.toLowerCase();
      if (lowerMsg.includes('permission denied')) {
        flashBanner(
          'err',
          'Permissions Supabase manquantes (permission denied) : copiez-collez le fichier supabase_setup.sql mis à jour dans Supabase → SQL Editor puis cliquez sur Run, ensuite cliquez sur Actualiser.',
        );
      } else if (
        msg.includes('does not exist') ||
        msg.includes('Could not find the table') ||
        msg.includes('schema cache')
      ) {
        flashBanner(
          'err',
          'Tables Supabase introuvables : exécutez le fichier supabase_setup.sql dans votre Supabase SQL Editor puis cliquez sur Actualiser.',
        );
      } else {
        flashBanner('err', msg);
      }
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin, authMode, onRefreshPublicCatalog]);

  useEffect(() => {
    if (isAdmin) {
      setLockUntil(0);
      try {
        localStorage.removeItem(AUTH_GUARD_KEY);
      } catch {
        // ignore storage errors
      }
      loadAllAdminData();
    }
  }, [isAdmin, loadAllAdminData]);

  useEffect(() => {
    if (lockUntil <= Date.now()) return;
    const timer = window.setInterval(() => setNowTs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [lockUntil]);

  const registerFailedAttempt = useCallback(() => {
    try {
      const raw = localStorage.getItem(AUTH_GUARD_KEY);
      const prev = raw ? Number(JSON.parse(raw).attempts || 0) : 0;
      const next = prev + 1;
      const nextLock = next >= MAX_AUTH_ATTEMPTS ? Date.now() + LOCKOUT_DURATION_MS : 0;
      if (nextLock) {
        setLockUntil(nextLock);
        setNowTs(Date.now());
      }
      localStorage.setItem(AUTH_GUARD_KEY, JSON.stringify({ attempts: next, lockUntil: nextLock }));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (authReady && user && !isAdmin) {
      registerFailedAttempt();
    }
  }, [authReady, user, isAdmin, registerFailedAttempt]);

  const lockSecondsLeft = Math.max(0, Math.ceil((lockUntil - nowTs) / 1000));
  const isLockedOut = lockSecondsLeft > 0;

  const handleProtectedGoogleLogin = async () => {
    if (isLockedOut) return;
    await signInWithGoogle();
  };

  const handleSupabaseLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (isLockedOut || submittingLogin) return;
    setSubmittingLogin(true);
    const ok = await signInWithEmailPassword(loginEmail, loginPassword);
    setSubmittingLogin(false);
    if (!ok) {
      registerFailedAttempt();
    }
  };

  const handleSeedDefault = async () => {
    setLoadingData(true);
    try {
      await seedInitialPortfolioData();
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Données initiales synchronisées avec succès.');
    } catch (err) {
      flashBanner(
        'err',
        err instanceof Error ? err.message : 'Impossible d’initialiser les données.',
      );
    } finally {
      setLoadingData(false);
    }
  };

  const unreadCount = useMemo(
    () => messages.filter((m) => m.status === 'nouveau').length,
    [messages],
  );

  const filteredMessages = useMemo(() => {
    if (msgFilter === 'tous') return messages;
    return messages.filter((m) => m.status === msgFilter);
  }, [messages, msgFilter]);

  const selectedMessage = useMemo(
    () => messages.find((m) => m.id === selectedMsgId) || null,
    [messages, selectedMsgId],
  );

  // Message actions
  const handleSelectMessage = (m: ContactMessageItem) => {
    setSelectedMsgId(m.id);
    setNoteDraft(m.adminNote || '');
  };

  const handleUpdateMsgStatus = async (m: ContactMessageItem, nextStatus: MessageStatus) => {
    try {
      await updateContactMessageStatus(m.id, nextStatus, noteDraft);
      setMessages((prev) =>
        prev.map((item) =>
          item.id === m.id ? { ...item, status: nextStatus, adminNote: noteDraft } : item,
        ),
      );
      flashBanner('ok', 'Statut du message mis à jour.');
    } catch {
      flashBanner('err', 'Impossible de mettre à jour le message.');
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteContactMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      if (selectedMsgId === id) setSelectedMsgId(null);
      setConfirmDeleteKey(null);
      flashBanner('ok', 'Message supprimé.');
    } catch {
      flashBanner('err', 'Erreur lors de la suppression.');
    }
  };

  // Service CRUD
  const openServiceEditor = (svc?: ServiceItem) => {
    const target: ServiceItem = svc || {
      id: '',
      order: services.length + 1,
      slug: '',
      title: '',
      shortDesc: '',
      fullDesc: '',
      icon: 'sparkles',
      features: [],
      technologies: [],
      visible: true,
    };
    setEditingService(target);
    setServiceFeaturesText(target.features.join('\n'));
    setServiceTechText(target.technologies.join(', '));
  };

  const handleSaveService = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const slug = (
      editingService.slug ||
      editingService.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
    ).replace(/^-|-$/g, '');

    const payload: ServiceItem = {
      ...editingService,
      slug,
      features: serviceFeaturesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: serviceTechText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      await saveServiceItem(payload);
      setEditingService(null);
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Service enregistré.');
    } catch (err) {
      flashBanner(
        'err',
        err instanceof Error ? err.message : 'Erreur lors de l’enregistrement du service.',
      );
    }
  };

  const handleDeleteService = async (id: string) => {
    try {
      await deleteServiceItem(id);
      setConfirmDeleteKey(null);
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Service supprimé.');
    } catch {
      flashBanner('err', 'Impossible de supprimer ce service.');
    }
  };

  // Project CRUD
  const openProjectEditor = (proj?: ProjectItem) => {
    const firstSvc = services[0] || { slug: 'developpement-web', title: 'Développement web' };
    const target: ProjectItem = proj
      ? {
          ...proj,
          gallery: proj.gallery || [],
        }
      : {
          id: '',
          serviceSlug: firstSvc.slug,
          serviceLabel: firstSvc.title,
          title: '',
          summary: '',
          description: '',
          client: '',
          date: '2025',
          duration: '7 jours',
          technologies: [],
          challenges: [],
          results: [],
          imageUrl: FUNNEL_IMG,
          gallery: [],
          liveUrl: '',
          featured: true,
        };
    setEditingProject(target);
    setGalleryUrlInput('');
    setProjTechText(target.technologies.join(', '));
    setProjChallengesText(
      target.challenges.map((c) => `${c.challenge} | ${c.solution}`).join('\n'),
    );
    setProjResultsText(target.results.map((r) => `${r.value} | ${r.label}`).join('\n'));
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    const matchedSvc = services.find((s) => s.slug === editingProject.serviceSlug);
    const payload: ProjectItem = {
      ...editingProject,
      serviceLabel: matchedSvc ? matchedSvc.title : editingProject.serviceLabel,
      technologies: projTechText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      challenges: projChallengesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [challenge, solution] = line.split('|').map((s) => s.trim());
          return { challenge: challenge || line, solution: solution || 'Solution sur mesure.' };
        }),
      results: projResultsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [value, label] = line.split('|').map((s) => s.trim());
          return { value: value || '100%', label: label || 'Satisfaction' };
        }),
    };
    try {
      await saveProjectItem(payload);
      setEditingProject(null);
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Projet enregistré.');
    } catch (err) {
      flashBanner(
        'err',
        err instanceof Error ? err.message : 'Erreur lors de l’enregistrement du projet.',
      );
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await deleteProjectItem(id);
      setConfirmDeleteKey(null);
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Projet supprimé.');
    } catch {
      flashBanner('err', 'Impossible de supprimer le projet.');
    }
  };

  const handleImageUpload = async (file: File | undefined, target: 'project' | 'article') => {
    if (!file) return;
    setUploadingImage(target);
    try {
      const url = await uploadPortfolioImage(
        file,
        target === 'project' ? 'projects' : 'articles',
      );
      if (target === 'project') {
        setEditingProject((prev) => (prev ? { ...prev, imageUrl: url } : prev));
      } else {
        setEditingArticle((prev) => (prev ? { ...prev, imageUrl: url } : prev));
      }
      flashBanner('ok', 'Photo importée. Pensez à enregistrer pour appliquer.');
    } catch (err) {
      flashBanner(
        'err',
        err instanceof Error ? err.message : 'Impossible d’importer cette photo.',
      );
    } finally {
      setUploadingImage(null);
    }
  };

  const handleGalleryUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingGallery(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadPortfolioImage(file, 'projects');
        uploadedUrls.push(url);
      }
      setEditingProject((prev) => {
        if (!prev) return prev;
        const next = Array.from(new Set([...(prev.gallery || []), ...uploadedUrls]));
        return { ...prev, gallery: next };
      });
      flashBanner(
        'ok',
        `${uploadedUrls.length} visuel${uploadedUrls.length > 1 ? 's' : ''} ajouté${uploadedUrls.length > 1 ? 's' : ''} à la galerie. Pensez à enregistrer.`,
      );
    } catch (err) {
      flashBanner(
        'err',
        err instanceof Error ? err.message : 'Impossible d’importer un des visuels de la galerie.',
      );
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleAddGalleryUrl = () => {
    const clean = galleryUrlInput.trim();
    if (!clean) return;
    setEditingProject((prev) => {
      if (!prev) return prev;
      const existing = prev.gallery || [];
      if (existing.includes(clean)) return prev;
      return { ...prev, gallery: [...existing, clean] };
    });
    setGalleryUrlInput('');
  };

  const handleRemoveGalleryUrl = (index: number) => {
    setEditingProject((prev) => {
      if (!prev) return prev;
      const existing = prev.gallery || [];
      return {
        ...prev,
        gallery: existing.filter((_, idx) => idx !== index),
      };
    });
  };

  // Article CRUD
  const openArticleEditor = (art?: ArticleItem) => {
    setEditingArticle(
      art || {
        id: '',
        title: '',
        category: 'Marketing',
        excerpt: '',
        content: '',
        date: 'Aujourd’hui',
        readTime: '5 min',
        imageUrl: FUNNEL_IMG,
        featured: false,
        published: true,
      },
    );
  };

  const handleSaveArticle = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    try {
      await saveArticleItem(editingArticle);
      setEditingArticle(null);
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Article enregistré.');
    } catch (err) {
      flashBanner(
        'err',
        err instanceof Error ? err.message : 'Erreur lors de l’enregistrement de l’article.',
      );
    }
  };

  const handleDeleteArticle = async (id: string) => {
    try {
      await deleteArticleItem(id);
      setConfirmDeleteKey(null);
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Article supprimé.');
    } catch {
      flashBanner('err', 'Impossible de supprimer l’article.');
    }
  };

  // Offer CRUD
  const openOfferEditor = (off?: OfferItem) => {
    const target: OfferItem = off || {
      id: '',
      category: 'web',
      tier: 'Pro',
      title: '',
      price: '100 000',
      currency: 'FCFA',
      description: '',
      features: [
        { label: 'Design responsive', included: true },
        { label: 'Livraison rapide', included: true },
      ],
      popular: false,
      order: offers.length + 1,
    };
    setEditingOffer(target);
    setOfferFeaturesText(
      target.features.map((f) => `${f.included ? '+' : '-'} ${f.label}`).join('\n'),
    );
  };

  const handleSaveOffer = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingOffer) return;
    const features = offerFeaturesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        if (line.startsWith('-')) {
          return { label: line.slice(1).trim(), included: false };
        }
        return { label: line.replace(/^\+\s*/, '').trim(), included: true };
      });
    try {
      await saveOfferItem({ ...editingOffer, features });
      setEditingOffer(null);
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Offre tarifaire enregistrée.');
    } catch (err) {
      flashBanner(
        'err',
        err instanceof Error ? err.message : 'Erreur lors de l’enregistrement de l’offre.',
      );
    }
  };

  const handleDeleteOffer = async (id: string) => {
    try {
      await deleteOfferItem(id);
      setConfirmDeleteKey(null);
      await loadAllAdminData();
      await onRefreshPublicCatalog();
      flashBanner('ok', 'Offre supprimée.');
    } catch {
      flashBanner('err', 'Impossible de supprimer l’offre.');
    }
  };

  const handleExportSubscribersCsv = () => {
    const header = 'Email,DateInscription\n';
    const rows = subscribers
      .map((s) => `"${s.email.replace(/"/g, '""')}","${s.createdAt}"`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'abonnes-newsletter-carlos.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  // Auth loading state
  if (!authReady) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <p className="text-sm text-[#566070] dark:text-[#9aa7bd]">
          Vérification de la session administrateur...
        </p>
      </div>
    );
  }

  // Not signed in
  if (!user) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-8 text-center shadow-sm">
          {/* Profil Carlos Kouye (photo + nom avant connexion) */}
          <div className="flex flex-col items-center mb-6 pb-6 border-b border-[#e0dbcf] dark:border-[#2a2a4a]">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#7c3aed] dark:border-[#9d7bff] bg-[#f5f3ff] dark:bg-[#1b1830] shadow-md mb-3">
              <img
                src={HERO_PORTRAIT_IMG}
                alt={OWNER_PROFILE.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <h1 className="font-display text-xl font-extrabold text-[#141a26] dark:text-[#f1f5f9]">
              {OWNER_PROFILE.name}
            </h1>
            <p className="text-xs font-medium text-[#7c3aed] dark:text-[#9d7bff] mt-0.5">
              Espace privé
            </p>
          </div>

          {isLockedOut ? (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-600 dark:text-red-400 space-y-1">
              <p className="font-semibold inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4" />
                Accès temporairement indisponible
              </p>
              <p>Veuillez réessayer ultérieurement.</p>
            </div>
          ) : authMode === 'supabase' ? (
            <form onSubmit={handleSupabaseLogin} className="space-y-3.5 text-left">
              <div>
                <label className="block text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9] mb-1.5">
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={loginEmail}
                  onChange={(e) => {
                    setLoginEmail(e.target.value);
                    if (authError) clearAuthError();
                  }}
                  placeholder="Votre adresse e-mail"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f9f8f6] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9] mb-1.5">
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      if (authError) clearAuthError();
                    }}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f9f8f6] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Masquer' : 'Afficher'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <p className="text-xs text-red-600 dark:text-red-400 text-center pt-1">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={submittingLogin}
                className="w-full py-3 px-5 rounded-xl bg-[#6d4aff] hover:bg-[#5b38f0] dark:bg-[#a07cff] dark:hover:bg-[#b294ff] text-white dark:text-[#0a0a14] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                {submittingLogin ? 'Connexion...' : 'Se connecter'}
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleProtectedGoogleLogin}
                className="w-full py-3 px-5 rounded-xl bg-[#6d4aff] hover:bg-[#5b38f0] dark:bg-[#a07cff] dark:hover:bg-[#b294ff] text-white dark:text-[#0a0a14] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Se connecter avec Google
              </button>
              {authError && (
                <p className="text-xs text-red-600 dark:text-red-400">{authError}</p>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#566070] dark:text-[#9aa7bd] hover:text-[#141a26] dark:hover:text-[#f1f5f9] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour au portfolio
          </button>
        </div>
      </div>
    );
  }

  // Signed in with wrong account
  if (!isAdmin) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-[#141a26] dark:text-[#f1f5f9] mb-2">
            Accès refusé
          </h1>
          <p className="text-sm text-[#566070] dark:text-[#9aa7bd] mb-6">
            Ce compte ne dispose pas des autorisations requises.
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={signOutAdmin}
              className="w-full py-2.5 px-4 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-sm font-semibold cursor-pointer"
            >
              Déconnecter
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="text-xs font-medium text-[#566070] dark:text-[#9aa7bd] hover:underline cursor-pointer"
            >
              Retour à l’accueil
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: typeof BarChart3; badge?: number }[] = [
    { id: 'overview', label: 'Analytics & Vue', icon: BarChart3 },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadCount },
    { id: 'projects', label: 'Réalisations', icon: FolderKanban },
    { id: 'articles', label: 'Articles Blog', icon: FileText },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'offers', label: 'Offres & Tarifs', icon: Tag },
    { id: 'newsletter', label: 'Newsletter', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#f6f4ef] dark:bg-[#0a0a14] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-4 flex flex-col justify-between gap-4">
        <div>
          {/* Profil Carlos en haut du panneau gauche */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#f9f8f6] dark:bg-[#0e0e1d] border border-[#e0dbcf] dark:border-[#2a2a4a] mb-3">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#7c3aed] dark:border-[#9d7bff] bg-[#f5f3ff] dark:bg-[#1b1830] shrink-0">
              <img
                src={HERO_PORTRAIT_IMG}
                alt={OWNER_PROFILE.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-[#141a26] dark:text-[#f1f5f9] truncate">
                {user.displayName || OWNER_PROFILE.name}
              </p>
              <p className="text-[11px] font-medium text-[#7c3aed] dark:text-[#9d7bff] truncate">
                Admin Portfolio
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#e0dbcf] dark:border-[#2a2a4a]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#566070] dark:text-[#9aa7bd] hover:text-[#6d4aff] dark:hover:text-[#a07cff] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voir le site
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Basculer le thème"
              className="p-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] text-[#141a26] dark:text-[#f1f5f9] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14]'
                      : 'text-[#566070] dark:text-[#9aa7bd] hover:bg-[#f6f4ef] dark:hover:bg-[#0e0e1d]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <item.icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`font-mono-nums text-[11px] font-bold px-1.5 py-0.5 rounded-md ${
                        active
                          ? 'bg-white/20 text-white dark:text-[#0a0a14]'
                          : 'bg-[#6d4aff]/15 text-[#6d4aff] dark:text-[#a07cff]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-[#e0dbcf] dark:border-[#2a2a4a] space-y-2.5">
          <p className="px-2 text-[11px] text-[#566070] dark:text-[#9aa7bd] truncate">{user.email}</p>
          <button
            type="button"
            onClick={signOutAdmin}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] text-xs font-semibold text-[#566070] dark:text-[#9aa7bd] hover:text-red-500 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-5 sm:p-8 max-w-6xl">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#141a26] dark:text-[#f1f5f9]">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
            <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">
              Administration {authMode === 'supabase' ? 'Supabase' : 'Firebase'} en temps réel
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadAllAdminData}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              Actualiser
            </button>
            <button
              type="button"
              onClick={handleSeedDefault}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#6d4aff]/10 dark:bg-[#a07cff]/15 text-[#6d4aff] dark:text-[#a07cff] text-xs font-semibold hover:bg-[#6d4aff]/20 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              Initialiser les données par défaut
            </button>
          </div>
        </div>

        {bannerMsg && (
          <div
            className={`mb-6 px-4 py-3 rounded-xl border text-xs font-medium flex items-center justify-between ${
              bannerMsg.type === 'ok'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300'
            }`}
          >
            <span>{bannerMsg.text}</span>
            <button type="button" onClick={() => setBannerMsg(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Visites enregistrées', value: visits.length },
                { label: 'Messages non lus', value: unreadCount },
                { label: 'Projets en base', value: projects.length },
                { label: 'Abonnés newsletter', value: subscribers.length },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-5"
                >
                  <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">{kpi.label}</p>
                  <p className="font-display text-3xl font-extrabold font-mono-nums text-[#6d4aff] dark:text-[#a07cff] mt-1">
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <AnalyticsCharts visits={visits} messages={messages} />

            {/* Recent Visits Log */}
            <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#e0dbcf] dark:border-[#2a2a4a]">
                <h3 className="font-display font-bold text-sm text-[#141a26] dark:text-[#f1f5f9]">
                  Dernières visites sur le site
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f6f4ef] dark:bg-[#0e0e1d] text-[#566070] dark:text-[#9aa7bd]">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Date</th>
                      <th className="px-5 py-3 font-semibold">Page visitée</th>
                      <th className="px-5 py-3 font-semibold">Appareil</th>
                      <th className="px-5 py-3 font-semibold">Provenance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e0dbcf] dark:divide-[#2a2a4a]">
                    {visits.slice(0, 12).map((v) => (
                      <tr key={v.id}>
                        <td className="px-5 py-3 font-mono-nums text-[#566070] dark:text-[#9aa7bd]">
                          {new Date(v.createdAt).toLocaleString('fr-FR', {
                            day: '2-digit',
                            month: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td className="px-5 py-3 font-medium text-[#141a26] dark:text-[#f1f5f9]">
                          {v.path}
                        </td>
                        <td className="px-5 py-3 capitalize text-[#566070] dark:text-[#9aa7bd]">
                          {v.device}
                        </td>
                        <td className="px-5 py-3 text-[#566070] dark:text-[#9aa7bd] truncate max-w-[200px]">
                          {v.referrer}
                        </td>
                      </tr>
                    ))}
                    {visits.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-5 py-6 text-center text-[#566070] dark:text-[#9aa7bd]"
                        >
                          Aucune visite enregistrée pour le moment.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MESSAGES */}
        {activeTab === 'messages' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {(['tous', 'nouveau', 'lu', 'repondu', 'archive'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setMsgFilter(status)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                    msgFilter === status
                      ? 'bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14]'
                      : 'border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] text-[#566070] dark:text-[#9aa7bd]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-2.5">
                {filteredMessages.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMessage(m)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      selectedMsgId === m.id
                        ? 'border-[#6d4aff] dark:border-[#a07cff] bg-white dark:bg-[#13131f]'
                        : 'border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] hover:border-[#6d4aff]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-semibold text-sm text-[#141a26] dark:text-[#f1f5f9]">
                        {m.firstName} {m.lastName}
                      </span>
                      <span className="text-[11px] font-semibold uppercase text-[#6d4aff] dark:text-[#a07cff]">
                        {m.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#566070] dark:text-[#9aa7bd] truncate">
                      {m.requestedService} · {m.budget}
                    </p>
                    <p className="text-xs text-[#566070] dark:text-[#9aa7bd] line-clamp-2 mt-1.5">
                      {m.message}
                    </p>
                  </button>
                ))}
                {filteredMessages.length === 0 && (
                  <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-8 text-center text-xs text-[#566070] dark:text-[#9aa7bd]">
                    Aucun message dans cette catégorie.
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                {selectedMessage ? (
                  <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-6 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#e0dbcf] dark:border-[#2a2a4a]">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#141a26] dark:text-[#f1f5f9]">
                          {selectedMessage.firstName} {selectedMessage.lastName}
                        </h3>
                        <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">
                          {selectedMessage.email} ·{' '}
                          {new Date(selectedMessage.createdAt).toLocaleString('fr-FR')}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                            `Re: Votre demande — ${selectedMessage.requestedService}`,
                          )}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-xs font-semibold"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Répondre par e-mail
                        </a>

                        {confirmDeleteKey === `msg-${selectedMessage.id}` ? (
                          <button
                            type="button"
                            onClick={() => handleDeleteMessage(selectedMessage.id)}
                            className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                          >
                            Confirmer ?
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(`msg-${selectedMessage.id}`)}
                            className="p-1.5 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] text-red-500 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-[#f6f4ef] dark:bg-[#0e0e1d]">
                        <span className="text-[#566070] dark:text-[#9aa7bd]">Service</span>
                        <p className="font-semibold text-[#141a26] dark:text-[#f1f5f9] mt-0.5">
                          {selectedMessage.requestedService}
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#f6f4ef] dark:bg-[#0e0e1d]">
                        <span className="text-[#566070] dark:text-[#9aa7bd]">Budget estimé</span>
                        <p className="font-semibold text-[#141a26] dark:text-[#f1f5f9] mt-0.5">
                          {selectedMessage.budget}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#f6f4ef] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] whitespace-pre-line">
                      {selectedMessage.message}
                    </div>

                    <div className="space-y-3 pt-2 border-t border-[#e0dbcf] dark:border-[#2a2a4a]">
                      <label className="block text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9]">
                        Note interne & suivi
                      </label>
                      <textarea
                        rows={2}
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder="Ex. Devis envoyé sur WhatsApp le..."
                        className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] text-xs"
                      />
                      <div className="flex flex-wrap gap-2">
                        {(['nouveau', 'lu', 'repondu', 'archive'] as MessageStatus[]).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => handleUpdateMsgStatus(selectedMessage, st)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                              selectedMessage.status === st
                                ? 'bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14]'
                                : 'border border-[#e0dbcf] dark:border-[#2a2a4a] text-[#566070] dark:text-[#9aa7bd]'
                            }`}
                          >
                            Marquer : {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-12 text-center text-xs text-[#566070] dark:text-[#9aa7bd]">
                    Sélectionnez un message à gauche pour voir les détails et répondre.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => openProjectEditor()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Ajouter une réalisation
              </button>
            </div>

            {editingProject && (
              <form
                onSubmit={handleSaveProject}
                className="rounded-xl border border-[#6d4aff] dark:border-[#a07cff] bg-white dark:bg-[#13131f] p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base">
                    {editingProject.id ? 'Modifier le projet' : 'Nouveau projet'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-semibold mb-1">Titre du projet *</label>
                    <input
                      required
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, title: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Enveloppe / Service *</label>
                    <select
                      value={editingProject.serviceSlug}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, serviceSlug: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-semibold mb-1">
                      Sous-catégorie (classement dans le dossier : Affiches, Shooting IA, Sites vitrines...)
                    </label>
                    <input
                      value={editingProject.subCategory || ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, subCategory: e.target.value })
                      }
                      placeholder="Ex. Affiches publicitaires & promo"
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] mb-1.5"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {(SERVICE_SUBCATEGORIES_MAP[editingProject.serviceSlug] || DESIGN_SUBCATEGORIES).map(
                        (sub) => {
                          const isSelected = editingProject.subCategory === sub;
                          return (
                            <button
                              key={sub}
                              type="button"
                              onClick={() =>
                                setEditingProject({ ...editingProject, subCategory: sub })
                              }
                              className={`px-2.5 py-1 rounded border text-[11px] cursor-pointer transition-colors ${
                                isSelected
                                  ? 'border-[#6d4aff] dark:border-[#a07cff] bg-[#6d4aff]/10 dark:bg-[#a07cff]/15 text-[#6d4aff] dark:text-[#a07cff] font-semibold'
                                  : 'border-[#e0dbcf] dark:border-[#2a2a4a] hover:border-[#6d4aff] dark:hover:border-[#a07cff]'
                              }`}
                            >
                              {sub}
                            </button>
                          );
                        },
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Client</label>
                    <input
                      value={editingProject.client}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, client: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Date</label>
                      <input
                        value={editingProject.date}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, date: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Durée</label>
                      <input
                        value={editingProject.duration}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, duration: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-semibold mb-1.5">
                      Photo du projet (importer ou URL)
                    </label>
                    <div className="flex items-start gap-3 mb-2">
                      <SmartImage
                        src={editingProject.imageUrl}
                        alt={editingProject.title || 'Aperçu projet'}
                        fallbackTitle="Aperçu"
                        className="w-24 h-16 rounded-lg object-cover border border-[#e0dbcf] dark:border-[#2a2a4a] shrink-0"
                      />
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6d4aff]/10 dark:bg-[#a07cff]/15 text-[#6d4aff] dark:text-[#a07cff] font-semibold hover:bg-[#6d4aff]/20 cursor-pointer">
                          <ImagePlus className="w-3.5 h-3.5" />
                          {uploadingImage === 'project' ? 'Import en cours...' : 'Importer une photo'}
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingImage !== null}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              void handleImageUpload(file, 'project');
                            }}
                            className="sr-only"
                          />
                        </label>
                        <input
                          value={editingProject.imageUrl}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, imageUrl: e.target.value })
                          }
                          placeholder="https://... ou importez une photo"
                          className="w-full px-3 py-1.5 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {IMAGE_PRESETS.map((p) => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => setEditingProject({ ...editingProject, imageUrl: p.url })}
                          className="px-2 py-1 rounded border border-[#e0dbcf] dark:border-[#2a2a4a] text-[11px] hover:border-[#6d4aff] cursor-pointer"
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Lien live (optionnel)</label>
                    <input
                      value={editingProject.liveUrl || ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, liveUrl: e.target.value })
                      }
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                    <label className="block font-semibold mt-2 mb-1">
                      Technologies (séparées par virgule)
                    </label>
                    <input
                      value={projTechText}
                      onChange={(e) => setProjTechText(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                </div>

                {/* Galerie photos supplémentaires */}
                <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef]/70 dark:bg-[#0e0e1d]/70 p-4 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Images className="w-4 h-4 text-[#6d4aff] dark:text-[#a07cff]" />
                      <span className="font-semibold">
                        Galerie photos supplémentaires (Shooting IA, affiches, multi-visuels)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#6d4aff]/10 dark:bg-[#a07cff]/15 text-[#6d4aff] dark:text-[#a07cff] font-mono text-[10px] font-bold">
                        {(editingProject.gallery || []).length}
                      </span>
                    </div>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6d4aff]/10 dark:bg-[#a07cff]/15 text-[#6d4aff] dark:text-[#a07cff] font-semibold hover:bg-[#6d4aff]/20 cursor-pointer">
                      <ImagePlus className="w-3.5 h-3.5" />
                      {uploadingGallery ? 'Import en cours...' : 'Ajouter plusieurs photos'}
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={uploadingGallery}
                        onChange={(e) => {
                          const files = e.target.files;
                          void handleGalleryUpload(files);
                          e.target.value = '';
                        }}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      value={galleryUrlInput}
                      onChange={(e) => setGalleryUrlInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddGalleryUrl();
                        }
                      }}
                      placeholder="Ou coller une URL d'image (https://...) puis cliquer sur Ajouter"
                      className="flex-1 px-3 py-1.5 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f]"
                    />
                    <button
                      type="button"
                      onClick={handleAddGalleryUrl}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#6d4aff] dark:border-[#a07cff] text-[#6d4aff] dark:text-[#a07cff] font-semibold hover:bg-[#6d4aff]/10 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Ajouter
                    </button>
                  </div>

                  {(editingProject.gallery || []).length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5 pt-1">
                      {(editingProject.gallery || []).map((url, idx) => (
                        <div
                          key={`${url}-${idx}`}
                          className="relative group rounded-lg overflow-hidden border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] aspect-[4/3]"
                        >
                          <SmartImage
                            src={url}
                            alt={`Galerie ${idx + 1}`}
                            fallbackTitle={`#${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryUrl(idx)}
                            title="Retirer cette image"
                            className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/75 text-white flex items-center justify-center opacity-90 hover:bg-red-600 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="text-xs space-y-3">
                  <div>
                    <label className="block font-semibold mb-1">Résumé court *</label>
                    <input
                      required
                      value={editingProject.summary}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, summary: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Description détaillée</label>
                    <textarea
                      rows={3}
                      value={editingProject.description}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, description: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-1">
                        Défis & Solutions (1 par ligne : Défi | Solution)
                      </label>
                      <textarea
                        rows={2}
                        value={projChallengesText}
                        onChange={(e) => setProjChallengesText(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">
                        Résultats (1 par ligne : Valeur | Libellé)
                      </label>
                      <textarea
                        rows={2}
                        value={projResultsText}
                        onChange={(e) => setProjResultsText(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-4 py-2 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] text-xs font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-xs font-semibold cursor-pointer"
                  >
                    Enregistrer le projet
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-4 flex items-start justify-between gap-3.5"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <SmartImage
                      src={p.imageUrl}
                      alt={p.title}
                      fallbackTitle={p.serviceLabel}
                      className="w-20 h-20 rounded-lg object-cover border border-[#e0dbcf] dark:border-[#2a2a4a] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#6d4aff] dark:text-[#a07cff]">
                        {p.serviceLabel} · {p.date}
                      </p>
                      <h4 className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9] mt-0.5 truncate">
                        {p.title}
                      </h4>
                      <p className="text-xs text-[#566070] dark:text-[#9aa7bd] mt-1 line-clamp-2">
                        {p.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openProjectEditor(p)}
                      className="px-3 py-1.5 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] text-xs font-semibold cursor-pointer"
                    >
                      Éditer
                    </button>
                    {confirmDeleteKey === `proj-${p.id}` ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(p.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirmer ?
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKey(`proj-${p.id}`)}
                        className="px-3 py-1.5 rounded-lg text-xs text-red-500 hover:bg-red-500/10 cursor-pointer"
                      >
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ARTICLES */}
        {activeTab === 'articles' && (
          <div className="space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => openArticleEditor()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Rédiger un article
              </button>
            </div>

            {editingArticle && (
              <form
                onSubmit={handleSaveArticle}
                className="rounded-xl border border-[#6d4aff] dark:border-[#a07cff] bg-white dark:bg-[#13131f] p-6 space-y-4 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base">
                    {editingArticle.id ? 'Modifier l’article' : 'Nouvel article'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-semibold mb-1">Titre *</label>
                    <input
                      required
                      value={editingArticle.title}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, title: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Catégorie *</label>
                    <input
                      required
                      value={editingArticle.category}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, category: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Date affichée</label>
                    <input
                      value={editingArticle.date}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, date: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Temps de lecture</label>
                    <input
                      value={editingArticle.readTime}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, readTime: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block font-semibold mb-1.5">
                      Photo de couverture (importer ou URL)
                    </label>
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                      <SmartImage
                        src={editingArticle.imageUrl}
                        alt={editingArticle.title || 'Aperçu article'}
                        fallbackTitle="Aperçu"
                        className="w-28 h-20 rounded-lg object-cover border border-[#e0dbcf] dark:border-[#2a2a4a] shrink-0"
                      />
                      <div className="flex-1 space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6d4aff]/10 dark:bg-[#a07cff]/15 text-[#6d4aff] dark:text-[#a07cff] font-semibold hover:bg-[#6d4aff]/20 cursor-pointer">
                            <ImagePlus className="w-3.5 h-3.5" />
                            {uploadingImage === 'article' ? 'Import en cours...' : 'Importer une photo'}
                            <input
                              type="file"
                              accept="image/*"
                              disabled={uploadingImage !== null}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                void handleImageUpload(file, 'article');
                              }}
                              className="sr-only"
                            />
                          </label>
                          <input
                            value={editingArticle.imageUrl}
                            onChange={(e) =>
                              setEditingArticle({ ...editingArticle, imageUrl: e.target.value })
                            }
                            placeholder="https://... ou importez une photo"
                            className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                          />
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {IMAGE_PRESETS.map((p) => (
                            <button
                              key={p.label}
                              type="button"
                              onClick={() =>
                                setEditingArticle({ ...editingArticle, imageUrl: p.url })
                              }
                              className="px-2 py-1 rounded border border-[#e0dbcf] dark:border-[#2a2a4a] text-[11px] hover:border-[#6d4aff] cursor-pointer"
                            >
                              {p.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Extrait / Résumé *</label>
                  <textarea
                    required
                    rows={2}
                    value={editingArticle.excerpt}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, excerpt: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    Contenu (utilisez ## pour les sous-titres et **texte** pour le gras) *
                  </label>
                  <textarea
                    required
                    rows={7}
                    value={editingArticle.content}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, content: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingArticle.published}
                        onChange={(e) =>
                          setEditingArticle({ ...editingArticle, published: e.target.checked })
                        }
                      />
                      Publié en ligne
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingArticle.featured}
                        onChange={(e) =>
                          setEditingArticle({ ...editingArticle, featured: e.target.checked })
                        }
                      />
                      Article à la une
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] font-semibold cursor-pointer"
                  >
                    Enregistrer l’article
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {articles.map((art) => (
                <div
                  key={art.id}
                  className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <SmartImage
                      src={art.imageUrl}
                      alt={art.title}
                      fallbackTitle={art.category}
                      className="w-20 h-16 rounded-lg object-cover border border-[#e0dbcf] dark:border-[#2a2a4a] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-mono-nums text-[#566070] dark:text-[#9aa7bd]">
                        <span className="text-[#6d4aff] dark:text-[#a07cff] font-semibold">
                          {art.category}
                        </span>{' '}
                        · {art.date} · {art.published ? 'Publié' : 'Brouillon'}
                      </p>
                      <h4 className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9] mt-0.5 truncate">
                        {art.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openArticleEditor(art)}
                      className="px-3 py-1.5 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] text-xs font-semibold cursor-pointer"
                    >
                      Éditer
                    </button>
                    {confirmDeleteKey === `art-${art.id}` ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(art.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirmer ?
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKey(`art-${art.id}`)}
                        className="px-3 py-1.5 rounded-lg text-xs text-red-500 hover:bg-red-500/10 cursor-pointer"
                      >
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SERVICES (ready for adding the 5th service) */}
        {activeTab === 'services' && (
          <div className="space-y-5">
            <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">
                Chaque service créé ici génère automatiquement une carte sur l’Accueil, une section
                sur la page Services et une <strong>enveloppe dédiée</strong> dans Réalisations.
              </p>
              <button
                type="button"
                onClick={() => openServiceEditor()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-xs font-semibold shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Ajouter un service (ex. 5e service)
              </button>
            </div>

            {editingService && (
              <form
                onSubmit={handleSaveService}
                className="rounded-xl border border-[#6d4aff] dark:border-[#a07cff] bg-white dark:bg-[#13131f] p-6 space-y-4 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base">
                    {editingService.id ? 'Modifier le service' : 'Nouveau service'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-semibold mb-1">Titre du service *</label>
                    <input
                      required
                      value={editingService.title}
                      onChange={(e) =>
                        setEditingService({ ...editingService, title: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Ordre d’affichage</label>
                    <input
                      type="number"
                      min={1}
                      value={editingService.order}
                      onChange={(e) =>
                        setEditingService({ ...editingService, order: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Slug URL (auto si vide)</label>
                    <input
                      value={editingService.slug}
                      onChange={(e) =>
                        setEditingService({ ...editingService, slug: e.target.value })
                      }
                      placeholder="ex. consulting-ia"
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Icône</label>
                    <select
                      value={editingService.icon}
                      onChange={(e) =>
                        setEditingService({ ...editingService, icon: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    >
                      {SERVICE_ICONS.map((ic) => (
                        <option key={ic} value={ic}>
                          {ic}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingService.visible}
                        onChange={(e) =>
                          setEditingService({ ...editingService, visible: e.target.checked })
                        }
                      />
                      Visible sur le site public
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Description courte (carte Accueil) *</label>
                  <textarea
                    required
                    rows={2}
                    value={editingService.shortDesc}
                    onChange={(e) =>
                      setEditingService({ ...editingService, shortDesc: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Description détaillée (page Services)</label>
                  <textarea
                    rows={3}
                    value={editingService.fullDesc}
                    onChange={(e) =>
                      setEditingService({ ...editingService, fullDesc: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">Prestations incluses (1 par ligne)</label>
                    <textarea
                      rows={4}
                      value={serviceFeaturesText}
                      onChange={(e) => setServiceFeaturesText(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Technologies (séparées par virgule)</label>
                    <textarea
                      rows={4}
                      value={serviceTechText}
                      onChange={(e) => setServiceTechText(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="px-4 py-2 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] font-semibold cursor-pointer"
                  >
                    Enregistrer le service
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-mono-nums text-[#6d4aff] dark:text-[#a07cff]">
                      #{svc.order} · slug : {svc.slug} · {svc.visible ? 'Visible' : 'Masqué'}
                    </p>
                    <h4 className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9]">
                      {svc.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openServiceEditor(svc)}
                      className="px-3 py-1.5 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] text-xs font-semibold cursor-pointer"
                    >
                      Éditer
                    </button>
                    {confirmDeleteKey === `svc-${svc.id}` ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteService(svc.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirmer ?
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKey(`svc-${svc.id}`)}
                        className="px-3 py-1.5 rounded-lg text-xs text-red-500 hover:bg-red-500/10 cursor-pointer"
                      >
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: OFFERS */}
        {activeTab === 'offers' && (
          <div className="space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => openOfferEditor()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Ajouter une offre
              </button>
            </div>

            {editingOffer && (
              <form
                onSubmit={handleSaveOffer}
                className="rounded-xl border border-[#6d4aff] dark:border-[#a07cff] bg-white dark:bg-[#13131f] p-6 space-y-4 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base">
                    {editingOffer.id ? 'Modifier l’offre' : 'Nouvelle offre'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingOffer(null)}
                    className="cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">Catégorie</label>
                    <select
                      value={editingOffer.category}
                      onChange={(e) =>
                        setEditingOffer({
                          ...editingOffer,
                          category: e.target.value as OfferItem['category'],
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    >
                      <option value="web">Développement web</option>
                      <option value="app-seo">Applications Mobiles & SEO</option>
                      <option value="tunnel">Tunnels de vente</option>
                      <option value="design">Design + IA</option>
                      <option value="formations">Formations & Produits</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Niveau (ex. Starter, Pro)</label>
                    <input
                      required
                      value={editingOffer.tier}
                      onChange={(e) => setEditingOffer({ ...editingOffer, tier: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Titre de l’offre *</label>
                    <input
                      required
                      value={editingOffer.title}
                      onChange={(e) => setEditingOffer({ ...editingOffer, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Prix *</label>
                    <input
                      required
                      value={editingOffer.price}
                      onChange={(e) => setEditingOffer({ ...editingOffer, price: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Devise (ex. FCFA)</label>
                    <input
                      value={editingOffer.currency || ''}
                      onChange={(e) =>
                        setEditingOffer({ ...editingOffer, currency: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingOffer.popular)}
                        onChange={(e) =>
                          setEditingOffer({ ...editingOffer, popular: e.target.checked })
                        }
                      />
                      Offre recommandée
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Description *</label>
                  <input
                    required
                    value={editingOffer.description}
                    onChange={(e) =>
                      setEditingOffer({ ...editingOffer, description: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    Éléments inclus (+ inclus / - non inclus, 1 par ligne)
                  </label>
                  <textarea
                    rows={4}
                    value={offerFeaturesText}
                    onChange={(e) => setOfferFeaturesText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d]"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingOffer(null)}
                    className="px-4 py-2 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] font-semibold cursor-pointer"
                  >
                    Enregistrer l’offre
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {offers.map((off) => (
                <div
                  key={off.id}
                  className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#6d4aff] dark:text-[#a07cff]">
                      {off.category} · {off.tier}
                    </p>
                    <h4 className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9]">
                      {off.title} — {off.price} {off.currency}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openOfferEditor(off)}
                      className="px-3 py-1.5 rounded-lg border border-[#e0dbcf] dark:border-[#2a2a4a] text-xs font-semibold cursor-pointer"
                    >
                      Éditer
                    </button>
                    {confirmDeleteKey === `off-${off.id}` ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteOffer(off.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirmer ?
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKey(`off-${off.id}`)}
                        className="px-3 py-1.5 rounded-lg text-xs text-red-500 hover:bg-red-500/10 cursor-pointer"
                      >
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: NEWSLETTER */}
        {activeTab === 'newsletter' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">
                {subscribers.length} abonné{subscribers.length > 1 ? 's' : ''} enregistré
                {subscribers.length > 1 ? 's' : ''}
              </p>
              <button
                type="button"
                onClick={handleExportSubscribersCsv}
                disabled={subscribers.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-xs font-semibold disabled:opacity-50 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Exporter en CSV
              </button>
            </div>

            <div className="rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f6f4ef] dark:bg-[#0e0e1d] text-[#566070] dark:text-[#9aa7bd]">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Adresse e-mail</th>
                    <th className="px-5 py-3 font-semibold">Date d’inscription</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e0dbcf] dark:divide-[#2a2a4a]">
                  {subscribers.map((sub) => (
                    <tr key={sub.id}>
                      <td className="px-5 py-3 font-medium text-[#141a26] dark:text-[#f1f5f9] inline-flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        {sub.email}
                      </td>
                      <td className="px-5 py-3 font-mono-nums text-[#566070] dark:text-[#9aa7bd]">
                        {new Date(sub.createdAt).toLocaleString('fr-FR')}
                      </td>
                    </tr>
                  ))}
                  {subscribers.length === 0 && (
                    <tr>
                      <td
                        colSpan={2}
                        className="px-5 py-8 text-center text-[#566070] dark:text-[#9aa7bd]"
                      >
                        Aucun abonné inscrit pour le moment.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
