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
  OfferFeature,
  OfferItem,
  ProjectChallenge,
  ProjectItem,
  ProjectResult,
  ServiceItem,
  SiteVisitItem,
} from '../types/portfolio';
import { db, handleFirestoreError, OperationType } from './firebase';
import { isSupabaseEnabled, supabase } from './supabase';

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

async function compressImageFile(
  file: File,
): Promise<{ blob: Blob; contentType: string; ext: string; dataUrl: string }> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Veuillez sélectionner un fichier image valide (JPG, PNG, WebP...).');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Image trop volumineuse (15 Mo maximum).');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Impossible de lire ce fichier image.'));
      el.src = objectUrl;
    });

    const maxDim = 1280;
    const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Traitement image indisponible sur ce navigateur.');
    }
    ctx.drawImage(img, 0, 0, width, height);

    const contentType = 'image/jpeg';
    const ext = 'jpg';
    const dataUrl = canvas.toDataURL(contentType, 0.84);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Compression image échouée.'))),
        contentType,
        0.84,
      );
    });

    return { blob, contentType, ext, dataUrl };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function uploadPortfolioImage(
  file: File,
  folder: 'projects' | 'articles',
): Promise<string> {
  if (!isSupabaseEnabled || !supabase) {
    throw new Error(
      'L’import direct de photo fonctionne avec Supabase. En mode Firebase, utilisez une URL ou un choix rapide.',
    );
  }

  const { blob, contentType, ext, dataUrl } = await compressImageFile(file);
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const path = `${folder}/${safeName}`;

  const { error } = await supabase.storage
    .from('portfolio-media')
    .upload(path, blob, { contentType, upsert: true });

  if (!error) {
    const { data } = supabase.storage.from('portfolio-media').getPublicUrl(path);
    if (data?.publicUrl) {
      return data.publicUrl;
    }
  }

  // Fallback si le bucket portfolio-media n'est pas encore créé dans Supabase
  if (dataUrl.length <= 450000) {
    return dataUrl;
  }

  throw new Error(
    error?.message ||
      'Import impossible : exécutez supabase_setup.sql dans Supabase pour activer le stockage photo.',
  );
}

/* ==================== MAPPERS SUPABASE ==================== */

type Row = Record<string, unknown>;

function mapServiceRow(row: Row): ServiceItem {
  return {
    id: String(row.id ?? ''),
    order: Number(row.sort_order ?? 1),
    slug: String(row.slug ?? ''),
    title: String(row.title ?? ''),
    shortDesc: String(row.short_desc ?? ''),
    fullDesc: String(row.full_desc ?? ''),
    icon: String(row.icon ?? 'code'),
    features: Array.isArray(row.features) ? (row.features as string[]) : [],
    technologies: Array.isArray(row.technologies) ? (row.technologies as string[]) : [],
    visible: Boolean(row.visible ?? true),
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  };
}

const GALLERY_MARKER_RE = /\n*<!--gallery:(\[[\s\S]*?\])-->\s*$/;

function parseGalleryData(rawDescription: string, rawGalleryColumn: unknown): {
  cleanDescription: string;
  gallery: string[];
} {
  let cleanDescription = rawDescription;
  let fallbackUrls: string[] = [];

  const match = rawDescription.match(GALLERY_MARKER_RE);
  if (match) {
    cleanDescription = rawDescription.replace(GALLERY_MARKER_RE, '').trim();
    try {
      const parsed = JSON.parse(match[1]);
      if (Array.isArray(parsed)) {
        fallbackUrls = parsed.filter((u): u is string => typeof u === 'string' && u.trim().length > 0);
      }
    } catch {
      // ignore malformed fallback block
    }
  }

  const colUrls = Array.isArray(rawGalleryColumn)
    ? rawGalleryColumn.filter((u): u is string => typeof u === 'string' && u.trim().length > 0)
    : [];

  const merged = Array.from(new Set([...colUrls, ...fallbackUrls]));
  return { cleanDescription, gallery: merged };
}

