import type { Metadata } from 'next';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { PricingCards } from '@/components/marketing/pricing-cards';
import { FaqAccordion } from '@/components/marketing/faq-accordion';

export const metadata: Metadata = {
  title: 'Pricing — Postellio',
  description:
    'Simple launch pricing for Postellio: Free at ₦0 and Pro at ₦10,000/month with 3 months free.',
};

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[#E4E8EF] bg-white py-16 sm:py-20 dark:border-[#20334D] dark:bg-[#0D1626]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
            Launch Pricing
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#142238] sm:text-5xl dark:text-white text-balance">
            Two straightforward plans built to grow with you
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#526075] sm:text-lg dark:text-[#B5C4D8]">
            Start on the Free plan at ₦0 or choose Pro at ₦10,000/month featuring our 3 MONTHS FREE launch offer.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <PricingCards />
      </section>

      <section className="border-t border-[#E4E8EF] bg-white py-16 sm:py-20 dark:border-[#20334D] dark:bg-[#101C2F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#142238] dark:text-white">
              Common questions
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </MarketingShell>
  );
}
