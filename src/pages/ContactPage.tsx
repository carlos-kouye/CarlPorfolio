import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { OWNER_PROFILE } from '../data/defaultData';
import { getUiCopy } from '../data/translations';
import { submitContactMessage } from '../lib/portfolioApi';
import type { ServiceItem } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';

interface ContactPageProps {
  services: ServiceItem[];
  preselectedService?: string;
  onNavigate?: (path: string) => void;
}

const BUDGET_OPTIONS = [
  'Moins de 50 000 FCFA',
  '50 000 – 150 000 FCFA',
  '150 000 – 300 000 FCFA',
  'Plus de 300 000 FCFA',
  'À définir ensemble',
];

export function ContactPage({
  services,
  preselectedService = '',
  onNavigate,
}: ContactPageProps) {
  const { lang } = useLanguage();
  const t = getUiCopy(lang);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [requestedService, setRequestedService] = useState(
    preselectedService || services[0]?.title || 'Développement web',
  );
  const [budget, setBudget] = useState('50 000 – 150 000 FCFA');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setRequestedService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg('Merci d’indiquer votre prénom et votre nom.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Merci de renseigner une adresse e-mail valide.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Votre message doit contenir au moins 10 caractères.');
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage({
        firstName,
        lastName,
        email,
        requestedService,
        budget,
        message,
      });
      setSubmitted(true);
      setFirstName('');
      setLastName('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorMsg('Une erreur est survenue lors de l’envoi. Vous pouvez aussi me contacter sur WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={t.pages.contact.eyebrow}
        titlePrefix={t.pages.contact.titleStart}
        titleAccent={t.pages.contact.titleAccent}
        subtitle={t.pages.contact.subtitle}
        breadcrumbLabel={t.pages.contact.breadcrumb}
        onNavigate={onNavigate}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#141a26] dark:text-[#f1f5f9]">
                  Message envoyé avec succès
                </h2>
                <p className="text-sm text-[#566070] dark:text-[#9aa7bd] max-w-md mx-auto">
                  Merci pour votre confiance ! Votre demande a bien été enregistrée. Je reviens vers
                  vous très rapidement par e-mail ou WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#6d4aff] dark:bg-[#a07cff] text-white dark:text-[#0a0a14] text-sm font-semibold cursor-pointer"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-first"
                      className="block text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9] mb-1.5"
                    >
                      Prénom *
                    </label>
                    <input
                      id="contact-first"
                      type="text"
                      required
                      maxLength={80}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Ex. Jean"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-last"
                      className="block text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9] mb-1.5"
                    >
                      Nom *
                    </label>
                    <input
                      id="contact-last"
                      type="text"
                      required
                      maxLength={80}
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Ex. Mensah"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9] mb-1.5"
                  >
                    Adresse e-mail *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9] mb-1.5"
                    >
                      Service souhaité
                    </label>
                    <select
                      id="contact-service"
                      value={requestedService}
                      onChange={(e) => setRequestedService(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      {preselectedService &&
                        !services.some((s) => s.title === preselectedService) && (
                          <option value={preselectedService}>{preselectedService}</option>
                        )}
                      <option value="Autre demande">Autre demande</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9] mb-1.5"
                    >
                      Budget estimé
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-semibold text-[#141a26] dark:text-[#f1f5f9]"
                    >
                      Décrivez votre projet *
                    </label>
                    <span className="text-xs font-mono-nums text-[#566070] dark:text-[#9aa7bd]">
                      {message.length} / 1200
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={1200}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Parlez-moi de votre activité, de vos objectifs et de vos délais souhaités..."
                    className="w-full px-4 py-3 rounded-xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-[#f6f4ef] dark:bg-[#0e0e1d] text-sm text-[#141a26] dark:text-[#f1f5f9] focus:outline-none focus:border-[#6d4aff] dark:focus:border-[#a07cff]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-600 dark:text-red-400">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#6d4aff] hover:bg-[#5b38f0] dark:bg-[#a07cff] dark:hover:bg-[#b294ff] text-white dark:text-[#0a0a14] font-semibold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#141a26] dark:text-[#f1f5f9]">
                Coordonnées directes
              </h2>

              <a
                href={`mailto:${OWNER_PROFILE.email}`}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#f6f4ef] dark:bg-[#0e0e1d] border border-[#e0dbcf] dark:border-[#2a2a4a] hover:border-[#6d4aff] dark:hover:border-[#a07cff] transition-colors"
              >
                <Mail className="w-5 h-5 text-[#6d4aff] dark:text-[#a07cff] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">E-mail professionnel</p>
                  <p className="text-sm font-semibold text-[#141a26] dark:text-[#f1f5f9]">
                    {OWNER_PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href={OWNER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#f6f4ef] dark:bg-[#0e0e1d] border border-[#e0dbcf] dark:border-[#2a2a4a] hover:border-[#16a34a] transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-[#16a34a] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">Discussion WhatsApp</p>
                  <p className="text-sm font-semibold font-mono-nums text-[#141a26] dark:text-[#f1f5f9]">
                    {OWNER_PROFILE.whatsappDisplay}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#f6f4ef] dark:bg-[#0e0e1d] border border-[#e0dbcf] dark:border-[#2a2a4a]">
                <MapPin className="w-5 h-5 text-[#6d4aff] dark:text-[#a07cff] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">Localisation</p>
                  <p className="text-sm font-semibold text-[#141a26] dark:text-[#f1f5f9]">
                    {OWNER_PROFILE.location} (interventions à distance & sur place)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#f6f4ef] dark:bg-[#0e0e1d] border border-[#e0dbcf] dark:border-[#2a2a4a]">
                <Clock className="w-5 h-5 text-[#6d4aff] dark:text-[#a07cff] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#566070] dark:text-[#9aa7bd]">Disponibilité</p>
                  <p className="text-sm font-semibold text-[#141a26] dark:text-[#f1f5f9]">
                    {OWNER_PROFILE.availability}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white dark:bg-[#13131f] p-6">
              <div className="flex items-center gap-2.5 mb-2">
                <ShieldCheck className="w-5 h-5 text-[#6d4aff] dark:text-[#a07cff]" />
                <h3 className="font-display font-bold text-base text-[#141a26] dark:text-[#f1f5f9]">
                  Premier échange sans engagement
                </h3>
              </div>
              <p className="text-sm text-[#566070] dark:text-[#9aa7bd]">
                Nous analysons votre besoin et définissons ensemble la solution la plus rentable
                avant tout engagement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
