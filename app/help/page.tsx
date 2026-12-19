import Link from 'next/link';
import { BookOpen, CalendarClock, LifeBuoy, Mail, MessageSquare } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, PageHeader } from '@/components/shared/ui-primitives';

const HELP_TOPICS = [
  {
    icon: BookOpen,
    title: 'Getting started with multiple brands',
    description: 'Learn how to switch workspaces, keep brand voices separated, and organize team drafts cleanly.',
  },
  {
    icon: CalendarClock,
    title: 'Scheduling in Africa/Lagos timezone',
    description: 'Tips for setting recurring publishing windows aligned to local audience peak hours.',
  },
  {
    icon: MessageSquare,
    title: 'Understanding platform inbox limits',
    description: 'See which channels support unified direct messages and how permissions differ by network.',
  },
];

export default function HelpPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Support Center"
          title="Help & Support"
          description="Guides and onboarding assistance for Postellio customers and agency teams."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HELP_TOPICS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-5 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#F0F3F7] text-[#142238] dark:bg-[#20334D] dark:text-[#FF857D] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                  {item.title}
                </h2>
                <p className="text-sm text-[#5F6B7E] dark:text-[#B5C4D8] leading-relaxed">{item.description}</p>
              </Card>
            );
          })}
        </div>

        <Card className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#FFE5E1] text-[#D1483E] dark:bg-[#FF6B61]/15 dark:text-[#FF857D] flex items-center justify-center shrink-0">
              <LifeBuoy className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                Need direct onboarding help?
              </h2>
              <p className="text-sm text-[#5F6B7E] dark:text-[#B5C4D8] mt-0.5">
                Reach the customer team at support@postellio.example.com (placeholder demo address).
              </p>
            </div>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#142238] text-white text-sm font-medium hover:bg-[#20334D] dark:bg-[#FF6B61] dark:hover:bg-[#F2584D] whitespace-nowrap"
          >
            <Mail className="w-4 h-4" />
            <span>Back to Overview</span>
          </Link>
        </Card>
      </div>
    </AppShell>
  );
}
