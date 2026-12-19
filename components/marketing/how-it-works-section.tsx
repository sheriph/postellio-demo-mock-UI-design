'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type AvatarTone = 'coral' | 'blue' | 'purple';
type BadgeTone = 'green' | 'coral' | 'neutral';

interface Step {
  num: string;
  title: string;
  description: string;
  pill: string;
}

const STEPS: Step[] = [
  {
    num: '01',
    title: 'Create your brand workspace',
    description: 'Set up an isolated space for your business or each client brand you manage.',
    pill: 'Workspace Switcher',
  },
  {
    num: '02',
    title: 'Connect social accounts',
    description:
      'Link Facebook, Instagram, TikTok, LinkedIn, and YouTube profiles where supported.',
    pill: 'Channel Connections',
  },
  {
    num: '03',
    title: 'Draft and schedule content',
    description:
      'Compose posts, preview captions, and slot campaigns into your visual publishing calendar.',
    pill: 'Publishing Calendar',
  },
  {
    num: '04',
    title: 'Manage incoming conversations',
    description: 'Review and reply to messages from connected channels in one organized inbox.',
    pill: 'Unified Inbox',
  },
  {
    num: '05',
    title: 'Track results and share reports',
    description: 'Spot what resonates across platforms and prepare clear summaries for stakeholders.',
    pill: 'Performance Reports',
  },
];

interface ConnectionRow {
  avatar: string;
  tone: AvatarTone;
  title: string;
  sub: string;
  badge: string;
  badgeTone: BadgeTone;
}

const WORKSPACE_ROWS: ConnectionRow[] = [
  {
    avatar: 'KS',
    tone: 'coral',
    title: 'Khashef Studio',
    sub: '5 channels • 4 team members',
    badge: 'Active',
    badgeTone: 'coral',
  },
  {
    avatar: 'LE',
    tone: 'blue',
    title: 'Lagos Eats Co.',
    sub: '3 channels • Client workspace',
    badge: 'Switch',
    badgeTone: 'neutral',
  },
  {
    avatar: 'NP',
    tone: 'purple',
    title: 'NairaPay Fintech',
    sub: '4 channels • Client workspace',
    badge: 'Switch',
    badgeTone: 'neutral',
  },
];

const CHANNEL_ROWS: ConnectionRow[] = [
  {
    avatar: 'IG',
    tone: 'coral',
    title: 'Instagram Business',
    sub: '@khashef.ng',
    badge: 'Connected',
    badgeTone: 'green',
  },
  {
    avatar: 'IN',
    tone: 'blue',
    title: 'LinkedIn Company Page',
    sub: 'Khashef Integrated Solutions',
    badge: 'Connected',
    badgeTone: 'green',
  },
  {
    avatar: 'TT',
    tone: 'purple',
    title: 'TikTok & YouTube',
    sub: 'Ready to authorize',
    badge: '+ Connect',
    badgeTone: 'coral',
  },
];

const CALENDAR_SLOTS = [
  { day: 'TUE 14', post: 'Product Teaser', time: '10:00 AM WAT', highlight: true },
  { day: 'THU 16', post: 'Founder Reel', time: '02:30 PM WAT', highlight: false },
  { day: 'SAT 18', post: 'Case Study', time: '05:00 PM WAT', highlight: false },
];

const INBOX_ROWS = [
  {
    title: 'Amaka O. • Instagram DM',
    badge: 'New',
    badgeTone: 'coral' as BadgeTone,
    message: '"Hi team! Can we manage 6 client brands under the agency plan?"',
  },
  {
    title: 'Tunde A. • LinkedIn Comment',
    badge: 'Replied',
    badgeTone: 'green' as BadgeTone,
    message: '"Love that you have transparent naira pricing for local teams."',
  },
];

const REACH_BARS = [38, 55, 46, 72, 64, 95];

