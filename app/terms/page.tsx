import type { Metadata } from 'next';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import {
  APP_COPYRIGHT_YEAR,
  CONTACT_ADDRESS,
  CONTACT_EMAIL_PLACEHOLDER,
  OPERATOR_LEGAL_NAME,
} from '@/config/pricing';

export const metadata: Metadata = {
  title: 'Terms of Service — Postellio',
  description: `Terms of Service for Postellio, operated by ${OPERATOR_LEGAL_NAME}.`,
};

export default function TermsPage() {
  return (
    <MarketingShell>
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">Legal</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-[#647082] dark:text-[#96A9C3]">
          Last updated: {APP_COPYRIGHT_YEAR} · Operated by {OPERATOR_LEGAL_NAME} · {CONTACT_ADDRESS}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#4B5668] dark:text-[#C2CFE1]">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              1. Preview Notice
            </h2>
            <p>
              This version of Postellio is a frontend interface preview running with local sample data. Live account provisioning, third-party social media connections, billing transactions, and server-side storage are not active in this preview.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              2. Service Operator
            </h2>
            <p>
              Postellio is provided and operated by {OPERATOR_LEGAL_NAME}, {CONTACT_ADDRESS}. References to “Postellio”, “we”, or “our” refer to {OPERATOR_LEGAL_NAME}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              3. Acceptable Use & Platform Rules
            </h2>
            <p>
              When using Postellio with connected social accounts in the live product, you agree to comply with the terms, developer policies, and community guidelines of each supported platform (including Facebook, Instagram, TikTok, LinkedIn, and YouTube).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              4. Plans & Launch Pricing
            </h2>
            <p>
              Postellio launches with two plans: Free (₦0) and Pro (₦10,000/month with a 3 MONTHS FREE launch offer). Full commercial subscription terms will be published alongside live billing activation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              5. Contact
            </h2>
            <p>
              Questions about these terms may be sent to{' '}
              <a
                href={`mailto:${CONTACT_EMAIL_PLACEHOLDER}`}
                className="font-medium text-[#142238] underline dark:text-white"
              >
                {CONTACT_EMAIL_PLACEHOLDER}
              </a>{' '}
              ({CONTACT_ADDRESS}).
            </p>
          </section>
        </div>
      </article>
    </MarketingShell>
  );
}
