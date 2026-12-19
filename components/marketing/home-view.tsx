'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarDays,
  Check,
  Clock,
  FileBarChart2,
  FolderKanban,
  Globe2,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  PenSquare,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PlatformLabel } from '@/components/shared/platform-badge';
import { PricingCards } from '@/components/marketing/pricing-cards';
import { FaqAccordion } from '@/components/marketing/faq-accordion';
import { ContactForm } from '@/components/marketing/contact-form';
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL_PLACEHOLDER,
  OPERATOR_LEGAL_NAME,
} from '@/config/pricing';
import { usePostellio } from '@/hooks/use-postellio-state';
import type { SocialPlatform } from '@/types/postellio';
import { cn } from '@/lib/utils';

const SUPPORTED_PLATFORMS: SocialPlatform[] = [
  'facebook',
  'instagram',
  'tiktok',
  'linkedin',
  'youtube',
];

const SHOWCASE_TABS = [
  {
    id: 'overview',
    label: 'Dashboard Overview',
    title: 'See every brand’s momentum at a glance',
    description:
      'Review scheduled posts, performance trends, upcoming queue items, and channel breakdowns inside a single workspace built for calm daily execution.',
    src: '/images/showcase-overview.png',
    alt: 'Postellio dashboard overview showing performance metrics, trend chart, and upcoming posts',
  },
  {
    id: 'calendar',
    label: 'Content Calendar',
    title: 'Plan weeks of publishing without spreadsheets',
    description:
      'Switch between month, week, and day views, spot content gaps early, and reschedule campaigns across channels without losing context.',
    src: '/images/showcase-calendar.png',
    alt: 'Postellio visual content calendar displaying scheduled posts across social channels',
  },
  {
    id: 'publishing',
    label: 'Publishing Composer',
    title: 'Write once and preview how it lands',
    description:
      'Select target platforms, attach campaign media, pick a schedule slot, and check live channel previews before anything enters your queue.',
    src: '/images/showcase-publishing.png',
    alt: 'Postellio publishing composer with platform selector, caption editor, and live preview',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Create your brand workspace',
    description: 'Set up an isolated space for your business or each client brand you manage.',
  },
  {
    step: '02',
    title: 'Connect social accounts',
    description: 'Link Facebook, Instagram, TikTok, LinkedIn, and YouTube profiles where supported.',
  },
  {
    step: '03',
    title: 'Draft and schedule content',
    description: 'Compose posts, preview captions, and slot campaigns into your visual publishing calendar.',
  },
  {
    step: '04',
    title: 'Manage incoming conversations',
    description: 'Review and reply to messages from connected channels in one organized inbox.',
  },
  {
    step: '05',
    title: 'Track results and share reports',
    description: 'Spot what resonates across platforms and prepare clear summaries for stakeholders.',
  },
];

const BENEFITS = [
  {
    icon: FolderKanban,
    title: 'Built for multi-brand clarity',
    description:
      'Keep drafts, calendars, metrics, and messages cleanly separated per brand so client work never crosses wires.',
  },
  {
    icon: Clock,
    title: 'Structured daily execution',
    description:
      'Replace scattered spreadsheets, chat threads, and tabs with one predictable rhythm for planning and publishing.',
  },
  {
    icon: Globe2,
    title: 'Rooted in Africa, ready globally',
    description:
      'Designed with Nigeria and African agencies in mind, with transparent naira pricing and global workflow quality.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest platform capabilities',
    description:
      'Clearly surfaces what each social network supports via official APIs so your team always knows what to expect.',
  },
];