function attachGalleryFallback(description: string, gallery: string[]): string {
  const clean = description.replace(GALLERY_MARKER_RE, '').trim();
  if (gallery.length === 0) return clean;
  return `${clean}\n\n<!--gallery:${JSON.stringify(gallery)}-->`;
}

function mapProjectRow(row: Row): ProjectItem {
  const { cleanDescription, gallery } = parseGalleryData(
    String(row.description ?? ''),
    row.gallery,
  );
  return {
    id: String(row.id ?? ''),
    serviceSlug: String(row.service_slug ?? ''),
    serviceLabel: String(row.service_label ?? ''),
    subCategory: row.sub_category ? String(row.sub_category) : '',
    title: String(row.title ?? ''),
    summary: String(row.summary ?? ''),
    description: cleanDescription,
    client: String(row.client ?? ''),
    date: String(row.date ?? '2025'),
    duration: String(row.duration ?? '7 jours'),
    technologies: Array.isArray(row.technologies) ? (row.technologies as string[]) : [],
    challenges: Array.isArray(row.challenges) ? (row.challenges as ProjectChallenge[]) : [],
    results: Array.isArray(row.results) ? (row.results as ProjectResult[]) : [],
    imageUrl: String(row.image_url ?? ''),
    gallery,
    liveUrl: row.live_url ? String(row.live_url) : '',
    featured: Boolean(row.featured ?? false),
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  };
}

function mapArticleRow(row: Row): ArticleItem {
  return {
    id: String(row.id ?? ''),
    title: String(row.title ?? ''),
    category: String(row.category ?? ''),
    excerpt: String(row.excerpt ?? ''),
    content: String(row.content ?? ''),
    date: String(row.date ?? ''),
    readTime: String(row.read_time ?? '5 min'),
    imageUrl: String(row.image_url ?? ''),
    featured: Boolean(row.featured ?? false),
    published: Boolean(row.published ?? true),
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  };
}

function mapOfferRow(row: Row): OfferItem {
  return {
    id: String(row.id ?? ''),
    category: (row.category as OfferItem['category']) ?? 'web',
    tier: String(row.tier ?? ''),
    title: String(row.title ?? ''),
    price: String(row.price ?? ''),
    currency: row.currency ? String(row.currency) : '',
    description: String(row.description ?? ''),
    features: Array.isArray(row.features) ? (row.features as OfferFeature[]) : [],
    popular: Boolean(row.popular ?? false),
    order: Number(row.sort_order ?? 1),
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  };
}

function mapMessageRow(row: Row): ContactMessageItem {
  return {
    id: String(row.id ?? ''),
    firstName: String(row.first_name ?? ''),
    lastName: String(row.last_name ?? ''),
    email: String(row.email ?? ''),
    requestedService: String(row.requested_service ?? 'Non précisé'),
    budget: String(row.budget ?? 'À discuter'),
    message: String(row.message ?? ''),
    status: (row.status as MessageStatus) ?? 'nouveau',
    adminNote: String(row.admin_note ?? ''),
    createdAt: formatTimestamp(row.created_at),
  };
}

function mapVisitRow(row: Row): SiteVisitItem {
  return {
    id: String(row.id ?? ''),
    path: String(row.path ?? '/'),
    dateKey: String(row.date_key ?? ''),
    device: (row.device as 'desktop' | 'mobile' | 'tablet') ?? 'desktop',
    referrer: String(row.referrer ?? 'Accès direct'),
    sessionId: String(row.session_id ?? ''),
    createdAt: formatTimestamp(row.created_at),
  };
}

/* ==================== LECTURES PUBLIQUES ==================== */

