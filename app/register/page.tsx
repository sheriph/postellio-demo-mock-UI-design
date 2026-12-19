import type { Metadata } from 'next';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { AuthCard } from '@/components/marketing/auth-form';

export const metadata: Metadata = {
  title: 'Start Free — Postellio',
  description: 'Create a free Postellio demo workspace.',
};

export default function RegisterPage() {
  return (
    <MarketingShell>
      <AuthCard mode="register" />
    </MarketingShell>
  );
}
