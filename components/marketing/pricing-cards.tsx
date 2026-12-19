'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { LAUNCH_PLANS } from '@/config/pricing';
import { usePostellio } from '@/hooks/use-postellio-state';
import { cn } from '@/lib/utils';

export function PricingCards() {
  const { isAuthenticated } = usePostellio();

  return (
    <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto items-stretch">
      {LAUNCH_PLANS.map((plan) => {
        const isPro = Boolean(plan.highlighted);
        const ctaHref = isAuthenticated ? '/dashboard' : plan.ctaHref;
        const ctaLabel = isAuthenticated ? 'Go to Dashboard' : plan.ctaLabel;

        return (
          <div
            key={plan.id}
            className={cn(
              'relative flex flex-col rounded-2xl border p-7 sm:p-8 transition-colors',
              isPro
                ? 'border-[#142238] bg-[#142238] text-white shadow-xl dark:border-[#FF6B61]/60 dark:bg-[#142238]'
                : 'border-[#DCE2EC] bg-white text-[#142238] dark:border-[#263954] dark:bg-[#101C2F] dark:text-white'
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight">{plan.name}</h3>
                <p
                  className={cn(
                    'mt-1.5 text-sm leading-relaxed',
                    isPro ? 'text-[#C2CFE1]' : 'text-[#5F6B7E] dark:text-[#96A9C3]'
                  )}
                >
                  {plan.summary}
                </p>
              </div>
              {plan.promoBadge ? (
                <span className="shrink-0 rounded-md bg-[#FF6B61] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
                  {plan.promoBadge}
                </span>
              ) : null}
            </div>

            <div className="mt-7 flex items-baseline gap-1.5">
              <span className="font-display text-4xl font-bold tracking-tight tabular-nums">
                {plan.priceLabel}
              </span>
              <span
                className={cn(
                  'text-sm font-medium',
                  isPro ? 'text-[#96A9C3]' : 'text-[#647082] dark:text-[#96A9C3]'
                )}
              >
                {plan.cadenceLabel}
              </span>
            </div>

            <ul className="mt-7 flex-1 space-y-3 border-t pt-6 border-current/10">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug">
                  <Check
                    className={cn(
                      'mt-0.5 h-4 w-4 shrink-0',
                      isPro ? 'text-[#FF6B61]' : 'text-[#142238] dark:text-[#FF6B61]'
                    )}
                  />
                  <span className={isPro ? 'text-[#E6EDF7]' : 'text-[#2C3749] dark:text-[#DCE5F2]'}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={ctaHref}
              className={cn(
                'mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] focus-visible:ring-offset-2',
                isPro
                  ? 'bg-[#FF6B61] text-white hover:bg-[#F2584D]'
                  : 'bg-[#142238] text-white hover:bg-[#20334D] dark:bg-[#20334D] dark:hover:bg-[#2C415F]'
              )}
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        );
      })}
    </div>
  );
}
