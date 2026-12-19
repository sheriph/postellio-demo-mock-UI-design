'use client';

import React, { useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { AlertCircle, Info } from 'lucide-react';
import type { DateRangeKey, SocialPlatform } from '@/types/postellio';
import { usePostellio } from '@/hooks/use-postellio-state';
import { useTheme } from '@/hooks/use-theme';
import { getMockAnalytics } from '@/mock/analytics';
import {
  formatCompactNumber,
  formatDeltaPercent,
  formatShortDate,
  PLATFORM_LABELS,
} from '@/lib/postellio-logic';
import { PlatformIcon } from '@/components/shared/platform-badge';
import { Card, PageHeader, SelectInput } from '@/components/shared/ui-primitives';
import { cn } from '@/lib/utils';

export function AnalyticsView() {
  const { selectedBrand, posts } = usePostellio();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const [range, setRange] = useState<DateRangeKey>('30d');
  const [platformFilter, setPlatformFilter] = useState<SocialPlatform | 'all'>('all');

  const analytics = useMemo(
    () => getMockAnalytics(selectedBrand.id, range),
    [selectedBrand.id, range]
  );

  const selectedPlatformRow = useMemo(
    () =>
      platformFilter === 'all'
        ? null
        : analytics.platforms.find((p) => p.platform === platformFilter) ?? null,
    [analytics.platforms, platformFilter]
  );

  const comparisonBarData = useMemo(
    () =>
      analytics.platforms
        .filter((p) => p.reach !== null)
        .map((p) => ({
          name: PLATFORM_LABELS[p.platform],
          reach: p.reach ?? 0,
          engagementRate: p.engagementRate ?? 0,
        })),
    [analytics.platforms]
  );

  const topPosts = useMemo(
    () =>
      posts
        .filter(
          (p) =>
            p.brandId === selectedBrand.id &&
            p.metrics &&
            (platformFilter === 'all' || p.platforms.includes(platformFilter))
        )
        .sort((a, b) => (b.metrics?.reach ?? 0) - (a.metrics?.reach ?? 0)),
    [posts, selectedBrand.id, platformFilter]
  );

  const summaryItems = selectedPlatformRow
    ? [
        {
          label: `${PLATFORM_LABELS[selectedPlatformRow.platform]} followers`,
          value: formatCompactNumber(selectedPlatformRow.followers),
          delta: selectedPlatformRow.followerChange,
        },
        {
          label: 'Channel reach',
          value:
            selectedPlatformRow.reach !== null
              ? formatCompactNumber(selectedPlatformRow.reach)
              : 'Unavailable',
          delta: null,
        },
        {
          label: 'Channel impressions',
          value:
            selectedPlatformRow.impressions !== null
              ? formatCompactNumber(selectedPlatformRow.impressions)
              : 'Unavailable',
          delta: null,
        },
        {
          label: 'Engagement rate',
          value:
            selectedPlatformRow.engagementRate !== null
              ? `${selectedPlatformRow.engagementRate.toFixed(1)}%`
              : 'Unavailable',
          delta: null,
        },
      ]
    : [
        {
          label: 'Total followers',
          value: formatCompactNumber(analytics.totalFollowers),
          delta: analytics.followersDelta,
        },
        {
          label: 'Total reach',
          value: formatCompactNumber(analytics.totalReach),
          delta: analytics.reachDelta,
        },
        {
          label: 'Impressions',
          value: formatCompactNumber(analytics.totalImpressions),
          delta: analytics.impressionsDelta,
        },
        {
          label: 'Avg engagement rate',
          value: `${analytics.engagementRate.toFixed(1)}%`,
          delta: analytics.engagementDelta,
        },
      ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={
          platformFilter === 'all'
            ? `Aggregated view · ${selectedBrand.name}`
            : `Platform-specific view · ${PLATFORM_LABELS[platformFilter]}`
        }
        title="Analytics"
        description="Compare follower growth, reach, engagement trends, and top posts using mock data. Unavailable metrics are surfaced explicitly."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <SelectInput
              aria-label="Filter analytics by platform"
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as SocialPlatform | 'all')}
              className="h-9 text-xs"
            >
              <option value="all">All platforms (Aggregated)</option>
              {analytics.platforms.map((p) => (
                <option key={p.platform} value={p.platform}>
                  {PLATFORM_LABELS[p.platform]}
                </option>
              ))}
            </SelectInput>

            <div className="inline-flex items-center p-0.5 rounded-lg bg-[#E9EDF3] dark:bg-[#0D1626]">
              {(['7d', '30d', '90d'] as DateRangeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRange(key)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-md uppercase tabular-nums transition-colors cursor-pointer',
                    range === key
                      ? 'bg-[#142238] text-white dark:bg-[#FF6B61]'
                      : 'text-[#5F6B7E] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white'
                  )}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {/* Unavailable metric notice */}
      {selectedPlatformRow?.unavailableReason ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-sm text-[#92400E]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">
              {PLATFORM_LABELS[selectedPlatformRow.platform]} analytics unavailable
            </p>
            <p className="text-xs mt-0.5">{selectedPlatformRow.unavailableReason}</p>
          </div>
        </div>
      ) : null}

      {/* Summary metrics strip */}
      <Card className="overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E8EF] dark:divide-[#263954]">
          {summaryItems.map((item, idx) => (
            <div
              key={item.label}
              className={cn('p-5', idx % 2 === 1 && 'border-l border-[#E4E8EF] dark:border-[#263954] lg:border-l-0')}
            >
              <p className="text-xs font-medium text-[#647082] dark:text-[#96A9C3]">{item.label}</p>
              <div className="flex items-baseline justify-between gap-2 mt-2">
                <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums">
                  {item.value}
                </p>
                {item.delta !== null ? (
                  <span
                    className={cn(
                      'text-xs font-semibold tabular-nums',
                      item.delta >= 0 ? 'text-[#15803D] dark:text-[#4ADE80]' : 'text-[#B91C1C] dark:text-[#F87171]'
                    )}
                  >
                    {formatDeltaPercent(item.delta)}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Line trend + Donut content mix */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-8 p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                Reach &amp; Impressions Over Time
              </h2>
              <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">
                {platformFilter === 'all'
                  ? 'Combined reach and impressions across active channels'
                  : `Showing brand baseline trend beside ${PLATFORM_LABELS[platformFilter]} summary`}
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-xs text-[#5F6B7E] dark:text-[#96A9C3]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 bg-[#FF6B61]" /> Reach
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className={cn('w-2.5 h-0.5', isDark ? 'bg-[#60A5FA]' : 'bg-[#142238]')} /> Impressions
              </span>
            </div>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.series} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#263954' : '#EDF0F5'} vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: isDark ? '#96A9C3' : '#6C7789' }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => formatCompactNumber(Number(v))}
                  tick={{ fontSize: 12, fill: isDark ? '#96A9C3' : '#6C7789' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v, name) => [
                    Number(v ?? 0).toLocaleString('en-US'),
                    name === 'reach' ? 'Reach' : 'Impressions',
                  ]}
                  contentStyle={{
                    backgroundColor: isDark ? '#0D1626' : '#142238',
                    border: isDark ? '1px solid #2C415F' : 'none',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#fff',
                  }}
                />
                <Line type="monotone" dataKey="impressions" stroke={isDark ? '#60A5FA' : '#142238'} strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="reach" stroke="#FF6B61" strokeWidth={2.5} dot={{ r: 3, fill: '#FF6B61' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="xl:col-span-4 p-5 sm:p-6 flex flex-col">
          <div>
            <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
              Content Format Mix
            </h2>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">
              Distribution across published formats ({range})
            </p>
          </div>

          <div className="h-[190px] w-full my-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics.contentMix}
                  dataKey="percentage"
                  nameKey="label"
                  innerRadius={54}
                  outerRadius={78}
                  paddingAngle={2}
                >
                  {analytics.contentMix.map((entry) => (
                    <Cell key={entry.label} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [`${Number(val ?? 0)}%`, 'Share']}
                  contentStyle={{
                    backgroundColor: '#142238',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#fff',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="space-y-2 mt-auto">
            {analytics.contentMix.map((item) => (
              <li key={item.label} className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 text-[#374151] dark:text-[#B5C4D8]">
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.label}</span>
                </span>
                <span className="font-semibold text-[#142238] dark:text-white tabular-nums">
                  {item.percentage}% ({item.count})
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Bar chart comparison + Top performing posts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-5 p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
              Platform Reach Comparison
            </h2>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">
              Active accounts with reporting access enabled
            </p>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonBarData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#263954' : '#EDF0F5'} vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: isDark ? '#96A9C3' : '#6C7789' }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => formatCompactNumber(Number(v))}
                  tick={{ fontSize: 12, fill: isDark ? '#96A9C3' : '#6C7789' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v) => [Number(v ?? 0).toLocaleString('en-US'), 'Reach']}
                  contentStyle={{
                    backgroundColor: isDark ? '#0D1626' : '#142238',
                    border: isDark ? '1px solid #2C415F' : 'none',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="reach" fill={isDark ? '#60A5FA' : '#142238'} radius={[6, 6, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-start gap-2 text-xs text-[#647082] dark:text-[#96A9C3] mt-3 pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8993A3]" />
            <span>
              Platforms with expired tokens or missing insights permissions are excluded rather than estimated.
            </span>
          </div>
        </Card>

        <Card className="xl:col-span-7 overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E4E8EF] dark:border-[#263954]">
            <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
              Best-Performing Posts
            </h2>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">
              Ranked by mock reach across published items
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EDF0F5] dark:border-[#263954] text-xs font-medium text-[#6C7789] dark:text-[#96A9C3]">
                  <th className="px-5 py-3">Post</th>
                  <th className="px-4 py-3 text-right">Reach</th>
                  <th className="px-4 py-3 text-right">Likes</th>
                  <th className="px-4 py-3 text-right">Saves</th>
                  <th className="px-5 py-3 text-right">Eng. Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F3F7] dark:divide-[#20334D] text-sm">
                {topPosts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-xs text-[#647082] dark:text-[#96A9C3]">
                      No published post metrics available for this filter yet.
                    </td>
                  </tr>
                ) : (
                  topPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-[#F9FAFC] dark:hover:bg-[#1B2C45]/60 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3 min-w-[200px]">
                          {post.media?.[0] ? (
                            <img
                              src={post.media[0].url}
                              alt={post.media[0].alt}
                              referrerPolicy="no-referrer"
                              className="w-11 h-10 rounded-lg object-cover border border-[#E4E8EF] dark:border-[#263954] shrink-0"
                            />
                          ) : null}
                          <div className="min-w-0">
                            <p className="font-medium text-[#142238] dark:text-white truncate max-w-[220px]">
                              {post.title}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              {post.platforms.slice(0, 2).map((p) => (
                                <PlatformIcon key={p} platform={p} size="xs" />
                              ))}
                              <span className="text-[11px] text-[#6C7789] dark:text-[#96A9C3]">
                                · {formatShortDate(post.scheduledFor)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-[#202B3C] dark:text-[#E6EDF7]">
                        {formatCompactNumber(post.metrics?.reach ?? 0)}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-[#202B3C] dark:text-[#E6EDF7]">
                        {formatCompactNumber(post.metrics?.likes ?? 0)}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-[#202B3C] dark:text-[#E6EDF7]">
                        {formatCompactNumber(post.metrics?.saves ?? 0)}
                      </td>
                      <td className="px-5 py-3 text-right tabular-nums font-semibold text-[#15803D] dark:text-[#4ADE80]">
                        {(post.metrics?.engagementRate ?? 0).toFixed(1)}%
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
