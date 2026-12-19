import { AppShell } from '@/components/layout/app-shell';
import { OverviewView } from '@/components/dashboard/overview-view';

export default function HomePage() {
  return (
    <AppShell>
      <OverviewView />
    </AppShell>
  );
}