const AVATAR_TONES: Record<AvatarTone, string> = {
  coral: 'border-[#FF6B61]/25 bg-[#FF6B61]/12 text-[#FF6B61]',
  blue: 'border-[#38bdf8]/25 bg-[#38bdf8]/12 text-[#38bdf8]',
  purple: 'border-[#c084fc]/25 bg-[#c084fc]/12 text-[#c084fc]',
};

const BADGE_TONES: Record<BadgeTone, string> = {
  green: 'bg-[#34d399]/12 text-[#34d399]',
  coral: 'bg-[#FF6B61]/12 text-[#FF6B61]',
  neutral: 'bg-white/[0.06] text-[#94a3b8]',
};

function StageAvatar({ label, tone }: { label: string; tone: AvatarTone }) {
  return (
    <span
      className={cn(
        'grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] border text-sm font-bold',
        AVATAR_TONES[tone],
      )}
    >
      {label}
    </span>
  );
}

function StageBadge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={cn(
        'shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-semibold',
        BADGE_TONES[tone],
      )}
    >
      {children}
    </span>
  );
}

function StageCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-[14px] border border-white/[0.14] bg-[#162036] p-4', className)}>
      {children}
    </div>
  );
}

function ConnectionCard({ row }: { row: ConnectionRow }) {
  return (
    <StageCard>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <StageAvatar label={row.avatar} tone={row.tone} />
          <div>
            <div className="text-sm font-semibold text-[#f8fafc]">{row.title}</div>
            <div className="text-xs text-[#94a3b8]">{row.sub}</div>
          </div>
        </div>
        <StageBadge tone={row.badgeTone}>{row.badge}</StageBadge>
      </div>
    </StageCard>
  );
}

function WorkspacePreview() {
  return (
    <div className="space-y-3">
      {WORKSPACE_ROWS.map((row) => (
        <ConnectionCard key={row.title} row={row} />
      ))}
    </div>
  );
}

function ChannelPreview() {
  return (
    <div className="space-y-3">
      {CHANNEL_ROWS.map((row) => (
        <ConnectionCard key={row.title} row={row} />
      ))}
    </div>
  );
}