export function HomeView() {
  const { isAuthenticated } = usePostellio();
  const [activeTab, setActiveTab] = useState<(typeof SHOWCASE_TABS)[number]['id']>('overview');
  const currentShowcase =
    SHOWCASE_TABS.find((t) => t.id === activeTab) ?? SHOWCASE_TABS[0];

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E4E8EF] bg-white dark:border-[#20334D] dark:bg-[#0D1626]">
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Social Media Management Workspace</span>
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-[#142238] sm:text-5xl lg:text-[52px] lg:leading-[1.08] text-balance dark:text-white">
                Your Entire Social Media Workflow. One Powerful Workspace.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#526075] sm:text-lg dark:text-[#B5C4D8]">
                Plan campaigns, manage multiple brands, schedule posts across channels, review performance analytics, and handle conversations without juggling disconnected tools.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {isAuthenticated ? (
                  <Link
                    href="/dashboard"
                    className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#FF6B61] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#F2584D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] focus-visible:ring-offset-2"
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <Link
                    href="/register"
                    className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#FF6B61] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#F2584D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] focus-visible:ring-offset-2"
                  >
                    <span>Start Free</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}

                <a
                  href="#features"
                  onClick={(e) => scrollToSection(e, 'features')}
                  className="inline-flex h-12 items-center gap-2 rounded-lg border border-[#D8DFE9] bg-white px-5 text-sm font-semibold text-[#142238] transition-colors hover:bg-[#F7F8FA] dark:border-[#2C415F] dark:bg-[#142238] dark:text-[#E6EDF7] dark:hover:bg-[#20334D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61]"
                >
                  <span>Explore Features</span>
                </a>
              </div>

              <p className="text-xs text-[#647082] dark:text-[#96A9C3]">
                Start on the Free plan at ₦0 · Pro plan is ₦10,000/month with 3 months free.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-2xl border border-[#DCE2EC] bg-[#F2F4F8] shadow-2xl dark:border-[#263954] dark:bg-[#101C2F]">
                <div className="flex items-center justify-between border-b border-[#DCE2EC] bg-white px-4 py-2.5 dark:border-[#20334D] dark:bg-[#142238]">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#2C415F]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#2C415F]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#2C415F]" />
                  </div>
                  <span className="text-[11px] font-medium text-[#647082] dark:text-[#96A9C3]">
                    app.postellio.com/dashboard
                  </span>
                  <span className="w-8" aria-hidden="true" />
                </div>
                <div className="relative aspect-[16/10] w-full bg-[#F7F8FA] dark:bg-[#0D1626]">
                  <Image
                    src="/images/showcase-overview.png"
                    alt="Postellio dashboard workspace preview"
                    width={1440}
                    height={900}
                    priority
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Supported Platforms Band */}
      <section className="border-b border-[#E4E8EF] bg-[#F7F8FA] dark:border-[#20334D] dark:bg-[#101C2F]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
            Built for the platforms your audience uses
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {SUPPORTED_PLATFORMS.map((platform) => (
              <PlatformLabel
                key={platform}
                platform={platform}
                className="text-sm font-semibold"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
          <div className="rounded-2xl border border-[#E4E8EF] bg-white p-8 dark:border-[#263954] dark:bg-[#101C2F]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
              The challenge
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#142238] dark:text-white">
              Social media work breaks down across too many tabs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
              Captions live in docs. Schedules live in spreadsheets. Approvals hide in chat threads. Analytics require opening five native apps just to answer one client question.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[#4B5668] dark:text-[#C2CFE1]">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#94A3B8] shrink-0" />
                <span>Missed posting windows when switching between client accounts</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#94A3B8] shrink-0" />
                <span>Inconsistent brand voice across Instagram, Facebook, TikTok, and LinkedIn</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#94A3B8] shrink-0" />
                <span>Hours lost gathering screenshots for monthly reporting</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#142238] bg-[#142238] p-8 text-white dark:border-[#2C415F] dark:bg-[#142238]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
              The Postellio approach
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">
              One structured workspace for every brand you run
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2CFE1]">
              Postellio gathers publishing, visual scheduling, brand isolation, analytics, unified messaging, and reporting into a calm, fast interface your whole workflow can rely on.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[#E6EDF7]">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#FF6B61] shrink-0" />
                <span>Dedicated brand workspaces with instant sidebar switching</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#FF6B61] shrink-0" />
                <span>Shared publishing calendar connected directly to your composer</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#FF6B61] shrink-0" />
                <span>Clear metrics and report previews ready for client check-ins</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Core Features — Visually varied bento grid */}
      <section
        id="features"
        className="scroll-mt-16 border-t border-[#E4E8EF] bg-white py-20 dark:border-[#20334D] dark:bg-[#101C2F]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
              Core Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white">
              Everything needed from first draft to final report
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
              Designed as one connected system so teams spend less time copying between tools and more time publishing work that resonates.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {/* Wide card: Publishing */}
            <div className="md:col-span-7 rounded-2xl border border-[#E4E8EF] bg-[#F7F8FA] p-7 dark:border-[#263954] dark:bg-[#142238]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#142238] border border-[#E4E8EF] dark:bg-[#20334D] dark:border-[#2C415F] dark:text-[#FF6B61]">
                <PenSquare className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#142238] dark:text-white">
                Publishing Composer
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                Draft captions, attach campaign visuals, target multiple social channels at once, and inspect live previews before scheduling or saving to drafts.
              </p>
            </div>

            {/* Narrow card: Multi-Brand */}
            <div className="md:col-span-5 rounded-2xl border border-[#E4E8EF] bg-white p-7 dark:border-[#263954] dark:bg-[#0D1626]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE5E1] text-[#B4332A] dark:bg-[#FF6B61]/15 dark:text-[#FF958E]">
                <Layers className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#142238] dark:text-white">
                Multi-Brand Workspaces
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                Switch seamlessly between client or business brands while keeping posts, calendars, analytics, and inbox conversations strictly separated.
              </p>
            </div>

            {/* Narrow card: Calendar */}
            <div className="md:col-span-5 rounded-2xl border border-[#E4E8EF] bg-white p-7 dark:border-[#263954] dark:bg-[#0D1626]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#1D4ED8] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
                <CalendarDays className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#142238] dark:text-white">
                Visual Content Calendar
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                Map out campaigns across month, week, and day views. Spot gaps early, filter by platform or status, and keep your publishing cadence steady.
              </p>
            </div>

            {/* Wide card: Analytics */}
            <div className="md:col-span-7 rounded-2xl border border-[#E4E8EF] bg-[#F7F8FA] p-7 dark:border-[#263954] dark:bg-[#142238]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#142238] border border-[#E4E8EF] dark:bg-[#20334D] dark:border-[#2C415F] dark:text-[#FF6B61]">
                <BarChart3 className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#142238] dark:text-white">
                Performance Analytics
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                Compare engagement, reach, and audience trends across connected platforms so you know which topics and formats deserve your next campaign.
              </p>
            </div>

            {/* Equal pair: Inbox + Reports */}
            <div className="md:col-span-6 rounded-2xl border border-[#E4E8EF] bg-white p-7 dark:border-[#263954] dark:bg-[#0D1626]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D] dark:bg-[#22C55E]/15 dark:text-[#4ADE80]">
                <MessageSquare className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#142238] dark:text-white">
                Unified Inbox
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                Keep incoming comments and direct messages organized in a three-column workspace with status filters and saved reply templates.
              </p>
            </div>

            <div className="md:col-span-6 rounded-2xl border border-[#E4E8EF] bg-white p-7 dark:border-[#263954] dark:bg-[#0D1626]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#FBBF24]">
                <FileBarChart2 className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-[#142238] dark:text-white">
                Structured Reports
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                Package channel performance, highlights, and publishing summaries into clean, stakeholder-ready report views without manual formatting.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <a
              href="#preview"
              onClick={(e) => scrollToSection(e, 'preview')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142238] hover:text-[#FF6B61] dark:text-white dark:hover:text-[#FF6B61] transition-colors"
            >
              <span>See these capabilities inside the workspace</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* How It Works — 5 Steps */}
      <section
        id="how-it-works"
        className="scroll-mt-16 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
            How It Works
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white">
            From setup to scheduled campaigns in five clear steps
          </h2>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {WORKFLOW_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-2xl border border-[#E4E8EF] bg-white p-6 dark:border-[#263954] dark:bg-[#101C2F]"
            >
              <span className="font-mono text-xs font-semibold text-[#FF6B61]">{item.step}</span>
              <h3 className="mt-3 font-display text-base font-semibold text-[#142238] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5F6B7E] dark:text-[#96A9C3]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Product Showcase — Real Browser Screenshots */}
      <section
        id="preview"
        className="scroll-mt-16 border-y border-[#E4E8EF] bg-[#142238] py-20 text-white dark:border-[#20334D] dark:bg-[#101C2F]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
                Inside the Workspace
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Preview the real Postellio interface
              </h2>
              <p className="mt-3 text-base text-[#C2CFE1]">
                Switch between the core views used daily to plan, compose, and review brand content.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Product showcase views"
              className="flex flex-wrap gap-2"
            >
              {SHOWCASE_TABS.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] cursor-pointer',
                      active
                        ? 'bg-[#FF6B61] text-white'
                        : 'bg-white/10 text-[#DCE5F2] hover:bg-white/15'
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-[#0D1626] shadow-2xl">
            <div className="flex flex-col gap-2 border-b border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {currentShowcase.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#B5C4D8]">{currentShowcase.description}</p>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#FF6B61] hover:underline"
              >
                <span>Open live preview</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[#F7F8FA]">
              <Image
                src={currentShowcase.src}
                alt={currentShowcase.alt}
                width={1440}
                height={900}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits — Qualitative only, no invented stats */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
            Why Teams Choose Postellio
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white">
            Practical discipline for modern social media teams
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-[#E4E8EF] bg-white p-6 dark:border-[#263954] dark:bg-[#101C2F]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-[#142238] dark:text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6B7E] dark:text-[#96A9C3]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing Section — Strictly Free & Pro */}
      <section
        id="pricing"
        className="scroll-mt-16 border-t border-[#E4E8EF] bg-white py-20 dark:border-[#20334D] dark:bg-[#101C2F]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
              Launch Pricing
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white">
              Simple, transparent plans to start with
            </h2>
            <p className="mt-3 text-base text-[#526075] dark:text-[#B5C4D8]">
              Begin with the Free plan or step up to Pro with our 3 months free launch offer.
            </p>
          </div>
          <PricingCards />
        </div>
      </section>

      {/* FAQ Section — All 8 exact questions */}
      <section
        id="faq"
        className="scroll-mt-16 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white">
            Answers before you get started
          </h2>
        </div>
        <FaqAccordion />
      </section>

      {/* Combined About & Contact Section */}
      <section
        id="about-contact"
        className="scroll-mt-16 border-t border-[#E4E8EF] bg-white py-20 dark:border-[#20334D] dark:bg-[#101C2F]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
                  About & Contact
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142238] sm:text-4xl dark:text-white text-balance">
                  Built in Lagos for teams managing brands everywhere
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                  Postellio is developed and operated by {OPERATOR_LEGAL_NAME} for digital marketers, freelance social media managers, small and medium-sized businesses, and growing agencies.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                  We believe social media teams deserve calm, structured software rooted in local practicality with transparent naira pricing and global product quality. Reach out with questions about multi-brand workflows or our launch plans.
                </p>
              </div>

              <div className="space-y-4 border-t border-[#E4E8EF] pt-6 dark:border-[#20334D]">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61] shrink-0">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL_PLACEHOLDER}`}
                      className="text-sm font-medium text-[#142238] hover:text-[#FF6B61] dark:text-white transition-colors"
                    >
                      {CONTACT_EMAIL_PLACEHOLDER}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61] shrink-0">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
                      Address
                    </p>
                    <p className="text-sm font-medium text-[#142238] dark:text-white">
                      {CONTACT_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61] shrink-0">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
                      Operated by
                    </p>
                    <p className="text-sm font-medium text-[#142238] dark:text-white">
                      {OPERATOR_LEGAL_NAME}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61] shrink-0">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
                      Hours
                    </p>
                    <p className="text-sm text-[#4B5668] dark:text-[#B5C4D8]">
                      Monday – Friday, 9:00 AM – 5:00 PM WAT
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-[#E4E8EF] bg-[#142238] py-20 text-white dark:border-[#20334D] dark:bg-[#0D1626]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            Bring your social media workflow together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#C2CFE1]">
            Organize brands, schedule posts, track performance, and keep conversations moving from one calm workspace.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={isAuthenticated ? '/dashboard' : '/register'}
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#FF6B61] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#F2584D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] focus-visible:ring-offset-2 focus-visible:ring-offset-[#142238]"
            >
              <span>{isAuthenticated ? 'Go to Dashboard' : 'Start Free Today'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#about-contact"
              onClick={(e) => scrollToSection(e, 'about-contact')}
              className="inline-flex h-12 items-center rounded-lg border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Talk to Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
