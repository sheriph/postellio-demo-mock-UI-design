import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Globe2, Layers, ShieldCheck } from 'lucide-react';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { OPERATOR_LEGAL_NAME } from '@/config/pricing';

export const metadata: Metadata = {
  title: 'About — Postellio',
  description:
    'Learn why Postellio is built for digital marketers, small businesses, and agencies across Africa and worldwide.',
};

const PRINCIPLES = [
  {
    icon: Layers,
    title: 'Calm, focused software',
    description:
      'Managing multiple brands is already demanding. We design interfaces that keep priorities obvious and cut away unnecessary noise.',
  },
  {
    icon: Globe2,
    title: 'Local reality, global standard',
    description:
      'Starting from Nigeria and African markets means practical naira pricing and workflows built for lean agencies, while meeting expectations anywhere in the world.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear expectations',
    description:
      'From social platform API capabilities to transparent launch plans, we aim to explain how the product works plainly without hype.',
  },
];

export default function AboutPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[#E4E8EF] bg-white py-16 sm:py-20 dark:border-[#20334D] dark:bg-[#0D1626]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
            About Postellio
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#142238] sm:text-5xl dark:text-white text-balance">
            Built to bring order to multi-brand social media work
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#526075] sm:text-lg dark:text-[#B5C4D8]">
            Postellio is developed and operated by {OPERATOR_LEGAL_NAME} for digital marketers, freelance social media managers, small and medium-sized businesses, and growing agencies.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
            Too many capable teams lose hours every week stitching together spreadsheets, chat messages, and disconnected native dashboards. Our goal is to offer one dependable, affordable workspace that supports publishing, scheduling, analytics, conversations, and reporting without clutter.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E4E8EF] bg-white p-6 dark:border-[#263954] dark:bg-[#101C2F]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-lg font-semibold text-[#142238] dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6B7E] dark:text-[#96A9C3]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-[#142238] bg-[#142238] p-8 sm:p-10 text-white flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Ready to explore the workspace?</h2>
            <p className="mt-1.5 text-sm text-[#C2CFE1]">
              Preview Postellio with sample multi-brand data or reach out with questions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/dashboard"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#FF6B61] px-5 text-sm font-semibold text-white hover:bg-[#F2584D] transition-colors"
            >
              <span>Open Preview</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-lg border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
