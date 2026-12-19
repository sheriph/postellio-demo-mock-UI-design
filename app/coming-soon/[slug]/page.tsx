import { notFound } from 'next/navigation';
import { AppShell } from '@/components/layout/app-shell';
import { ComingSoonView } from '@/components/coming-soon/coming-soon-view';
import { COMING_SOON_FEATURES } from '@/mock/workspace';

export function generateStaticParams() {
  return COMING_SOON_FEATURES.map((f) => ({ slug: f.slug }));
}

export default async function ComingSoonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feature = COMING_SOON_FEATURES.find((f) => f.slug === slug);
  if (!feature) notFound();

  return (
    <AppShell>
      <ComingSoonView feature={feature} />
    </AppShell>
  );
}
