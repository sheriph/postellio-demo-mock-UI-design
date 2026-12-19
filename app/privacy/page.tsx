import type { Metadata } from 'next';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import {
  APP_COPYRIGHT_YEAR,
  CONTACT_ADDRESS,
  CONTACT_EMAIL_PLACEHOLDER,
  OPERATOR_LEGAL_NAME,
} from '@/config/pricing';

export const metadata: Metadata = {
  title: 'Privacy Policy — Postellio',
  description: `Privacy Policy for Postellio, operated by ${OPERATOR_LEGAL_NAME}.`,
};

export default function PrivacyPage() {
  return (
    <MarketingShell>
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">Legal</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#647082] dark:text-[#96A9C3]">
          Last updated: {APP_COPYRIGHT_YEAR} · Operated by {OPERATOR_LEGAL_NAME} · {CONTACT_ADDRESS}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#4B5668] dark:text-[#C2CFE1]">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              1. Local Preview Behavior
            </h2>
            <p>
              This interface preview runs entirely in your browser using sample data. Demo form entries, sign-in actions, posts, and messages are not transmitted to external servers. Only your theme preference is saved locally in your browser under the key <code className="font-mono text-xs">postellio-theme</code>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              2. Data Controller
            </h2>
            <p>
              Postellio is operated by {OPERATOR_LEGAL_NAME}, {CONTACT_ADDRESS}. We design workspaces with clear isolation between brands so team content and conversations remain separated.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              3. Social Platform Permissions
            </h2>
            <p>
              In the live service, connecting Facebook, Instagram, TikTok, LinkedIn, or YouTube accounts uses official platform authorization flows. Only permissions required to publish, schedule, display analytics, or surface conversations are requested.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
              4. Contact
            </h2>
            <p>
              For privacy questions or requests, contact{' '}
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
