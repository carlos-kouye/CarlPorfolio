import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_ARTICLES,
  DEFAULT_OFFERS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
} from '../data/defaultData';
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
import { db, handleFirestoreError, OperationType } from './firebase';

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

function formatTimestamp(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toISOString();
  }
  if (typeof ts === 'string') return ts;
  return new Date().toISOString();
}

function getSessionId(): string {
  try {
    const existing = sessionStorage.getItem('ck_visit_session');
    if (existing && existing.length >= 4) return existing;
    const created = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem('ck_visit_session', created);
    return created;
  } catch {
    return `sess_${Date.now()}`;
  }
}

function detectDevice(): 'desktop' | 'mobile' | 'tablet' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

/* ==================== LECTURES PUBLIQUES ==================== */

export async function fetchPublicServices(): Promise<ServiceItem[]> {
  const path = 'services';
  try {
    const q = query(collection(db, path), where('visible', '==', true), limit(30));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_SERVICES;
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<ServiceItem, 'id'>), id: d.id }))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublicProjects(): Promise<ProjectItem[]> {
  const path = 'projects';
  try {
    const q = query(collection(db, path), limit(60));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_PROJECTS;
    return snap.docs.map((d) => ({ ...(d.data() as Omit<ProjectItem, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublicArticles(): Promise<ArticleItem[]> {
  const path = 'articles';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(40));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_ARTICLES;
    return snap.docs.map((d) => ({ ...(d.data() as Omit<ArticleItem, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublicOffers(): Promise<OfferItem[]> {
  const path = 'offers';
  try {
    const q = query(collection(db, path), limit(40));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_OFFERS;
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<OfferItem, 'id'>), id: d.id }))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

/* ==================== ÉCRITURES PUBLIQUES ==================== */

export async function submitContactMessage(payload: {
  firstName: string;
  lastName: string;
  email: string;
  requestedService: string;
  budget: string;
  message: string;
}): Promise<string> {
  const path = 'contact_messages';
  const docId = makeSafeId('msg');
  try {
    await setDoc(doc(db, path, docId), {
      firstName: payload.firstName.trim().slice(0, 80),
      lastName: payload.lastName.trim().slice(0, 80),
      email: payload.email.trim().slice(0, 150),
      requestedService: (payload.requestedService || 'Non précisé').slice(0, 80),
      budget: (payload.budget || 'À discuter').slice(0, 80),
      message: payload.message.trim().slice(0, 1200),
      status: 'nouveau',
      adminNote: '',
      createdAt: serverTimestamp(),
    });

    // Optional EmailJS alert if user configures VITE_EMAILJS_* env vars on Vercel
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    if (publicKey && serviceId && templateId) {
      fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: `${payload.firstName} ${payload.lastName}`,
            from_email: payload.email,
            service: payload.requestedService,
            budget: payload.budget,
            message: payload.message,
          },
        }),
      }).catch(() => {});
    }

    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${path}/${docId}`);
  }
}

export async function subscribeNewsletter(email: string): Promise<void> {
  const path = 'newsletter_subscribers';
  const docId = makeSafeId('sub');
  try {
    await setDoc(doc(db, path, docId), {
      email: email.trim().toLowerCase().slice(0, 150),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${path}/${docId}`);
  }
}

export async function trackSiteVisit(routePath: string): Promise<void> {
  if (routePath.startsWith('/admin')) return;
  const normalizedPath = (routePath || '/').slice(0, 120);
  const sessionId = getSessionId();
  const dedupKey = `ck_seen_${normalizedPath}`;

  try {
    if (sessionStorage.getItem(dedupKey)) return;
    sessionStorage.setItem(dedupKey, '1');
  } catch {
    // ignore storage restriction
  }

  const now = new Date();
  const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate(),
  ).padStart(2, '0')}`;
  const referrer =
    typeof document !== 'undefined' && document.referrer
      ? document.referrer.slice(0, 200)
      : 'Accès direct';
  const docId = makeSafeId('vis');

  try {
    await setDoc(doc(db, 'site_visits', docId), {
      path: normalizedPath,
      dateKey,
      device: detectDevice(),
      referrer,
      sessionId: sessionId.slice(0, 80),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Analytics tracking never disrupts visitor UX
  }
}

/* ==================== LECTURES & ÉCRITURES ADMIN ==================== */

export async function fetchAdminServices(): Promise<ServiceItem[]> {
  const path = 'services';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    if (snap.empty) return [];
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<ServiceItem, 'id'>), id: d.id }))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAdminArticles(): Promise<ArticleItem[]> {
  const path = 'articles';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    if (snap.empty) return [];
    return snap.docs.map((d) => ({ ...(d.data() as Omit<ArticleItem, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAdminMessages(): Promise<ContactMessageItem[]> {
  const path = 'contact_messages';
  try {
    const snap = await getDocs(
      query(collection(db, path), orderBy('createdAt', 'desc'), limit(100)),
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        firstName: String(data.firstName ?? ''),
        lastName: String(data.lastName ?? ''),
        email: String(data.email ?? ''),
        requestedService: String(data.requestedService ?? 'Non précisé'),
        budget: String(data.budget ?? 'À discuter'),
        message: String(data.message ?? ''),
        status: (data.status as MessageStatus) ?? 'nouveau',
        adminNote: String(data.adminNote ?? ''),
        createdAt: formatTimestamp(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContactMessageStatus(
  id: string,
  status: MessageStatus,
  adminNote: string,
): Promise<void> {
  const path = `contact_messages/${id}`;
  try {
    await updateDoc(doc(db, 'contact_messages', id), {
      status,
      adminNote: adminNote.slice(0, 500),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactMessage(id: string): Promise<void> {
  const path = `contact_messages/${id}`;
  try {
    await deleteDoc(doc(db, 'contact_messages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAdminVisits(): Promise<SiteVisitItem[]> {
  const path = 'site_visits';
  try {
    const snap = await getDocs(
      query(collection(db, path), orderBy('createdAt', 'desc'), limit(300)),
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        path: String(data.path ?? '/'),
        dateKey: String(data.dateKey ?? ''),
        device: (data.device as 'desktop' | 'mobile' | 'tablet') ?? 'desktop',
        referrer: String(data.referrer ?? 'Accès direct'),
        sessionId: String(data.sessionId ?? ''),
        createdAt: formatTimestamp(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchNewsletterSubscribers(): Promise<NewsletterSubscriberItem[]> {
  const path = 'newsletter_subscribers';
  try {
    const snap = await getDocs(
      query(collection(db, path), orderBy('createdAt', 'desc'), limit(200)),
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        email: String(data.email ?? ''),
        createdAt: formatTimestamp(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveServiceItem(item: ServiceItem): Promise<void> {
  const id = (item.id || makeSafeId('svc')).replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `services/${id}`;
  try {
    await setDoc(doc(db, 'services', id), {
      order: Number(item.order) || 1,
      slug: item.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 64),
      title: item.title.trim().slice(0, 120),
      shortDesc: item.shortDesc.trim().slice(0, 300),
      fullDesc: (item.fullDesc || item.shortDesc).trim().slice(0, 2000),
      icon: (item.icon || 'code').slice(0, 40),
      features: item.features.slice(0, 20),
      technologies: item.technologies.slice(0, 20),
      visible: Boolean(item.visible),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteServiceItem(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `services/${id}`);
  }
}

export async function saveProjectItem(item: ProjectItem): Promise<void> {
  const id = (item.id || makeSafeId('proj')).replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `projects/${id}`;
  try {
    await setDoc(doc(db, 'projects', id), {
      serviceSlug: item.serviceSlug.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 64),
      serviceLabel: item.serviceLabel.trim().slice(0, 80),
      subCategory: (item.subCategory || '').trim().slice(0, 80),
      title: item.title.trim().slice(0, 140),
      summary: item.summary.trim().slice(0, 320),
      description: (item.description || item.summary).trim().slice(0, 4000),
      client: (item.client || 'Client confidentiel').trim().slice(0, 120),
      date: (item.date || '2025').trim().slice(0, 40),
      duration: (item.duration || '7 jours').trim().slice(0, 40),
      technologies: item.technologies.slice(0, 15),
      challenges: item.challenges.slice(0, 10),
      results: item.results.slice(0, 10),
      imageUrl: (item.imageUrl || '').trim().slice(0, 500),
      liveUrl: (item.liveUrl || '').trim().slice(0, 500),
      featured: Boolean(item.featured),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteProjectItem(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
  }
}

export async function saveArticleItem(item: ArticleItem): Promise<void> {
  const id = (item.id || makeSafeId('art')).replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `articles/${id}`;
  try {
    await setDoc(doc(db, 'articles', id), {
      title: item.title.trim().slice(0, 180),
      category: item.category.trim().slice(0, 60),
      excerpt: item.excerpt.trim().slice(0, 400),
      content: item.content.trim().slice(0, 20000),
      date: (item.date || 'Aujourd’hui').trim().slice(0, 40),
      readTime: (item.readTime || '5 min').trim().slice(0, 30),
      imageUrl: (item.imageUrl || '').trim().slice(0, 500),
      featured: Boolean(item.featured),
      published: Boolean(item.published),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteArticleItem(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `articles/${id}`);
  }
}

export async function saveOfferItem(item: OfferItem): Promise<void> {
  const id = (item.id || makeSafeId('off')).replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `offers/${id}`;
  try {
    await setDoc(doc(db, 'offers', id), {
      category: item.category,
      tier: item.tier.trim().slice(0, 40),
      title: item.title.trim().slice(0, 100),
      price: item.price.trim().slice(0, 40),
      currency: (item.currency || '').trim().slice(0, 20),
      description: item.description.trim().slice(0, 300),
      features: item.features.slice(0, 20),
      popular: Boolean(item.popular),
      order: Number(item.order) || 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteOfferItem(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'offers', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `offers/${id}`);
  }
}

export async function seedInitialPortfolioData(): Promise<void> {
  try {
    const batch = writeBatch(db);
    DEFAULT_SERVICES.forEach((s) => {
      batch.set(doc(db, 'services', s.id), { ...s, updatedAt: serverTimestamp() });
    });
    DEFAULT_PROJECTS.forEach((p) => {
      batch.set(doc(db, 'projects', p.id), { ...p, updatedAt: serverTimestamp() });
    });
    DEFAULT_ARTICLES.forEach((a) => {
      batch.set(doc(db, 'articles', a.id), { ...a, updatedAt: serverTimestamp() });
    });
    DEFAULT_OFFERS.forEach((o) => {
      batch.set(doc(db, 'offers', o.id), { ...o, updatedAt: serverTimestamp() });
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}
