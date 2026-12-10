import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { OWNER_PROFILE } from '../data/defaultData';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Remonter en haut de la page"
          title="Haut de page"
          className="fixed bottom-4 left-4 z-30 w-10 h-10 rounded-full border border-[#e0dbcf] dark:border-[#2a2a4a] bg-white/95 dark:bg-[#181832]/95 text-[#141a26] dark:text-[#f1f5f9] shadow-sm hover:border-[#6d4aff] dark:hover:border-[#a07cff] flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        href={OWNER_PROFILE.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 h-10 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-semibold shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
