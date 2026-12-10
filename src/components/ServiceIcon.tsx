import { Bot, Globe, Layers, MonitorCog, Rocket, ShieldCheck, Smartphone, WandSparkles } from 'lucide-react';

export function ServiceIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  switch (name) {
    case 'code':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="4" width="19" height="16" rx="3" />
          <path d="M2.5 8.5h19" />
          <path d="m9.5 12.5-2.2 2 2.2 2" />
          <path d="m14.5 12.5 2.2 2-2.2 2" />
          <path d="m12.8 11.8-1.6 5.4" />
        </svg>
      );
    case 'funnel':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M3 4.5h18l-6.8 7.6v4.6l-4.4 2.3v-6.9L3 4.5Z" />
          <circle cx="17.5" cy="17.5" r="4" />
          <path d="M17.5 15.6v3.8" />
          <path d="M18.6 16.4c-.3-.3-.7-.4-1.1-.4-.6 0-1 .3-1 .8 0 .5.4.7 1 .8.6.1 1.1.3 1.1.9 0 .5-.4.8-1.1.8-.4 0-.9-.1-1.1-.4" />
        </svg>
      );
    case 'sparkles':
      return <WandSparkles className={className} />;
    case 'wrench':
      return <MonitorCog className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'bot':
      return <Bot className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'rocket':
      return <Rocket className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    default:
      return <Layers className={className} />;
  }
}