export async function fetchPublicServices(): Promise<ServiceItem[]> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('visible', true)
      .order('sort_order', { ascending: true })
      .limit(30);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) return DEFAULT_SERVICES;
    return (data as Row[]).map(mapServiceRow);
  }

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
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase.from('projects').select('*').limit(60);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) return DEFAULT_PROJECTS;
    return (data as Row[]).map(mapProjectRow);
  }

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
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('published', true)
      .limit(40);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) return DEFAULT_ARTICLES;
    return (data as Row[]).map(mapArticleRow);
  }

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
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('offers')
      .select('*')
      .order('sort_order', { ascending: true })
      .limit(40);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) return DEFAULT_OFFERS;
    return (data as Row[]).map(mapOfferRow);
  }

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
  const docId = makeSafeId('msg');
  const firstName = payload.firstName.trim().slice(0, 80);
  const lastName = payload.lastName.trim().slice(0, 80);
  const email = payload.email.trim().slice(0, 150);
  const requestedService = (payload.requestedService || 'Non précisé').slice(0, 80);
  const budget = (payload.budget || 'À discuter').slice(0, 80);
  const message = payload.message.trim().slice(0, 1200);

  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('contact_messages').insert({
      id: docId,
      first_name: firstName,
      last_name: lastName,
      email,
      requested_service: requestedService,
      budget,
      message,
      status: 'nouveau',
      admin_note: '',
    });
    if (error) throw new Error(error.message);
  } else {
    const path = 'contact_messages';
    try {
      await setDoc(doc(db, path, docId), {
        firstName,
        lastName,
        email,
        requestedService,
        budget,
        message,
        status: 'nouveau',
        adminNote: '',
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `${path}/${docId}`);
    }
  }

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
          from_name: `${firstName} ${lastName}`,
          from_email: email,
          service: requestedService,
          budget,
          message,
        },
      }),
    }).catch(() => {});
  }

  return docId;
}

