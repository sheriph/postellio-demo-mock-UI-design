import type { Metadata } from 'next';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { AuthCard } from '@/components/marketing/auth-form';

export const metadata: Metadata = {
  title: 'Reset Password — Postellio',
  description: 'Simulate a password reset request for the Postellio demo workspace.',
};

export default function ForgotPasswordPage() {
  return (
    <MarketingShell>
      <AuthCard mode="forgot" />
    </MarketingShell>
  );
}