function CalendarPreview() {
  return (
    <StageCard>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-[#f8fafc]">Q4 Launch Campaign</div>
          <div className="text-xs text-[#94a3b8]">Previewing caption &amp; media across 3 channels</div>
        </div>
        <StageBadge tone="coral">Scheduled</StageBadge>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {CALENDAR_SLOTS.map((slot) => (
          <div
            key={slot.day}
            className={cn(
              'rounded-[10px] border p-3',
              slot.highlight
                ? 'border-[#FF6B61]/45 bg-[#FF6B61]/[0.06]'
                : 'border-white/10 bg-white/[0.03]',
            )}
          >
            <div className="mb-1.5 text-[11px] font-semibold text-[#64748b]">{slot.day}</div>
            <div className="mb-1 text-[12.5px] font-semibold text-[#f8fafc]">{slot.post}</div>
            <div className="text-[11px] text-[#FF6B61]">{slot.time}</div>
          </div>
        ))}
      </div>
    </StageCard>
  );
}

function InboxPreview() {
  return (
    <div className="space-y-3">
      {INBOX_ROWS.map((row) => (
        <StageCard key={row.title}>
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-[#f8fafc]">{row.title}</div>
            <StageBadge tone={row.badgeTone}>{row.badge}</StageBadge>
          </div>
          <div className="text-xs leading-relaxed text-[#94a3b8]">{row.message}</div>
        </StageCard>
      ))}
    </div>
  );
}

function ReportsPreview() {
  return (
    <StageCard>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs text-[#94a3b8]">Weekly Reach Growth</div>
          <div className="mt-0.5 text-[22px] font-bold text-[#f8fafc]">
            48,920{' '}
            <span className="text-[13px] font-semibold text-[#34d399]">+34.8%</span>
          </div>
        </div>
        <StageBadge tone="coral">Export PDF</StageBadge>
      </div>
      <div className="flex h-[110px] items-end gap-2.5 pt-4">
        {REACH_BARS.map((height, index) => (
          <div
            key={index}
            className={cn(
              'flex-1 rounded-t-[6px] rounded-b-[2px]',
              index === REACH_BARS.length - 1
                ? 'bg-[linear-gradient(180deg,#FF6B61_0%,rgba(255,107,97,0.35)_100%)]'
                : 'bg-white/[0.18]',
            )}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </StageCard>
  );
}

function StagePreview({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <WorkspacePreview />;
    case 1:
      return <ChannelPreview />;
    case 2:
      return <CalendarPreview />;
    case 3:
      return <InboxPreview />;
    default:
      return <ReportsPreview />;
  }
}

export function HowItWorksSection() {
  const [active, setActive] = useState(0);
  const total = STEPS.length;
  const current = STEPS[active];

  const goPrev = () => setActive((active - 1 + total) % total);
  const goNext = () => setActive((active + 1) % total);

  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
          How It Works
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white">
          From setup to scheduled campaigns in five clear steps
        </h2>
      </div>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_1.15fr]">
        {/* Left column: interactive stepper */}
        <div className="flex flex-col gap-2.5">
          {STEPS.map((step, index) => {
            const isActive = index === active;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActive(index)}
                aria-current={isActive ? 'step' : undefined}
                className={cn(
                  'flex w-full items-start gap-[18px] rounded-2xl border p-[18px] text-left transition-all duration-200',
                  isActive
                    ? 'border-[#FF6B61]/45 bg-white shadow-[0_12px_32px_-16px_rgba(20,34,56,0.25)] dark:border-[#FF6B61]/45 dark:bg-[#11192b] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)]'
                    : 'border-transparent hover:bg-[#142238]/[0.03] dark:hover:bg-white/[0.025]',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] border text-[13px] font-bold transition-all',
                    isActive
                      ? 'border-[#FF6B61]/40 bg-[#FF6B61]/12 text-[#FF6B61]'
                      : 'border-[#E4E8EF] bg-[#F1F4F8] text-[#8993A3] dark:border-white/10 dark:bg-white/5 dark:text-[#94a3b8]',
                  )}
                >
                  {step.num}
                </span>
                <span className="flex-1">
                  <span
                    className={cn(
                      'block text-[17px] font-semibold transition-colors',
                      isActive
                        ? 'text-[#142238] dark:text-white'
                        : 'text-[#5F6B7E] dark:text-[#94a3b8]',
                    )}
                  >
                    {step.title}
                  </span>
                  <span
                    className={cn(
                      'block overflow-hidden text-sm leading-relaxed text-[#5F6B7E] transition-all duration-300 dark:text-[#94a3b8]',
                      isActive ? 'mt-2 max-h-32 opacity-100' : 'max-h-0 opacity-0',
                    )}
                  >
                    {step.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right column: live preview stage */}
        <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[linear-gradient(165deg,#11192b_0%,#0e1526_100%)] p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(255,107,97,0.14)_0%,transparent_70%)]"
          />
          <div className="relative">
            <div className="mb-[22px] flex items-center justify-between border-b border-white/10 pb-[18px]">
              <div className="flex gap-[7px]">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-[#94a3b8]">
                {current.pill}
              </div>
            </div>

            <div className="flex min-h-[310px] flex-col justify-center">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
              >
                <StagePreview index={active} />
              </motion.div>
            </div>

            <div className="mt-[22px] flex items-center justify-between border-t border-white/10 pt-4">
              <div className="text-[12.5px] font-medium text-[#94a3b8]">
                Step {String(active + 1).padStart(2, '0')} of {String(total).padStart(2, '0')}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous step"
                  className="grid h-[34px] w-[34px] place-items-center rounded-[10px] border border-white/10 bg-white/5 text-[#f8fafc] transition-colors hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next step"
                  className="grid h-[34px] w-[34px] place-items-center rounded-[10px] border border-white/10 bg-white/5 text-[#f8fafc] transition-colors hover:bg-white/10"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}