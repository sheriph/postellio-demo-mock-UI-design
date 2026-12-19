'use client';

import React, { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Download, FileBarChart2, CheckCircle2 } from 'lucide-react';
import type { DateRangeKey } from '@/types/postellio';
import { usePostellio } from '@/hooks/use-postellio-state';
import { useTheme } from '@/hooks/use-theme';
import { MOCK_REPORTS } from '@/mock/workspace';
import { getMockAnalytics } from '@/mock/analytics';
import { formatCompactNumber, formatDeltaPercent } from '@/lib/postellio-logic';
import { BrandAvatar, PlatformIcon } from '@/components/shared/platform-badge';
import { Button, Card, Modal, PageHeader, SelectInput } from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';

export function ReportsView() {
  const { selectedBrand, posts } = usePostellio();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const { notify } = useToast();
  const [period, setPeriod] = useState<DateRangeKey>('30d');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const brandReports = useMemo(
    () => MOCK_REPORTS.filter((r) => r.brandId === selectedBrand.id),
    [selectedBrand.id]
  );

  const analytics = useMemo(
    () => getMockAnalytics(selectedBrand.id, period),
    [selectedBrand.id, period]
  );

  const topPosts = useMemo(
    () =>
      posts
        .filter((p) => p.brandId === selectedBrand.id && p.metrics)
        .sort((a, b) => (b.metrics?.reach ?? 0) - (a.metrics?.reach ?? 0))
        .slice(0, 3),
    [posts, selectedBrand.id]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${selectedBrand.name} · Executive Summaries`}
        title="Reports"
        description="Build stakeholder-ready social summaries for monthly reviews. Export actions show a local demonstration preview."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <SelectInput
              aria-label="Reporting period"
              value={period}
              onChange={(e) => setPeriod(e.target.value as DateRangeKey)}
              className="h-10 text-xs"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </SelectInput>
            <Button variant="primary" size="md" onClick={() => setExportModalOpen(true)}>
              <Download className="w-4 h-4" />
              <span>Export report</span>
            </Button>
          </div>
        }
      />

      {/* Featured live executive report sheet */}
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#E4E8EF] dark:border-[#263954]">
          <div className="flex items-center gap-3.5">
            <BrandAvatar brand={selectedBrand} size="lg" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[#142238] dark:text-white">
                {selectedBrand.name} — Performance Snapshot
              </h2>
              <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">
                {period === '7d' ? 'Past 7 days' : period === '30d' ? 'Past 30 days' : 'Past 90 days'} ·
                Mock demo report · Africa/Lagos
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {selectedBrand.connectedPlatforms.map((p) => (
              <PlatformIcon key={p} platform={p} size="sm" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3]">Total reach</p>
            <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums mt-1">
              {formatCompactNumber(analytics.totalReach)}
            </p>
            <p className="text-xs font-medium text-[#15803D] dark:text-[#4ADE80] mt-0.5">
              {formatDeltaPercent(analytics.reachDelta)} vs prior
            </p>
          </div>
          <div>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3]">Engagement rate</p>
            <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums mt-1">
              {analytics.engagementRate.toFixed(1)}%
            </p>
            <p className="text-xs font-medium text-[#15803D] dark:text-[#4ADE80] mt-0.5">
              {formatDeltaPercent(analytics.engagementDelta)} vs prior
            </p>
          </div>
          <div>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3]">Follower growth</p>
            <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums mt-1">
              {formatDeltaPercent(analytics.followersDelta)}
            </p>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">
              {formatCompactNumber(analytics.totalFollowers)} total
            </p>
          </div>
          <div>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3]">Published posts</p>
            <p className="font-display text-2xl font-semibold text-[#142238] dark:text-white tabular-nums mt-1">
              {analytics.publishedPosts}
            </p>
            <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">{analytics.scheduledPosts} scheduled next</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#EDF0F5] dark:border-[#263954]">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#142238] dark:text-white mb-3">Engagement Trajectory</p>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.series} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#263954' : '#EDF0F5'} vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: isDark ? '#96A9C3' : '#6C7789' }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={(v) => formatCompactNumber(Number(v))} tick={{ fontSize: 11, fill: isDark ? '#96A9C3' : '#6C7789' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#0D1626' : '#142238',
                      border: isDark ? '1px solid #2C415F' : 'none',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="engagement" fill="#FF6B61" radius={[5, 5, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#142238] dark:text-white mb-3">Top Content Highlights</p>
            <ul className="divide-y divide-[#F0F3F7] dark:divide-[#20334D]">
              {topPosts.map((post) => (
                <li key={post.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#142238] dark:text-white truncate">{post.title}</p>
                    <p className="text-xs text-[#6C7789] dark:text-[#96A9C3] tabular-nums">
                      {formatCompactNumber(post.metrics?.reach ?? 0)} reach ·{' '}
                      {(post.metrics?.engagementRate ?? 0).toFixed(1)}% eng.
                    </p>
                  </div>
                  <PlatformIcon platform={post.platforms[0]} size="xs" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Saved reports archive */}
      <div className="space-y-3">
        <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
          Saved Reports for {selectedBrand.name}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {brandReports.map((rep) => (
            <Card key={rep.id} className="p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="w-9 h-9 rounded-lg bg-[#F0F3F7] text-[#142238] dark:bg-[#20334D] dark:text-[#FF857D] flex items-center justify-center shrink-0">
                    <FileBarChart2 className="w-4 h-4" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D] dark:text-[#4ADE80]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Ready
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-[#142238] dark:text-white mt-3">
                  {rep.title}
                </h3>
                <p className="text-xs text-[#6C7789] dark:text-[#96A9C3] mt-0.5">
                  {rep.periodLabel} · Generated {rep.generatedAt}
                </p>
                <p className="text-xs text-[#4B5668] dark:text-[#B5C4D8] leading-relaxed mt-3">{rep.highlight}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
                <div className="flex items-center gap-1">
                  {rep.platforms.map((p) => (
                    <PlatformIcon key={p} platform={p} size="xs" />
                  ))}
                </div>
                <Button variant="outline" size="sm" onClick={() => setExportModalOpen(true)}>
                  <Download className="w-3.5 h-3.5" />
                  <span>Preview PDF</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal
        open={exportModalOpen}
        onOpenChange={setExportModalOpen}
        title="Export Report Preview (Demo)"
        description="PDF generation will be connected by the backend team. You can preview the summary output below."
        maxWidthClass="max-w-md"
      >
        <div className="space-y-4">
          <div className="rounded-xl bg-[#F7F8FA] border border-[#E4E8EF] dark:bg-[#0D1626] dark:border-[#2C415F] p-4 text-xs text-[#374151] dark:text-[#DCE5F2] space-y-1.5">
            <p className="font-semibold text-[#142238] dark:text-white">{selectedBrand.name} Social Summary</p>
            <p>Period: {period === '7d' ? 'Last 7 days' : period === '30d' ? 'Last 30 days' : 'Last 90 days'}</p>
            <p>Reach: {formatCompactNumber(analytics.totalReach)} ({formatDeltaPercent(analytics.reachDelta)})</p>
            <p>Engagement rate: {analytics.engagementRate.toFixed(1)}%</p>
            <p>Published posts: {analytics.publishedPosts}</p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setExportModalOpen(false)}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setExportModalOpen(false);
                notify({
                  title: 'Demo: Export preview queued',
                  description: 'No backend PDF job was triggered.',
                  tone: 'info',
                });
              }}
            >
              Confirm demo export
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
