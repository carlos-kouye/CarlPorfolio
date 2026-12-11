import { useState } from 'react';
import {
  Code2,
  Cpu,
  Database,
  Filter,
  Globe,
  Layers,
  Network,
  Palette,
  Terminal,
} from 'lucide-react';

interface TechBadgeIconProps {
  iconUrl?: string;
  fallbackKey?: string;
  alt: string;
  className?: string;
}

export function TechBadgeIcon({
  iconUrl,
  fallbackKey,
  alt,
  className = 'w-5 h-5',
}: TechBadgeIconProps) {
  const [failed, setFailed] = useState(false);

  if (iconUrl && !failed) {
    return (
      <img
        src={iconUrl}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} object-contain shrink-0`}
      />
    );
  }

  switch (fallbackKey) {
    case 'funnel':
      return <Filter className={`${className} text-[#a07cff] shrink-0`} />;
    case 'network':
      return <Network className={`${className} text-[#5a9eff] shrink-0`} />;
    case 'database':
      return <Database className={`${className} text-[#f5b042] shrink-0`} />;
    case 'design':
      return <Palette className={`${className} text-[#a07cff] shrink-0`} />;
    case 'web':
      return <Globe className={`${className} text-[#5a9eff] shrink-0`} />;
    case 'system':
      return <Terminal className={`${className} text-[#f5b042] shrink-0`} />;
    case 'stack':
      return <Layers className={`${className} text-[#5a9eff] shrink-0`} />;
    case 'ai':
      return <Cpu className={`${className} text-[#f5b042] shrink-0`} />;
    default:
      return <Code2 className={`${className} text-[#6d4aff] dark:text-[#a07cff] shrink-0`} />;
  }
}
