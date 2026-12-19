'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BarChart3,
  Check,
  Hash,
  Link2,
  Radar,
  Sparkles,
  Workflow,
} from 'lucide-react';
import type { ComingSoonFeature } from '@/types/postellio';
import { Card } from '@/components/shared/ui-primitives';

const ICONS: Record<ComingSoonFeature['iconName'], React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  link: Link2,
  hash: Hash,
  radar: Radar,
  'bar-chart': BarChart3,
  workflow: Workflow,
};

export function ComingSoonView({ feature }: { feature: ComingSoonFeature }) {
  const Icon = ICONS[feature.iconName];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#6C7789] dark:text-[#96A9C3] mb-1">
            Planned Module · Coming Soon · {feature.plannedWindow}
          </p>
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#142238] dark:text-white">
            {feature.title}
          </h1>
          <p className="text-sm text-[#5F6B7E] dark:text-[#B5C4D8] mt-1 max-w-2xl leading-relaxed">
            {feature.tagline}
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#D8DFE9] bg-white hover:bg-[#F2F4F8] text-sm font-medium text-[#142238] dark:border-[#2C415F] dark:bg-[#142238] dark:text-white dark:hover:bg-[#20334D] transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to dashboard</span>
        </Link>
      </div>

      {/* Hero preview band */}
      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFE5E1] text-[#D1483E] dark:bg-[#FF6B61]/15 dark:text-[#FF857D] flex items-center justify-center">
              <Icon className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl font-semibold text-[#142238] dark:text-white">
              What this module will unlock
            </h2>
            <p className="text-sm text-[#4B5668] dark:text-[#B5C4D8] leading-relaxed">{feature.summary}</p>
            <div className="pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
              <p className="text-xs font-semibold text-[#142238] dark:text-white mb-1">Problem it solves</p>
              <p className="text-sm text-[#5F6B7E] dark:text-[#B5C4D8] leading-relaxed">{feature.problemSolved}</p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#142238] text-white p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#95A7C1] mb-4">Planned Highlights</p>
            <div className="space-y-3">
              {feature.previewHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-xl bg-[#20334D] border border-white/10 p-4 flex items-start gap-3"
                >
                  <Check className="w-4 h-4 text-[#FF6B61] shrink-0 mt-0.5" />
                  <p className="text-sm text-white/95 leading-snug">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Planned benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {feature.benefits.map((benefit, idx) => (
          <Card key={benefit.title} className="p-5 space-y-2">
            <p className="text-xs font-mono text-[#8993A3] dark:text-[#96A9C3]">0{idx + 1}</p>
            <h3 className="font-display text-base font-semibold text-[#142238] dark:text-white">
              {benefit.title}
            </h3>
            <p className="text-sm text-[#5F6B7E] dark:text-[#B5C4D8] leading-relaxed">{benefit.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
