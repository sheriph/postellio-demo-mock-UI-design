'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  addDays,
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import {
  ChevronLeft,
  ChevronRight,
  SquarePen,
  Clock,
  Trash2,
  CalendarDays,
  AlertCircle,
} from 'lucide-react';
import type { CalendarViewMode, Post, PostStatus, SocialPlatform } from '@/types/postellio';
import { usePostellio } from '@/hooks/use-postellio-state';
import {
  buildDateKey,
  filterPosts,
  formatShortDate,
  formatShortTime,
  PLATFORM_LABELS,
} from '@/lib/postellio-logic';
import { PlatformIcon, PostStatusBadge } from '@/components/shared/platform-badge';
import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  FieldLabel,
  Modal,
  PageHeader,
  SelectInput,
} from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';
import { cn } from '@/lib/utils';

const STATUS_DOT_COLOR: Record<PostStatus, string> = {
  published: 'bg-[#15803D]',
  scheduled: 'bg-[#1D4ED8]',
  draft: 'bg-[#647082]',
  failed: 'bg-[#B91C1C]',
};

export function CalendarView() {
  const { selectedBrand, posts, reschedulePost, updatePostStatus, deletePost } = usePostellio();
  const { notify } = useToast();

  // Anchor around the seeded demo date Dec 19, 2026
  const [cursorDate, setCursorDate] = useState<Date>(new Date(2026, 11, 19));
  const [viewMode, setViewMode] = useState<CalendarViewMode>('month');
  const [platformFilter, setPlatformFilter] = useState<SocialPlatform | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'all'>('all');
  const [activePost, setActivePost] = useState<Post | null>(null);
  const [draggedPostId, setDraggedPostId] = useState<string | null>(null);
  const [dropTargetKey, setDropTargetKey] = useState<string | null>(null);
  const [rescheduleDateInput, setRescheduleDateInput] = useState('');
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const visiblePosts = useMemo(
    () =>
      filterPosts(posts, {
        brandId: selectedBrand.id,
        platform: platformFilter,
        status: statusFilter,
      }),
    [posts, selectedBrand.id, platformFilter, statusFilter]
  );

  const postsByDay = useMemo(() => {
    const map = new Map<string, Post[]>();
    for (const post of visiblePosts) {
      const key = buildDateKey(post.scheduledFor);
      const list = map.get(key) ?? [];
      list.push(post);
      map.set(key, list);
    }
    return map;
  }, [visiblePosts]);

  const monthDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursorDate), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(cursorDate), { weekStartsOn: 1 });
    const days: Date[] = [];
    let curr = start;
    while (curr <= end) {
      days.push(curr);
      curr = addDays(curr, 1);
    }
    return days;
  }, [cursorDate]);

  const weekDays = useMemo(() => {
    const start = startOfWeek(cursorDate, { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [cursorDate]);

  const handleNavigate = (dir: -1 | 1) => {
    if (viewMode === 'month') {
      setCursorDate((d) => (dir === 1 ? addMonths(d, 1) : subMonths(d, 1)));
    } else if (viewMode === 'week') {
      setCursorDate((d) => addDays(d, dir * 7));
    } else {
      setCursorDate((d) => addDays(d, dir));
    }
  };

  const handleDropOnDay = (day: Date) => {
    setDropTargetKey(null);
    if (!draggedPostId) return;
    const post = posts.find((p) => p.id === draggedPostId);
    setDraggedPostId(null);
    if (!post) return;

    const existing = new Date(post.scheduledFor);
    const updated = new Date(
      day.getFullYear(),
      day.getMonth(),
      day.getDate(),
      existing.getHours(),
      existing.getMinutes()
    );
    reschedulePost(post.id, updated.toISOString());
    notify({
      title: 'Demo: Post rescheduled locally',
      description: `“${post.title}” moved to ${format(updated, 'MMM d, yyyy · HH:mm')}.`,
      tone: 'success',
    });
  };

  const openPostPreview = (post: Post) => {
    setActivePost(post);
    setRescheduleDateInput(buildDateKey(post.scheduledFor));
  };

  const activeDayPosts = postsByDay.get(buildDateKey(cursorDate)) ?? [];
  const headerLabel =
    viewMode === 'month'
      ? format(cursorDate, 'MMMM yyyy')
      : viewMode === 'week'
        ? `${format(weekDays[0], 'MMM d')} – ${format(weekDays[6], 'MMM d, yyyy')}`
        : format(cursorDate, 'EEEE, MMMM d, yyyy');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${selectedBrand.name} · Africa/Lagos`}
        title="Content Calendar"
        description="Plan, filter, and drag posts across dates in local preview mode. Click any card to inspect details or reschedule."
        actions={
          <Link
            href="/publishing"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#FF6B61] hover:bg-[#F2584D] text-white text-sm font-semibold transition-colors"
          >
            <SquarePen className="w-4 h-4" />
            <span>Schedule Post</span>
          </Link>
        }
      />

      {/* Toolbar */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Date navigation */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex items-center rounded-lg border border-[#D8DFE9] dark:border-[#2C415F] overflow-hidden">
              <button
                type="button"
                onClick={() => handleNavigate(-1)}
                aria-label="Previous period"
                className="h-9 w-9 inline-flex items-center justify-center hover:bg-[#F2F4F8] text-[#142238] dark:hover:bg-[#20334D] dark:text-[#E6EDF7] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCursorDate(new Date(2026, 11, 19))}
                className="h-9 px-3 border-x border-[#D8DFE9] dark:border-[#2C415F] text-xs font-semibold text-[#142238] dark:text-[#E6EDF7] hover:bg-[#F2F4F8] dark:hover:bg-[#20334D] cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => handleNavigate(1)}
                aria-label="Next period"
                className="h-9 w-9 inline-flex items-center justify-center hover:bg-[#F2F4F8] text-[#142238] dark:hover:bg-[#20334D] dark:text-[#E6EDF7] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white ml-1">
              {headerLabel}
            </h2>
          </div>

          {/* Filters & View mode */}
          <div className="flex flex-wrap items-center gap-2">
            <SelectInput
              aria-label="Filter by platform"
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as SocialPlatform | 'all')}
              className="h-9 text-xs"
            >
              <option value="all">All platforms</option>
              {(Object.keys(PLATFORM_LABELS) as SocialPlatform[]).map((p) => (
                <option key={p} value={p}>
                  {PLATFORM_LABELS[p]}
                </option>
              ))}
            </SelectInput>

            <SelectInput
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as PostStatus | 'all')}
              className="h-9 text-xs"
            >
              <option value="all">All statuses</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="failed">Failed</option>
            </SelectInput>

            <div
              role="tablist"
              aria-label="Calendar view mode"
              className="inline-flex items-center p-0.5 rounded-lg bg-[#F0F3F7] dark:bg-[#0D1626]"
            >
              {(['month', 'week', 'day'] as CalendarViewMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === mode}
                  onClick={() => setViewMode(mode)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer',
                    viewMode === mode
                      ? 'bg-white text-[#142238] shadow-sm dark:bg-[#20334D] dark:text-white'
                      : 'text-[#647082] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white'
                  )}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* MONTH VIEW */}
      {viewMode === 'month' ? (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[760px]">
              <div className="grid grid-cols-7 border-b border-[#E4E8EF] dark:border-[#263954] bg-[#F7F8FA] dark:bg-[#0D1626]">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                  <div
                    key={d}
                    className="px-3 py-2.5 text-xs font-semibold text-[#5F6B7E] dark:text-[#96A9C3] border-r last:border-r-0 border-[#E4E8EF] dark:border-[#263954]"
                  >
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {monthDays.map((day) => {
                  const key = buildDateKey(day);
                  const dayPosts = postsByDay.get(key) ?? [];
                  const inCurrentMonth = isSameMonth(day, cursorDate);
                  const isToday = isSameDay(day, new Date(2026, 11, 19));
                  const isDropTarget = dropTargetKey === key;

                  return (
                    <div
                      key={key}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (dropTargetKey !== key) setDropTargetKey(key);
                      }}
                      onDragLeave={() => setDropTargetKey((prev) => (prev === key ? null : prev))}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleDropOnDay(day);
                      }}
                      className={cn(
                        'min-h-[124px] p-2 border-r border-b border-[#EDF0F5] dark:border-[#20334D] transition-colors',
                        !inCurrentMonth && 'bg-[#FAFBFD] dark:bg-[#101C2F]',
                        isDropTarget && 'bg-[#FFF0EE] dark:bg-[#FF6B61]/15 ring-2 ring-inset ring-[#FF6B61]'
                      )}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={cn(
                            'text-xs font-semibold tabular-nums w-6 h-6 inline-flex items-center justify-center rounded-md',
                            isToday
                              ? 'bg-[#FF6B61] text-white'
                              : inCurrentMonth
                                ? 'text-[#202B3C] dark:text-[#E6EDF7]'
                                : 'text-[#A0AAB8] dark:text-[#556B8A]'
                          )}
                        >
                          {format(day, 'd')}
                        </span>
                        {dayPosts.length > 0 ? (
                          <span className="text-[11px] text-[#8993A3] dark:text-[#96A9C3] tabular-nums">
                            {dayPosts.length}
                          </span>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        {dayPosts.map((post) => (
                          <button
                            key={post.id}
                            type="button"
                            draggable
                            onDragStart={() => setDraggedPostId(post.id)}
                            onDragEnd={() => {
                              setDraggedPostId(null);
                              setDropTargetKey(null);
                            }}
                            onClick={() => openPostPreview(post)}
                            className="w-full text-left rounded-lg border border-[#E4E8EF] bg-white hover:border-[#142238]/30 hover:bg-[#F9FAFC] dark:border-[#2C415F] dark:bg-[#1B2C45] dark:hover:bg-[#223654] p-1.5 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <div className="flex items-center gap-1 min-w-0">
                                <span
                                  className={cn(
                                    'w-1.5 h-1.5 rounded-full shrink-0',
                                    STATUS_DOT_COLOR[post.status]
                                  )}
                                />
                                <span className="text-[11px] font-mono text-[#647082] dark:text-[#B5C4D8] tabular-nums">
                                  {formatShortTime(post.scheduledFor)}
                                </span>
                              </div>
                              <PlatformIcon platform={post.platforms[0]} size="xs" />
                            </div>
                            <p className="text-xs font-medium text-[#142238] dark:text-white truncate mt-1">
                              {post.title}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Card>
      ) : null}

      {/* WEEK VIEW */}
      {viewMode === 'week' ? (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {weekDays.map((day) => {
            const key = buildDateKey(day);
            const dayPosts = postsByDay.get(key) ?? [];
            const isToday = isSameDay(day, new Date(2026, 11, 19));
            return (
              <Card
                key={key}
                className={cn(
                  'p-3 min-h-[220px] flex flex-col',
                  isToday && 'ring-1 ring-[#FF6B61]'
                )}
              >
                <div className="flex items-baseline justify-between pb-2.5 mb-2.5 border-b border-[#E4E8EF] dark:border-[#263954]">
                  <span className="text-xs font-medium text-[#647082] dark:text-[#96A9C3]">{format(day, 'EEE')}</span>
                  <span
                    className={cn(
                      'text-sm font-display font-semibold tabular-nums',
                      isToday ? 'text-[#FF6B61]' : 'text-[#142238] dark:text-white'
                    )}
                  >
                    {format(day, 'd')}
                  </span>
                </div>
                {dayPosts.length === 0 ? (
                  <p className="text-xs text-[#A0AAB8] dark:text-[#6C82A0] py-4 text-center">No posts</p>
                ) : (
                  <div className="space-y-2">
                    {dayPosts.map((post) => (
                      <button
                        key={post.id}
                        type="button"
                        onClick={() => openPostPreview(post)}
                        className="w-full text-left rounded-lg border border-[#E4E8EF] bg-[#F9FAFC] hover:bg-white dark:border-[#2C415F] dark:bg-[#0D1626] dark:hover:bg-[#1B2C45] p-2.5 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-[11px] font-mono text-[#647082] dark:text-[#96A9C3] tabular-nums">
                            {formatShortTime(post.scheduledFor)}
                          </span>
                          <PlatformIcon platform={post.platforms[0]} size="xs" />
                        </div>
                        <p className="text-xs font-semibold text-[#142238] dark:text-white line-clamp-2">
                          {post.title}
                        </p>
                        <div className="mt-1.5">
                          <PostStatusBadge status={post.status} />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      ) : null}

      {/* DAY VIEW */}
      {viewMode === 'day' ? (
        <Card className="p-5 sm:p-6">
          {activeDayPosts.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title={`Nothing scheduled for ${format(cursorDate, 'MMMM d')}`}
              description="Create a new draft or jump to another day with scheduled content."
              action={
                <Link
                  href="/publishing"
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#FF6B61] text-white text-xs font-semibold hover:bg-[#F2584D]"
                >
                  <SquarePen className="w-3.5 h-3.5" />
                  <span>Create post</span>
                </Link>
              }
            />
          ) : (
            <div className="divide-y divide-[#EDF0F5] dark:divide-[#20334D]">
              {activeDayPosts
                .sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime())
                .map((post) => (
                  <div
                    key={post.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="sm:w-20 shrink-0 text-xs font-mono font-semibold text-[#142238] dark:text-white tabular-nums">
                      {formatShortTime(post.scheduledFor)}
                    </div>
                    {post.media?.[0] ? (
                      <img
                        src={post.media[0].url}
                        alt={post.media[0].alt}
                        referrerPolicy="no-referrer"
                        className="w-20 h-16 rounded-lg object-cover border border-[#E4E8EF] dark:border-[#263954] shrink-0"
                      />
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-[#142238] dark:text-white">{post.title}</h3>
                        <PostStatusBadge status={post.status} />
                      </div>
                      <p className="text-xs text-[#647082] dark:text-[#96A9C3] line-clamp-2 mt-1">{post.caption}</p>
                      <div className="flex items-center gap-1.5 mt-2">
                        {post.platforms.map((p) => (
                          <PlatformIcon key={p} platform={p} size="xs" />
                        ))}
                        <span className="text-xs text-[#6C7789] dark:text-[#96A9C3] ml-1">· {post.authorName}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => openPostPreview(post)}>
                      Preview
                    </Button>
                  </div>
                ))}
            </div>
          )}
        </Card>
      ) : null}

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-5 text-xs text-[#5F6B7E] dark:text-[#96A9C3]">
        <span className="font-medium text-[#142238] dark:text-white">Status key:</span>
        {(['scheduled', 'published', 'draft', 'failed'] as PostStatus[]).map((s) => (
          <span key={s} className="inline-flex items-center gap-1.5 capitalize">
            <span className={cn('w-2 h-2 rounded-full', STATUS_DOT_COLOR[s])} />
            <span>{s}</span>
          </span>
        ))}
        <span className="text-[#8993A3] dark:text-[#8CA0BC]">· Tip: Drag post chips between days in Month view</span>
      </div>

      {/* Post detail & reschedule modal */}
      <Modal
        open={Boolean(activePost)}
        onOpenChange={(open) => {
          if (!open) setActivePost(null);
        }}
        title={activePost?.title ?? 'Post preview'}
        description={
          activePost
            ? `${selectedBrand.name} · ${formatShortDate(activePost.scheduledFor)} at ${formatShortTime(activePost.scheduledFor)} (${activePost.timezone})`
            : undefined
        }
        maxWidthClass="max-w-xl"
      >
        {activePost ? (
          <div className="space-y-5">
            {activePost.media?.[0] ? (
              <img
                src={activePost.media[0].url}
                alt={activePost.media[0].alt}
                referrerPolicy="no-referrer"
                className="w-full h-56 rounded-xl object-cover border border-[#E4E8EF]"
              />
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {activePost.platforms.map((p) => (
                  <PlatformIcon key={p} platform={p} size="sm" />
                ))}
                <span className="text-xs text-[#647082] ml-1">
                  {activePost.platforms.map((p) => PLATFORM_LABELS[p]).join(', ')}
                </span>
              </div>
              <PostStatusBadge status={activePost.status} />
            </div>

            {activePost.failureReason ? (
              <div className="flex items-start gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-3 text-xs text-[#991B1B]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>{activePost.failureReason}</p>
              </div>
            ) : null}

            <div>
              <p className="text-sm text-[#202B3C] dark:text-[#E6EDF7] leading-relaxed whitespace-pre-wrap">
                {activePost.caption}
              </p>
              {activePost.hashtags.length > 0 ? (
                <p className="text-xs text-[#1D4ED8] dark:text-[#60A5FA] mt-2">{activePost.hashtags.join(' ')}</p>
              ) : null}
            </div>

            <div className="pt-4 border-t border-[#E4E8EF] dark:border-[#263954] grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
              <div>
                <FieldLabel htmlFor="reschedule-date">Reschedule date (local preview)</FieldLabel>
                <input
                  id="reschedule-date"
                  type="date"
                  value={rescheduleDateInput}
                  onChange={(e) => setRescheduleDateInput(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#D8DFE9] bg-white px-3 text-sm text-[#202B3C] dark:border-[#2C415F] dark:bg-[#0D1626] dark:text-[#E6EDF7]"
                />
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="navy"
                  size="md"
                  className="flex-1"
                  onClick={() => {
                    if (!rescheduleDateInput) return;
                    const existing = new Date(activePost.scheduledFor);
                    const [y, m, d] = rescheduleDateInput.split('-').map(Number);
                    const updated = new Date(y, m - 1, d, existing.getHours(), existing.getMinutes());
                    reschedulePost(activePost.id, updated.toISOString());
                    setActivePost({ ...activePost, scheduledFor: updated.toISOString() });
                    notify({
                      title: 'Demo: Post rescheduled locally',
                      description: `Moved to ${format(updated, 'MMM d, yyyy')}.`,
                      tone: 'success',
                    });
                  }}
                >
                  <Clock className="w-4 h-4" />
                  <span>Move date</span>
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E4E8EF] dark:border-[#263954]">
              <Button
                variant="outline"
                size="sm"
                className="text-[#B91C1C] border-[#FECACA] hover:bg-[#FEF2F2] dark:text-[#FCA5A5] dark:border-[#7F1D1D] dark:hover:bg-[#7F1D1D]/20"
                onClick={() => setConfirmDeleteOpen(true)}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete draft</span>
              </Button>
              <div className="flex items-center gap-2">
                {activePost.status !== 'scheduled' ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      updatePostStatus(activePost.id, 'scheduled');
                      setActivePost({ ...activePost, status: 'scheduled' });
                      notify({
                        title: 'Demo: Status set to scheduled',
                        description: 'Local preview updated. Nothing sent to external platforms.',
                        tone: 'info',
                      });
                    }}
                  >
                    Mark scheduled
                  </Button>
                ) : null}
                <Button variant="primary" size="sm" onClick={() => setActivePost(null)}>
                  Done
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={confirmDeleteOpen}
        onOpenChange={setConfirmDeleteOpen}
        title="Delete post from local preview?"
        description="This removes the mock post from your current browser session only."
        confirmLabel="Delete post"
        destructive
        onConfirm={() => {
          if (activePost) {
            deletePost(activePost.id);
            setActivePost(null);
            notify({
              title: 'Demo: Post removed locally',
              tone: 'info',
            });
          }
        }}
      />
    </div>
  );
}
