import type { Metadata } from 'next';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { HomeView } from '@/components/marketing/home-view';

export const metadata: Metadata = {
  title: 'Postellio — Your Entire Social Media Workflow. One Powerful Workspace.',
  description:
    'Plan posts, manage multiple brands, track analytics, manage conversations, and prepare reports from one social media management workspace.',
};

export default function HomePage() {
  return (
    <MarketingShell>
      <HomeView />
    </MarketingShell>
  );
}
