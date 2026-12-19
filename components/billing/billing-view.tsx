'use client';

import React, { useState } from 'react';
import { Check, CreditCard, Download } from 'lucide-react';
import { usePostellio } from '@/hooks/use-postellio-state';
import { MOCK_INVOICES, MOCK_SUBSCRIPTION_PLANS } from '@/mock/workspace';
import { formatCurrency } from '@/lib/postellio-logic';
import { Button, Card, ConfirmDialog, PageHeader } from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';
import { cn } from '@/lib/utils';

export function BillingView() {
  const { brands, socialAccounts, currentPlanId, setCurrentPlanId } = usePostellio();
  const { notify } = useToast();

  const [cadence, setCadence] = useState<'monthly' | 'annual'>('monthly');
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');
  const [pendingPlanId, setPendingPlanId] = useState<'starter' | 'growth' | 'agency' | null>(null);

  const currentPlan =
    MOCK_SUBSCRIPTION_PLANS.find((p) => p.id === currentPlanId) ?? MOCK_SUBSCRIPTION_PLANS[1];

  const brandLimit = currentPlanId === 'starter' ? 1 : currentPlanId === 'growth' ? 5 : 15;
  const acctLimit = currentPlanId === 'starter' ? 5 : currentPlanId === 'growth' ? 20 : 60;
  const activeAcctCount = socialAccounts.filter((a) => a.status !== 'disconnected').length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Mock Subscription Preview · No live payments"
        title="Billing & Subscription"
        description="Compare plans priced for African and international teams. Pricing, invoices, and plan changes operate strictly in local demo state."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex p-0.5 rounded-lg bg-[#E9EDF3] dark:bg-[#0D1626]">
              {(['NGN', 'USD'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer',
                    currency === c
                      ? 'bg-white text-[#142238] shadow-sm dark:bg-[#20334D] dark:text-white'
                      : 'text-[#5F6B7E] dark:text-[#96A9C3]'
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="inline-flex p-0.5 rounded-lg bg-[#E9EDF3] dark:bg-[#0D1626]">
              {(['monthly', 'annual'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setCadence(m)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer',
                    cadence === m
                      ? 'bg-[#142238] text-white dark:bg-[#FF6B61]'
                      : 'text-[#5F6B7E] dark:text-[#96A9C3]'
                  )}
                >
                  {m} {m === 'annual' ? '(-20%)' : ''}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {/* Current plan & usage summary */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-[#EDF0F5] dark:border-[#263954]">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#FFE5E1] text-[#D1483E] dark:bg-[#FF6B61]/15 dark:text-[#FF857D] flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs text-[#647082] dark:text-[#96A9C3]">Current demo plan</p>
              <h2 className="font-display text-lg font-semibold text-[#142238] dark:text-white">
                {currentPlan.name} Plan · Active
              </h2>
            </div>
          </div>
          <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums">
            {formatCurrency(
              currency === 'NGN'
                ? cadence === 'annual'
                  ? currentPlan.annualPriceNgn
                  : currentPlan.monthlyPriceNgn
                : cadence === 'annual'
                  ? currentPlan.annualPriceUsd
                  : currentPlan.monthlyPriceUsd,
              currency
            )}
            <span className="text-xs font-normal text-[#647082] dark:text-[#96A9C3]"> / month</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5">
          <div>
            <div className="flex items-baseline justify-between text-xs mb-2">
              <span className="font-medium text-[#142238] dark:text-white">Brands used</span>
              <span className="tabular-nums text-[#647082] dark:text-[#96A9C3]">
                {brands.length} of {brandLimit}
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#EDF0F5] dark:bg-[#0D1626] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#142238] dark:bg-[#60A5FA]"
                style={{ width: `${Math.min(100, (brands.length / brandLimit) * 100)}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between text-xs mb-2">
              <span className="font-medium text-[#142238] dark:text-white">Social accounts connected</span>
              <span className="tabular-nums text-[#647082] dark:text-[#96A9C3]">
                {activeAcctCount} of {acctLimit}
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#EDF0F5] dark:bg-[#0D1626] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#FF6B61]"
                style={{ width: `${Math.min(100, (activeAcctCount / acctLimit) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Plans grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {MOCK_SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = plan.id === currentPlanId;
          const price =
            currency === 'NGN'
              ? cadence === 'annual'
                ? plan.annualPriceNgn
                : plan.monthlyPriceNgn
              : cadence === 'annual'
                ? plan.annualPriceUsd
                : plan.monthlyPriceUsd;

          return (
            <Card
              key={plan.id}
              className={cn(
                'p-6 flex flex-col gap-5',
                plan.highlighted && 'border-[#142238] ring-1 ring-[#142238] dark:border-[#FF6B61] dark:ring-[#FF6B61]'
              )}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#142238] dark:text-white">{plan.name}</h3>
                  {isCurrent ? (
                    <span className="text-xs font-semibold text-[#FF6B61]">Current plan</span>
                  ) : null}
                </div>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">{plan.audience}</p>
                <p className="font-display text-3xl font-semibold text-[#142238] dark:text-white tabular-nums mt-4">
                  {formatCurrency(price, currency)}
                  <span className="text-xs font-normal text-[#647082] dark:text-[#96A9C3]"> / mo</span>
                </p>
                <p className="text-xs text-[#5F6B7E] dark:text-[#B5C4D8] mt-2 leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-2 py-4 border-y border-[#EDF0F5] dark:border-[#263954] text-xs">
                <div className="flex justify-between"><span className="text-[#6C7789] dark:text-[#96A9C3]">Brands</span><span className="font-medium text-[#142238] dark:text-white">{plan.limits.brands}</span></div>
                <div className="flex justify-between"><span className="text-[#6C7789] dark:text-[#96A9C3]">Social accounts</span><span className="font-medium text-[#142238] dark:text-white">{plan.limits.socialAccounts}</span></div>
                <div className="flex justify-between"><span className="text-[#6C7789] dark:text-[#96A9C3]">Team seats</span><span className="font-medium text-[#142238] dark:text-white">{plan.limits.teamMembers}</span></div>
                <div className="flex justify-between"><span className="text-[#6C7789] dark:text-[#96A9C3]">Scheduled posts</span><span className="font-medium text-[#142238] dark:text-white">{plan.limits.scheduledPosts}</span></div>
              </div>

              <ul className="space-y-2 text-xs text-[#374151] dark:text-[#DCE5F2] flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={isCurrent ? 'outline' : plan.highlighted ? 'primary' : 'navy'}
                size="md"
                className="w-full"
                disabled={isCurrent}
                onClick={() => setPendingPlanId(plan.id)}
              >
                {isCurrent ? 'Active plan' : `Preview ${plan.name}`}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Billing history */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E4E8EF] dark:border-[#263954]">
          <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
            Billing History (Sample)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EDF0F5] dark:border-[#263954] text-xs font-medium text-[#6C7789] dark:text-[#96A9C3]">
                <th className="px-5 py-3">Invoice</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-5 py-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F3F7] dark:divide-[#20334D] text-sm">
              {MOCK_INVOICES.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#F9FAFC] dark:hover:bg-[#1B2C45]/60">
                  <td className="px-5 py-3 font-mono text-xs text-[#142238] dark:text-white">{inv.invoiceNumber}</td>
                  <td className="px-4 py-3 text-xs text-[#647082] dark:text-[#96A9C3]">{inv.date}</td>
                  <td className="px-4 py-3 text-xs text-[#202B3C] dark:text-[#E6EDF7]">{inv.planName}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-xs font-semibold text-[#142238] dark:text-white">
                    {inv.amountLabel}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        notify({
                          title: `Demo: Receipt preview for ${inv.invoiceNumber}`,
                          tone: 'info',
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#142238] hover:text-[#FF6B61] dark:text-[#DCE5F2] dark:hover:text-[#FF857D] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <ConfirmDialog
        open={Boolean(pendingPlanId)}
        onOpenChange={(open) => {
          if (!open) setPendingPlanId(null);
        }}
        title="Switch demo plan preview?"
        description="This updates the UI plan indicator in local state only. No payment provider or Paystack charge is triggered."
        confirmLabel="Update demo plan"
        onConfirm={() => {
          if (pendingPlanId) {
            setCurrentPlanId(pendingPlanId);
            notify({
              title: `Demo: Switched to ${pendingPlanId} plan preview`,
              description: 'No payment processed.',
              tone: 'success',
            });
          }
        }}
      />
    </div>
  );
}