export async function subscribeNewsletter(email: string): Promise<void> {
  const docId = makeSafeId('sub');
  const cleanEmail = email.trim().toLowerCase().slice(0, 150);

  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('newsletter_subscribers').insert({
      id: docId,
      email: cleanEmail,
    });
    if (error) throw new Error(error.message);
    return;
  }

  const path = 'newsletter_subscribers';
  try {
    await setDoc(doc(db, path, docId), {
      email: cleanEmail,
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
    if (isSupabaseEnabled && supabase) {
      await supabase.from('site_visits').insert({
        id: docId,
        path: normalizedPath,
        date_key: dateKey,
        device: detectDevice(),
        referrer,
        session_id: sessionId.slice(0, 80),
      });
      return;
    }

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
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('sort_order', { ascending: true })
      .limit(50);
    if (error) throw new Error(error.message);
    return ((data as Row[]) || []).map(mapServiceRow);
  }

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

export async function fetchAdminProjects(): Promise<ProjectItem[]> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase.from('projects').select('*').limit(60);
    if (error) throw new Error(error.message);
    return ((data as Row[]) || []).map(mapProjectRow);
  }

  const path = 'projects';
  try {
    const snap = await getDocs(query(collection(db, path), limit(60)));
    if (snap.empty) return [];
    return snap.docs.map((d) => ({ ...(d.data() as Omit<ProjectItem, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAdminOffers(): Promise<OfferItem[]> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('offers')
      .select('*')
      .order('sort_order', { ascending: true })
      .limit(40);
    if (error) throw new Error(error.message);
    return ((data as Row[]) || []).map(mapOfferRow);
  }

  const path = 'offers';
  try {
    const snap = await getDocs(query(collection(db, path), limit(40)));
    if (snap.empty) return [];
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<OfferItem, 'id'>), id: d.id }))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAdminArticles(): Promise<ArticleItem[]> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase.from('articles').select('*').limit(50);
    if (error) throw new Error(error.message);
    return ((data as Row[]) || []).map(mapArticleRow);
  }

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
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) throw new Error(error.message);
    return ((data as Row[]) || []).map(mapMessageRow);
  }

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
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase
      .from('contact_messages')
      .update({
        status,
        admin_note: adminNote.slice(0, 500),
      })
      .eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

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
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('contact_messages').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  const path = `contact_messages/${id}`;
  try {
    await deleteDoc(doc(db, 'contact_messages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAdminVisits(): Promise<SiteVisitItem[]> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('site_visits')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(300);
    if (error) throw new Error(error.message);
    return ((data as Row[]) || []).map(mapVisitRow);
  }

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
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return ((data as Row[]) || []).map((row) => ({
      id: String(row.id ?? ''),
      email: String(row.email ?? ''),
      createdAt: formatTimestamp(row.created_at),
    }));
  }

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
  const slug = item.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 64);
  const title = item.title.trim().slice(0, 120);
  const shortDesc = item.shortDesc.trim().slice(0, 300);
  const fullDesc = (item.fullDesc || item.shortDesc).trim().slice(0, 2000);
  const icon = (item.icon || 'code').slice(0, 40);
  const features = item.features.slice(0, 20);
  const technologies = item.technologies.slice(0, 20);
  const visible = Boolean(item.visible);
  const order = Number(item.order) || 1;

  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('services').upsert(
      {
        id,
        sort_order: order,
        slug,
        title,
        short_desc: shortDesc,
        full_desc: fullDesc,
        icon,
        features,
        technologies,
        visible,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );
    if (error) throw new Error(error.message);
    return;
  }

  const path = `services/${id}`;
  try {
    await setDoc(doc(db, 'services', id), {
      order,
      slug,
      title,
      shortDesc,
      fullDesc,
      icon,
      features,
      technologies,
      visible,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteServiceItem(id: string): Promise<void> {
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `services/${id}`);
  }
}

export async function saveProjectItem(item: ProjectItem): Promise<void> {
  const id = (item.id || makeSafeId('proj')).replace(/[^a-zA-Z0-9_-]/g, '');
  const serviceSlug = item.serviceSlug.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 64);
  const serviceLabel = item.serviceLabel.trim().slice(0, 80);
  const subCategory = (item.subCategory || '').trim().slice(0, 80);
  const title = item.title.trim().slice(0, 140);
  const summary = item.summary.trim().slice(0, 320);
  const description = (item.description || item.summary).trim().slice(0, 4000);
  const client = (item.client || 'Client confidentiel').trim().slice(0, 120);
  const date = (item.date || '2025').trim().slice(0, 40);
  const duration = (item.duration || '7 jours').trim().slice(0, 40);
  const technologies = item.technologies.slice(0, 15);
  const challenges = item.challenges.slice(0, 10);
  const results = item.results.slice(0, 10);
  const rawImageUrl = (item.imageUrl || '').trim();
  const imageUrlSupabase = rawImageUrl.slice(0, 500000);
  const imageUrlFirestore = rawImageUrl.slice(0, 500);
  const galleryClean = Array.isArray(item.gallery)
    ? Array.from(
        new Set(
          item.gallery
            .map((u) => u.trim())
            .filter((u) => u.length > 0 && u.length <= 500000),
        ),
      ).slice(0, 12)
    : [];
  const liveUrl = (item.liveUrl || '').trim().slice(0, 500);
  const featured = Boolean(item.featured);

  if (isSupabaseEnabled && supabase) {
    const baseRow = {
      id,
      service_slug: serviceSlug,
      service_label: serviceLabel,
      sub_category: subCategory,
      title,
      summary,
      description,
      client,
      date,
      duration,
      technologies,
      challenges,
      results,
      image_url: imageUrlSupabase,
      live_url: liveUrl,
      featured,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from('projects')
      .upsert({ ...baseRow, gallery: galleryClean }, { onConflict: 'id' });

    if (error) {
      if (error.message.toLowerCase().includes('gallery')) {
        const { error: fallbackError } = await supabase
          .from('projects')
          .upsert(
            { ...baseRow, description: attachGalleryFallback(description, galleryClean) },
            { onConflict: 'id' },
          );
        if (fallbackError) throw new Error(fallbackError.message);
        return;
      }
      throw new Error(error.message);
    }
    return;
  }

  const path = `projects/${id}`;
  try {
    await setDoc(doc(db, 'projects', id), {
      serviceSlug,
      serviceLabel,
      subCategory,
      title,
      summary,
      description,
      client,
      date,
      duration,
      technologies,
      challenges,
      results,
      imageUrl: imageUrlFirestore,
      gallery: galleryClean.filter((u) => u.length <= 1200),
      liveUrl,
      featured,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteProjectItem(id: string): Promise<void> {
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
  }
}

export async function saveArticleItem(item: ArticleItem): Promise<void> {
  const id = (item.id || makeSafeId('art')).replace(/[^a-zA-Z0-9_-]/g, '');
  const title = item.title.trim().slice(0, 180);
  const category = item.category.trim().slice(0, 60);
  const excerpt = item.excerpt.trim().slice(0, 400);
  const content = item.content.trim().slice(0, 20000);
  const date = (item.date || 'Aujourd’hui').trim().slice(0, 40);
  const readTime = (item.readTime || '5 min').trim().slice(0, 30);
  const rawImageUrl = (item.imageUrl || '').trim();
  const imageUrlSupabase = rawImageUrl.slice(0, 500000);
  const imageUrlFirestore = rawImageUrl.slice(0, 500);
  const featured = Boolean(item.featured);
  const published = Boolean(item.published);

  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('articles').upsert(
      {
        id,
        title,
        category,
        excerpt,
        content,
        date,
        read_time: readTime,
        image_url: imageUrlSupabase,
        featured,
        published,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );
    if (error) throw new Error(error.message);
    return;
  }

  const path = `articles/${id}`;
  try {
    await setDoc(doc(db, 'articles', id), {
      title,
      category,
      excerpt,
      content,
      date,
      readTime,
      imageUrl: imageUrlFirestore,
      featured,
      published,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteArticleItem(id: string): Promise<void> {
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('articles').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `articles/${id}`);
  }
}

export async function saveOfferItem(item: OfferItem): Promise<void> {
  const id = (item.id || makeSafeId('off')).replace(/[^a-zA-Z0-9_-]/g, '');
  const category = item.category;
  const tier = item.tier.trim().slice(0, 40);
  const title = item.title.trim().slice(0, 100);
  const price = item.price.trim().slice(0, 40);
  const currency = (item.currency || '').trim().slice(0, 20);
  const description = item.description.trim().slice(0, 300);
  const features = item.features.slice(0, 20);
  const popular = Boolean(item.popular);
  const order = Number(item.order) || 1;

  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('offers').upsert(
      {
        id,
        category,
        tier,
        title,
        price,
        currency,
        description,
        features,
        popular,
        sort_order: order,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );
    if (error) throw new Error(error.message);
    return;
  }

  const path = `offers/${id}`;
  try {
    await setDoc(doc(db, 'offers', id), {
      category,
      tier,
      title,
      price,
      currency,
      description,
      features,
      popular,
      order,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteOfferItem(id: string): Promise<void> {
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from('offers').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  try {
    await deleteDoc(doc(db, 'offers', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `offers/${id}`);
  }
}

export async function seedMissingCatalogDefaults(missing: {
  services: boolean;
  projects: boolean;
  articles: boolean;
  offers: boolean;
}): Promise<void> {
  if (isSupabaseEnabled && supabase) {
    const nowIso = new Date().toISOString();

    if (missing.services) {
      await supabase.from('services').delete().eq('id', 'svc-ia-auto');
      const { error } = await supabase.from('services').upsert(
        DEFAULT_SERVICES.map((s) => ({
          id: s.id,
          sort_order: s.order,
          slug: s.slug,
          title: s.title,
          short_desc: s.shortDesc,
          full_desc: s.fullDesc,
          icon: s.icon,
          features: s.features,
          technologies: s.technologies,
          visible: s.visible,
          updated_at: nowIso,
        })),
        { onConflict: 'id' },
      );
      if (error) throw new Error(error.message);
    }

    if (missing.projects) {
      await supabase.from('projects').delete().eq('id', 'proj-ia-auto');
      const projectRows = DEFAULT_PROJECTS.map((p) => ({
        id: p.id,
        service_slug: p.serviceSlug,
        service_label: p.serviceLabel,
        sub_category: p.subCategory || '',
        title: p.title,
        summary: p.summary,
        description: p.description,
        client: p.client,
        date: p.date,
        duration: p.duration,
        technologies: p.technologies,
        challenges: p.challenges,
        results: p.results,
        image_url: p.imageUrl,
        gallery: p.gallery || [],
        live_url: p.liveUrl || '',
        featured: Boolean(p.featured),
        updated_at: nowIso,
      }));
      const { error } = await supabase.from('projects').upsert(projectRows, { onConflict: 'id' });
      if (error) {
        if (error.message.toLowerCase().includes('gallery')) {
          const { error: fallbackErr } = await supabase.from('projects').upsert(
            DEFAULT_PROJECTS.map((p) => ({
              id: p.id,
              service_slug: p.serviceSlug,
              service_label: p.serviceLabel,
              sub_category: p.subCategory || '',
              title: p.title,
              summary: p.summary,
              description: attachGalleryFallback(p.description, p.gallery || []),
              client: p.client,
              date: p.date,
              duration: p.duration,
              technologies: p.technologies,
              challenges: p.challenges,
              results: p.results,
              image_url: p.imageUrl,
              live_url: p.liveUrl || '',
              featured: Boolean(p.featured),
              updated_at: nowIso,
            })),
            { onConflict: 'id' },
          );
          if (fallbackErr) throw new Error(fallbackErr.message);
        } else {
          throw new Error(error.message);
        }
      }
    }

    if (missing.articles) {
      const { error } = await supabase.from('articles').upsert(
        DEFAULT_ARTICLES.map((a) => ({
          id: a.id,
          title: a.title,
          category: a.category,
          excerpt: a.excerpt,
          content: a.content,
          date: a.date,
          read_time: a.readTime,
          image_url: a.imageUrl,
          featured: Boolean(a.featured),
          published: Boolean(a.published),
          updated_at: nowIso,
        })),
        { onConflict: 'id' },
      );
      if (error) throw new Error(error.message);
    }

    if (missing.offers) {
      const { error } = await supabase.from('offers').upsert(
        DEFAULT_OFFERS.map((o) => ({
          id: o.id,
          category: o.category,
          tier: o.tier,
          title: o.title,
          price: o.price,
          currency: o.currency || '',
          description: o.description,
          features: o.features,
          popular: Boolean(o.popular),
          sort_order: o.order,
          updated_at: nowIso,
        })),
        { onConflict: 'id' },
      );
      if (error) throw new Error(error.message);
    }
    return;
  }

  try {
    const batch = writeBatch(db);
    if (missing.services) {
      batch.delete(doc(db, 'services', 'svc-ia-auto'));
      DEFAULT_SERVICES.forEach((s) => {
        batch.set(doc(db, 'services', s.id), { ...s, updatedAt: serverTimestamp() });
      });
    }
    if (missing.projects) {
      batch.delete(doc(db, 'projects', 'proj-ia-auto'));
      DEFAULT_PROJECTS.forEach((p) => {
        batch.set(doc(db, 'projects', p.id), { ...p, updatedAt: serverTimestamp() });
      });
    }
    if (missing.articles) {
      DEFAULT_ARTICLES.forEach((a) => {
        batch.set(doc(db, 'articles', a.id), { ...a, updatedAt: serverTimestamp() });
      });
    }
    if (missing.offers) {
      DEFAULT_OFFERS.forEach((o) => {
        batch.set(doc(db, 'offers', o.id), { ...o, updatedAt: serverTimestamp() });
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}

export async function seedInitialPortfolioData(): Promise<void> {
  await seedMissingCatalogDefaults({
    services: true,
    projects: true,
    articles: true,
    offers: true,
  });
}
