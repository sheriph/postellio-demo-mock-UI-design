import type { ComponentType } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  SquarePen,
  BarChart3,
  Inbox,
  FileBarChart2,
  Share2,
  Layers,
  Settings,
  CreditCard,
  HelpCircle,
  Sparkles,
  Link2,
  Hash,
  Radar,
  TrendingUp,
  Workflow,
} from 'lucide-react';

export interface NavItemConfig {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  comingSoon?: boolean;
  badgeCountKey?: 'inbox';
}

export const PRIMARY_NAV: NavItemConfig[] = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Calendar', href: '/calendar', icon: CalendarDays },
  { label: 'Publishing', href: '/publishing', icon: SquarePen },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
  { label: 'Inbox', href: '/inbox', icon: Inbox, badgeCountKey: 'inbox' },
  { label: 'Reports', href: '/reports', icon: FileBarChart2 },
];

export const BRAND_NAV: NavItemConfig[] = [
  { label: 'Social Accounts', href: '/social-accounts', icon: Share2 },
  { label: 'Brands', href: '/brands', icon: Layers },
];

export const ACCOUNT_NAV: NavItemConfig[] = [
  { label: 'Settings', href: '/settings', icon: Settings },
  { label: 'Billing & Subscription', href: '/billing', icon: CreditCard },
  { label: 'Help & Support', href: '/help', icon: HelpCircle },
];

export const COMING_SOON_NAV: NavItemConfig[] = [
  { label: 'AI Content Assistant', href: '/coming-soon/ai-content-assistant', icon: Sparkles, comingSoon: true },
  { label: 'SmartLinks', href: '/coming-soon/smartlinks', icon: Link2, comingSoon: true },
  { label: 'Hashtag Tracker', href: '/coming-soon/hashtag-tracker', icon: Hash, comingSoon: true },
  { label: 'Competitor Analysis', href: '/coming-soon/competitor-analysis', icon: Radar, comingSoon: true },
  { label: 'Advanced Analytics', href: '/coming-soon/advanced-analytics', icon: TrendingUp, comingSoon: true },
  { label: 'Advanced Automation', href: '/coming-soon/advanced-automation', icon: Workflow, comingSoon: true },
];

export function getPageMetaFromPath(pathname: string): { section: string; title: string } {
  if (pathname === '/' || pathname === '/dashboard') return { section: 'Workspace', title: 'Overview' };
  const all = [...PRIMARY_NAV, ...BRAND_NAV, ...ACCOUNT_NAV, ...COMING_SOON_NAV];
  const exact = all.find((item) => item.href === pathname);
  if (exact) {
    if (COMING_SOON_NAV.includes(exact)) return { section: 'Planned Modules', title: exact.label };
    if (BRAND_NAV.includes(exact)) return { section: 'Brand Management', title: exact.label };
    if (ACCOUNT_NAV.includes(exact)) return { section: 'Account', title: exact.label };
    return { section: 'Workspace', title: exact.label };
  }
  return { section: 'Workspace', title: 'Overview' };
}
