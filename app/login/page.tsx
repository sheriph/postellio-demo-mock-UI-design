import type { Metadata } from 'next';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { AuthCard } from '@/components/marketing/auth-form';

export const metadata: Metadata = {
  title: 'Sign In — Postellio',
  description: 'Sign in to the Postellio demo workspace.',
};

export default function LoginPage() {
  return (
    <MarketingShell>
      <AuthCard mode="login" />
    </MarketingShell>
  );
}
