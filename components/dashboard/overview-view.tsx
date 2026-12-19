'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Share2,
  BarChart3,
  SquarePen,
  AlertTriangle,
  Clock,
  CheckCircle2,
  FileEdit,
} from 'lucide-react';
import type { DateRangeKey } from '@/types/postellio';
import { usePostellio } from '@/hooks/use-postellio-state';
import { useTheme } from '@/hooks/use-theme';
import { getMockAnalytics } from '@/mock/analytics';
import {
  computePostStatusCounts,
  formatCompactNumber,
  formatDeltaPercent,
  formatShortDate,
  formatShortTime,
  PLATFORM_LABELS,
} from '@/lib/postellio-logic';
import {
  BrandAvatar,
  ConnectionStatusBadge,
  PlatformIcon,
  PostStatusBadge,
} from '@/components/shared/platform-badge';
import { Card, EmptyState } from '@/components/shared/ui-primitives';
import { cn } from '@/lib/utils';

type ChartMetricKey = 'reach' | 'impressions' | 'engagement';

export function OverviewView() {
  const { selectedBrand, posts, socialAccounts, activities } = usePostellio();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const [range, setRange] = useState<DateRangeKey>('30d');
  const [chartMetric, setChartMetric] = useState<ChartMetricKey>('reach');

  const analytics = useMemo(
    () => getMockAnalytics(selectedBrand.id, range),
    [selectedBrand.id, range]
  );

  const statusCounts = useMemo(
    () => computePostStatusCounts(posts, selectedBrand.id),
    [posts, selectedBrand.id]
  );

  const upcomingPosts = useMemo(
    () =>
      posts
        .filter((p) => p.brandId === selectedBrand.id && (p.status === 'scheduled' || p.status === 'draft'))
        .sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime())
        .slice(0, 4),
    [posts, selectedBrand.id]
  );

  const brandAccounts = useMemo(
    () => socialAccounts.filter((a) => a.brandId === selectedBrand.id),
    [socialAccounts, selectedBrand.id]
  );

  const brandActivities = useMemo(
    () => activities.filter((a) => a.brandId === selectedBrand.id).slice(0, 4),
    [activities, selectedBrand.id]
  );

  const attentionCount = brandAccounts.filter(
    (a) => a.status === 'needs_attention' || a.status === 'expired'
  ).length;

  const metricLabel =
    chartMetric === 'reach'
      ? 'Reach'
      : chartMetric === 'impressions'
        ? 'Impressions'
        : 'Engagement';

  const kpis = [
    {
      label: 'Total followers',
      value: formatCompactNumber(analytics.totalFollowers),
      delta: analytics.followersDelta,
      sub: `vs previous ${range}`,
    },
    {
      label: 'Total reach',
      value: formatCompactNumber(analytics.totalReach),
      delta: analytics.reachDelta,
      sub: `across active accounts`,
    },
    {
      label: 'Engagement rate',
      value: `${analytics.engagementRate.toFixed(1)}%`,
      delta: analytics.engagementDelta,
      sub: 'avg interactions / reach',
    },
    {
      label: 'Published posts',
      value: String(analytics.publishedPosts + statusCounts.published),
      delta: analytics.publishedDelta,
      sub: `${statusCounts.scheduled} scheduled ahead`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome & quick action bar */}
      <section className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-start gap-4 min-w-0">
          <BrandAvatar brand={selectedBrand} size="lg" className="hidden sm:inline-flex" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#6C7789] dark:text-[#96A9C3]">
              Saturday, December 19, 2026 · {selectedBrand.location} · Africa/Lagos
            </p>
            <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#142238] dark:text-white mt-1 text-balance">
              Good morning, Amaka — here is {selectedBrand.name}
            </h1>
            <p className="text-sm text-[#5F6B7E] dark:text-[#B5C4D8] mt-1 max-w-2xl">
              {selectedBrand.tagline} Review scheduled posts, account health, and cross-channel momentum.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/publishing"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#142238] hover:bg-[#20334D] dark:bg-[#FF6B61] dark:hover:bg-[#F2584D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <SquarePen className="w-4 h-4" />
            <span>Create Post</span>
          </Link>
          <Link
            href="/calendar"
            className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-[#D8DFE9] bg-white hover:bg-[#F2F4F8] text-[#142238] dark:border-[#2C415F] dark:bg-[#142238] dark:hover:bg-[#20334D] dark:text-white text-sm font-medium transition-colors whitespace-nowrap"
          >
            <CalendarDays className="w-4 h-4 text-[#5F6B7E] dark:text-[#96A9C3]" />
            <span>Calendar</span>
          </Link>
        </div>
      </section>

      {/* Single-surface horizontal KPI band */}
      <Card className="overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E8EF] dark:divide-[#263954]">
          {kpis.map((item, idx) => (
            <div
              key={item.label}
              className={cn(
                'p-5',
                idx % 2 === 1 && 'border-l border-[#E4E8EF] dark:border-[#263954] lg:border-l-0'
              )}
            >
              <p className="text-xs font-medium text-[#647082] dark:text-[#96A9C3]">{item.label}</p>
              <div className="flex items-baseline justify-between gap-2 mt-2">
                <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#142238] dark:text-white tabular-nums tracking-tight">
                  {item.value}
                </p>
                <span
                  className={cn(
                    'text-xs font-semibold tabular-nums',
                    item.delta >= 0 ? 'text-[#15803D] dark:text-[#4ADE80]' : 'text-[#B91C1C] dark:text-[#F87171]'
                  )}
                >
                  {formatDeltaPercent(item.delta)}
                </span>
              </div>
              <p className="text-xs text-[#6C7789] dark:text-[#8CA0BC] mt-1">{item.sub}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Main asymmetric two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left column: Performance chart + Connected Platforms */}
        <div className="xl:col-span-7 space-y-6 min-w-0">
          <Card className="p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-6">
              <div className="min-w-0">
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                  Performance Trend
                </h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">
                  {metricLabel} over last {range} · Mock metrics for {selectedBrand.name}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                <div
                  role="tablist"
                  aria-label="Metric selection"
                  className="inline-flex items-center p-0.5 rounded-lg bg-[#F0F3F7] dark:bg-[#0D1626] shrink-0"
                >
                  {(['reach', 'impressions', 'engagement'] as ChartMetricKey[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      role="tab"
                      aria-selected={chartMetric === m}
                      onClick={() => setChartMetric(m)}
                      className={cn(
                        'px-2.5 py-1 text-xs font-medium rounded-md transition-colors capitalize whitespace-nowrap cursor-pointer',
                        chartMetric === m
                          ? 'bg-white text-[#142238] shadow-sm dark:bg-[#20334D] dark:text-white'
                          : 'text-[#647082] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white'
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Date range"
                  className="inline-flex items-center p-0.5 rounded-lg bg-[#F0F3F7] dark:bg-[#0D1626] shrink-0"
                >
                  {(['7d', '30d', '90d'] as DateRangeKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setRange(key)}
                      className={cn(
                        'px-2 py-1 text-xs font-medium rounded-md transition-colors uppercase tabular-nums whitespace-nowrap cursor-pointer',
                        range === key
                          ? 'bg-[#142238] text-white dark:bg-[#FF6B61] dark:text-white'
                          : 'text-[#647082] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white'
                      )}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={analytics.series}
                  margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="postellioCoralFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF6B61" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#FF6B61" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#263954' : '#EDF0F5'} vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 12, fill: isDark ? '#96A9C3' : '#6C7789' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) => formatCompactNumber(Number(v))}
                    tick={{ fontSize: 12, fill: isDark ? '#96A9C3' : '#6C7789' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(val) => [Number(val ?? 0).toLocaleString('en-US'), metricLabel]}
                    contentStyle={{
                      backgroundColor: isDark ? '#0D1626' : '#142238',
                      border: isDark ? '1px solid #2C415F' : 'none',
                      borderRadius: '10px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                    labelStyle={{ color: '#A3B3CA', marginBottom: '4px' }}
                    itemStyle={{ color: '#FFFFFF' }}
                  />
                  <Area
                    type="monotone"
                    dataKey={chartMetric}
                    stroke="#FF6B61"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#postellioCoralFill)"
                    activeDot={{ r: 5, fill: '#FF6B61', stroke: isDark ? '#0D1626' : '#FFFFFF', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Platform performance summary */}
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E4E8EF] dark:border-[#263954]">
              <div>
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                  Platform Performance
                </h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">
                  Channel status and {range} metrics for {selectedBrand.name}
                </p>
              </div>
              <Link
                href="/social-accounts"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#142238] hover:text-[#FF6B61] dark:text-[#DCE5F2] dark:hover:text-[#FF857D] transition-colors whitespace-nowrap"
              >
                <span>Manage accounts</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EDF0F5] dark:border-[#263954] text-xs font-medium text-[#6C7789] dark:text-[#96A9C3]">
                    <th className="px-5 py-3">Platform</th>
                    <th className="px-4 py-3 text-right">Followers</th>
                    <th className="px-4 py-3 text-right">Reach</th>
                    <th className="px-4 py-3 text-right">Engagement</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F3F7] dark:divide-[#20334D] text-sm">
                  {analytics.platforms.map((row) => {
                    const account = brandAccounts.find((a) => a.platform === row.platform);
                    return (
                      <tr key={row.platform} className="hover:bg-[#F9FAFC] dark:hover:bg-[#1B2C45]/60 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <PlatformIcon platform={row.platform} size="sm" />
                            <div className="min-w-0">
                              <p className="font-medium text-[#142238] dark:text-white leading-tight">
                                {PLATFORM_LABELS[row.platform]}
                              </p>
                              <p className="text-xs text-[#6C7789] dark:text-[#96A9C3] truncate max-w-[160px]">
                                {account?.handle ?? 'Not linked'}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-[#202B3C] dark:text-[#E6EDF7]">
                          {row.followers > 0 ? formatCompactNumber(row.followers) : '—'}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-[#202B3C] dark:text-[#E6EDF7]">
                          {row.reach !== null ? (
                            formatCompactNumber(row.reach)
                          ) : (
                            <span className="text-xs text-[#8993A3]">Unavailable</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-[#202B3C] dark:text-[#E6EDF7]">
                          {row.engagementRate !== null ? (
                            `${row.engagementRate.toFixed(1)}%`
                          ) : (
                            <span className="text-xs text-[#8993A3]">—</span>
                          )}
                        </td>
                        <td className="px-5 py-3">
                          <ConnectionStatusBadge status={account?.status ?? 'disconnected'} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right column: Publishing Queue + Upcoming Posts + Activity */}
        <div className="xl:col-span-5 space-y-6 min-w-0">
          {/* Publishing status strip */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                Publishing Overview
              </h2>
              <Link
                href="/analytics"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#647082] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white"
              >
                <span>Analytics</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-[#F7F8FA] dark:bg-[#0D1626] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#15803D] dark:text-[#4ADE80] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Published</span>
                </div>
                <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums mt-1.5">
                  {statusCounts.published}
                </p>
              </div>
              <div className="rounded-lg bg-[#F7F8FA] dark:bg-[#0D1626] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Scheduled</span>
                </div>
                <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums mt-1.5">
                  {statusCounts.scheduled}
                </p>
              </div>
              <div className="rounded-lg bg-[#F7F8FA] dark:bg-[#0D1626] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#5F6B7E] dark:text-[#96A9C3] font-medium">
                  <FileEdit className="w-3.5 h-3.5" />
                  <span>Drafts</span>
                </div>
                <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums mt-1.5">
                  {statusCounts.draft}
                </p>
              </div>
              <div className={cn('rounded-lg p-3.5', statusCounts.failed > 0 ? 'bg-[#FEF2F2] dark:bg-[#B91C1C]/15' : 'bg-[#F7F8FA] dark:bg-[#0D1626]')}>
                <div className={cn('flex items-center gap-1.5 text-xs font-medium', statusCounts.failed > 0 ? 'text-[#B91C1C] dark:text-[#F87171]' : 'text-[#5F6B7E] dark:text-[#96A9C3]')}>
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Needs attention</span>
                </div>
                <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums mt-1.5">
                  {statusCounts.failed + attentionCount}
                </p>
              </div>
            </div>

            {statusCounts.failed > 0 || attentionCount > 0 ? (
              <div className="mt-4 pt-3 border-t border-[#E4E8EF] dark:border-[#263954] flex items-center justify-between gap-2 text-xs">
                <span className="text-[#991B1B] dark:text-[#FCA5A5] font-medium">
                  {statusCounts.failed > 0
                    ? `${statusCounts.failed} ${statusCounts.failed === 1 ? 'post' : 'posts'} failed${attentionCount > 0 ? ' · ' : ''}`
                    : ''}
                  {attentionCount > 0
                    ? `${attentionCount} ${attentionCount === 1 ? 'account needs' : 'accounts need'} refresh`
                    : ''}
                </span>
                <Link
                  href="/social-accounts"
                  className="font-semibold text-[#142238] hover:text-[#FF6B61] dark:text-white dark:hover:text-[#FF857D] whitespace-nowrap"
                >
                  Review
                </Link>
              </div>
            ) : null}
          </Card>

          {/* Upcoming posts */}
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E4E8EF] dark:border-[#263954]">
              <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                Upcoming Posts
              </h2>
              <Link
                href="/calendar"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#142238] hover:text-[#FF6B61] dark:text-[#DCE5F2] dark:hover:text-[#FF857D] whitespace-nowrap"
              >
                <span>Open calendar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {upcomingPosts.length === 0 ? (
              <EmptyState
                icon={CalendarDays}
                title="No upcoming posts yet"
                description={`Queue your next post for ${selectedBrand.name} to populate the schedule.`}
                action={
                  <Link
                    href="/publishing"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#FF6B61] text-white text-xs font-semibold hover:bg-[#F2584D]"
                  >
                    Create first post
                  </Link>
                }
              />
            ) : (
              <ul className="divide-y divide-[#F0F3F7] dark:divide-[#20334D]">
                {upcomingPosts.map((post) => (
                  <li key={post.id} className="p-4 hover:bg-[#F9FAFC] dark:hover:bg-[#1B2C45]/60 transition-colors">
                    <Link href="/calendar" className="flex items-start gap-3.5">
                      {post.media?.[0] ? (
                        <img
                          src={post.media[0].url}
                          alt={post.media[0].alt}
                          referrerPolicy="no-referrer"
                          className="w-16 h-14 rounded-lg object-cover border border-[#E4E8EF] dark:border-[#263954] shrink-0"
                        />
                      ) : (
                        <div className="w-16 h-14 rounded-lg bg-[#F0F3F7] dark:bg-[#20334D] shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-[#142238] dark:text-white truncate">
                            {post.title}
                          </p>
                          <PostStatusBadge status={post.status} />
                        </div>
                        <p className="text-xs text-[#647082] dark:text-[#96A9C3] line-clamp-1 mt-0.5">
                          {post.caption}
                        </p>
                        <div className="flex items-center justify-between gap-2 mt-2">
                          <div className="flex items-center gap-1">
                            {post.platforms.map((p) => (
                              <PlatformIcon key={p} platform={p} size="xs" />
                            ))}
                          </div>
                          <span className="text-[11px] font-mono text-[#6C7789] dark:text-[#96A9C3] tabular-nums whitespace-nowrap">
                            {formatShortDate(post.scheduledFor)} · {formatShortTime(post.scheduledFor)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {/* Recent activity & Quick shortcuts */}
          <Card className="p-5">
            <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white mb-3">
              Recent Activity
            </h2>
            <ul className="divide-y divide-[#F0F3F7] dark:divide-[#20334D]">
              {brandActivities.map((item) => (
                <li key={item.id} className="py-2.5 flex items-baseline justify-between gap-3 text-xs">
                  <p className="text-[#374151] dark:text-[#B5C4D8] leading-relaxed min-w-0">
                    <span className="font-semibold text-[#142238] dark:text-white">{item.actor}</span>{' '}
                    {item.action}{' '}
                    <span className="font-medium text-[#142238] dark:text-white">{item.target}</span>
                  </p>
                  <span className="text-[#8993A3] dark:text-[#8CA0BC] whitespace-nowrap shrink-0">
                    {item.timeLabel}
                  </span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-2 pt-4 mt-3 border-t border-[#E4E8EF] dark:border-[#263954]">
              <Link
                href="/social-accounts"
                className="flex items-center gap-2 rounded-lg bg-[#F7F8FA] hover:bg-[#EEF1F6] dark:bg-[#0D1626] dark:hover:bg-[#1B2C45] px-3 py-2.5 text-xs font-medium text-[#142238] dark:text-[#E6EDF7] transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-[#FF6B61]" />
                <span>Connect account</span>
              </Link>
              <Link
                href="/analytics"
                className="flex items-center gap-2 rounded-lg bg-[#F7F8FA] hover:bg-[#EEF1F6] dark:bg-[#0D1626] dark:hover:bg-[#1B2C45] px-3 py-2.5 text-xs font-medium text-[#142238] dark:text-[#E6EDF7] transition-colors"
              >
                <BarChart3 className="w-3.5 h-3.5 text-[#142238] dark:text-[#96A9C3]" />
                <span>View analytics</span>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
