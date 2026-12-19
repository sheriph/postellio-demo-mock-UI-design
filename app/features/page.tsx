import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  FileBarChart2,
  Layers,
  MessageSquare,
  PenSquare,
  PlugZap,
  Check,
} from 'lucide-react';
import { MarketingShell } from '@/components/marketing/marketing-shell';

export const metadata: Metadata = {
  title: 'Features — Postellio',
  description:
    'Explore publishing, visual calendar, multi-brand workspaces, analytics, unified inbox, and reporting inside Postellio.',
};

const FEATURE_SECTIONS = [
  {
    icon: PenSquare,
    title: 'Publishing Composer',
    description:
      'Create tailored content without jumping between five native publishing tabs. Draft, preview, attach media, and save drafts cleanly inside your workspace.',
    points: [
      'Multi-platform selection with clear live previews',
      'Draft, scheduled, published, and needs-attention post states',
      'Direct handoff into your brand publishing calendar',
    ],
  },
  {
    icon: CalendarDays,
    title: 'Visual Content Calendar',
    description:
      'See the full rhythm of your campaigns at a glance and balance promotions, education, and community updates across every active channel.',
    points: [
      'Month, week, and day layout modes',
      'Platform and status filters to spot gaps quickly',
      'Reschedule posts smoothly as campaign priorities shift',
    ],
  },
  {
    icon: Layers,
    title: 'Multi-Brand Workspaces',
    description:
      'Purpose-built for social media managers, consultants, and agencies running separate client portfolios inside one Postellio account.',
    points: [
      'Isolated drafts, schedules, metrics, and messages per brand',
      'Fast brand switcher pinned inside the workspace navigation',
      'Brand profiles with handles, summaries, and connected channels',
    ],
  },
  {
    icon: BarChart3,
    title: 'Analytics & Performance',
    description:
      'Move past raw vanity numbers and track how publishing cadence translates into reach, engagement, and audience growth across platforms.',
    points: [
      'Cross-platform summary cards and trend comparisons',
      'Clear breakdowns highlighting top-performing channels',
      'Brand-scoped metrics that stay relevant to each client',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Unified Inbox',
    description:
      'Keep social conversations moving with a calm three-column layout that helps you review unread messages, resolve threads, and reply faster.',
    points: [
      'Filter conversations by unread, open, or resolved status',
      'Saved replies to keep responses consistent and quick',
      'Platform capability labels where messaging APIs apply',
    ],
  },
  {
    icon: FileBarChart2,
    title: 'Stakeholder Reports',
    description:
      'Turn weekly or monthly publishing activity into structured summaries you can share during client check-ins and internal reviews.',
    points: [
      'Clean report previews built from live workspace metrics',
      'Channel comparison charts paired with key post highlights',
      'Export modal workflow ready for stakeholder distribution',
    ],
  },
  {
    icon: PlugZap,
    title: 'Transparent Social Connections',
    description:
      'Every social network exposes different API permissions. Postellio surfaces connection health and supported capabilities clearly.',
    points: [
      'Supports Facebook, Instagram, TikTok, LinkedIn, and YouTube workflows',
      'Clear status indicators for connected, expired, or disconnected accounts',
      'Honest capability notes for publishing, analytics, and messaging',
    ],
  },
];

export default function FeaturesPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[#E4E8EF] bg-white py-16 sm:py-20 dark:border-[#20334D] dark:bg-[#0D1626]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
            Platform Features
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#142238] sm:text-5xl dark:text-white text-balance">
            Every workflow connected inside one workspace
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#526075] sm:text-lg dark:text-[#B5C4D8]">
            Postellio brings drafting, visual scheduling, multi-brand separation, analytics, messaging, and reporting together so teams stay organized every day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#FF6B61] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#F2584D]"
            >
              <span>Start Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex h-11 items-center rounded-lg border border-[#D8DFE9] bg-white px-5 text-sm font-semibold text-[#142238] transition-colors hover:bg-[#F7F8FA] dark:border-[#2C415F] dark:bg-[#142238] dark:text-[#E6EDF7] dark:hover:bg-[#20334D]"
            >
              Explore Workspace Preview
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {FEATURE_SECTIONS.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="grid gap-6 rounded-2xl border border-[#E4E8EF] bg-white p-7 md:grid-cols-12 md:items-start dark:border-[#263954] dark:bg-[#101C2F]"
              >
                <div className="md:col-span-6 space-y-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#142238] dark:text-white">
                    {feature.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                    {feature.description}
                  </p>
                </div>
                <ul className="md:col-span-6 space-y-2.5 md:pt-12">
                  {feature.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#2C3749] dark:text-[#DCE5F2]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B61]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </MarketingShell>
  );
}
