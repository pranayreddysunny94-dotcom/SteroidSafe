import {
  Activity,
  AlertTriangle,
  BookOpenCheck,
  Brain,
  ClipboardList,
  Eye,
  GraduationCap,
  HeartPulse,
  MessageSquareText,
  Scale,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Activity,
  AlertTriangle,
  BookOpenCheck,
  Brain,
  ClipboardList,
  Eye,
  GraduationCap,
  HeartPulse,
  MessageSquareText,
  Scale,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
  Zap,
};

export default function IconRenderer({ name, size = 22, className = '' }) {
  const Icon = ICON_MAP[name] || Activity;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
