import {
  Briefcase,
  Building2,
  ClipboardCheck,
  Code2,
  Compass,
  Globe,
  Landmark,
  Server,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Briefcase,
  Building2,
  Server,
  Globe,
  TrendingUp,
  Code2,
  Workflow,
  Landmark,
  ClipboardCheck,
  Compass,
};

export function ServiceIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] || Briefcase;
  return <Icon className={className} aria-hidden="true" />;
}
