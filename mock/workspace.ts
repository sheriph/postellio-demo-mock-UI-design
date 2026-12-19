import type {
  ActivityItem,
  BillingInvoice,
  ComingSoonFeature,
  NotificationItem,
  ReportItem,
  SubscriptionPlan,
} from '@/types/postellio';

export const MOCK_REPORTS: ReportItem[] = [
  {
    id: 'rep-ub-1',
    brandId: 'brand-urban-bites',
    title: 'December Mid-Month Performance Summary',
    periodLabel: 'Dec 1 – Dec 19, 2026',
    generatedAt: 'Today, 08:30 AM',
    platforms: ['instagram', 'facebook', 'tiktok'],
    totalReach: 486200,
    engagementRate: 6.4,
    followerGrowth: 8.4,
    publishedPosts: 34,
    highlight: 'Friday evening grill reels drove 41% of total reach and 3x more link clicks.',
    status: 'ready',
  },
  {
    id: 'rep-ub-2',
    brandId: 'brand-urban-bites',
    title: 'November Monthly Brand Digest',
    periodLabel: 'Nov 1 – Nov 30, 2026',
    generatedAt: 'Dec 1, 2026',
    platforms: ['instagram', 'facebook', 'tiktok'],
    totalReach: 412900,
    engagementRate: 5.9,
    followerGrowth: 6.8,
    publishedPosts: 29,
    highlight: 'Sunday brunch posts recorded the highest save-to-impression ratio all quarter.',
    status: 'ready',
  },
  {
    id: 'rep-nf-1',
    brandId: 'brand-nova-fashion',
    title: 'Harmattan Capsule Launch Snapshot',
    periodLabel: 'Dec 1 – Dec 19, 2026',
    generatedAt: 'Yesterday',
    platforms: ['instagram', 'tiktok', 'linkedin'],
    totalReach: 642000,
    engagementRate: 8.2,
    followerGrowth: 11.4,
    publishedPosts: 38,
    highlight: 'Editorial tailoring carousels averaged 1,210 saves across Instagram.',
    status: 'ready',
  },
  {
    id: 'rep-ts-1',
    brandId: 'brand-techsphere',
    title: 'Q4 Developer Community Report',
    periodLabel: 'Oct 1 – Dec 19, 2026',
    generatedAt: 'Dec 18, 2026',
    platforms: ['linkedin', 'youtube', 'instagram'],
    totalReach: 694000,
    engagementRate: 5.1,
    followerGrowth: 18.2,
    publishedPosts: 68,
    highlight: 'LinkedIn engineering breakdowns accounted for 62% of qualified referral visits.',
    status: 'ready',
  },
  {
    id: 'rep-gl-1',
    brandId: 'brand-greenlife',
    title: 'Monthly Botanicals Engagement Digest',
    periodLabel: 'Nov 19 – Dec 19, 2026',
    generatedAt: 'Today, 07:15 AM',
    platforms: ['instagram', 'facebook', 'youtube'],
    totalReach: 168400,
    engagementRate: 7.1,
    followerGrowth: 8.9,
    publishedPosts: 20,
    highlight: 'Short morning ritual clips increased profile visits by 24%.',
    status: 'ready',
  },
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    brandId: 'brand-urban-bites',
    title: 'YouTube token expired',
    description: 'Reconnect Urban Bites TV to clear the failed video upload alert.',
    timeLabel: '22 mins ago',
    read: false,
    type: 'account',
    href: '/social-accounts',
  },
  {
    id: 'notif-2',
    brandId: 'brand-urban-bites',
    title: 'New reservation message',
    description: 'Tomiwa Adeyemi asked about a Saturday terrace table for 10.',
    timeLabel: '38 mins ago',
    read: false,
    type: 'inbox',
    href: '/inbox',
  },
  {
    id: 'notif-3',
    brandId: 'brand-urban-bites',
    title: 'Draft waiting for review',
    description: 'December Group Dining Packages is saved in your local drafts queue.',
    timeLabel: '3 hours ago',
    read: true,
    type: 'publishing',
    href: '/calendar',
  },
  {
    id: 'notif-4',
    brandId: 'brand-nova-fashion',
    title: 'Capsule launch trending',
    description: 'Linen Care & Tailoring Notes crossed 1,200 saves on Instagram.',
    timeLabel: '1 hour ago',
    read: false,
    type: 'report',
    href: '/analytics',
  },
];

export const MOCK_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    brandId: 'brand-urban-bites',
    actor: 'Amaka Okafor',
    action: 'scheduled',
    target: 'Weekend Smoky Jollof & Suya Platter',
    timeLabel: '24 mins ago',
    category: 'post',
  },
  {
    id: 'act-2',
    brandId: 'brand-urban-bites',
    actor: 'Tunde Bakare',
    action: 'flagged connection refresh for',
    target: 'Urban Bites TV (YouTube)',
    timeLabel: '2 hours ago',
    category: 'account',
  },
  {
    id: 'act-3',
    brandId: 'brand-urban-bites',
    actor: 'Amaka Okafor',
    action: 'resolved conversation with',
    target: 'Damilola Ogunleye',
    timeLabel: 'Yesterday',
    category: 'inbox',
  },
  {
    id: 'act-4',
    brandId: 'brand-urban-bites',
    actor: 'Postellio',
    action: 'prepared monthly preview for',
    target: 'December Mid-Month Summary',
    timeLabel: 'Yesterday',
    category: 'report',
  },
  {
    id: 'act-5',
    brandId: 'brand-nova-fashion',
    actor: 'Zainab Bello',
    action: 'scheduled',
    target: 'Harmattan Resort Capsule Drop',
    timeLabel: '45 mins ago',
    category: 'post',
  },
  {
    id: 'act-6',
    brandId: 'brand-techsphere',
    actor: 'Chidi Nwosu',
    action: 'published',
    target: 'Inside Q4 Product Reliability Metrics',
    timeLabel: 'Yesterday',
    category: 'post',
  },
  {
    id: 'act-7',
    brandId: 'brand-greenlife',
    actor: 'Amaka Okafor',
    action: 'scheduled',
    target: 'Morning Matcha & Botanical Oil Ritual',
    timeLabel: '1 hour ago',
    category: 'post',
  },
];

export const MOCK_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For solo creators & small shops',
    monthlyPriceUsd: 15,
    annualPriceUsd: 12,
    monthlyPriceNgn: 18500,
    annualPriceNgn: 14800,
    description: 'Essential scheduling and reporting for one growing brand.',
    limits: {
      brands: '1 brand',
      socialAccounts: '5 social accounts',
      teamMembers: '1 seat',
      scheduledPosts: '60 posts / month',
      reports: 'Standard summary PDF',
    },
    features: [
      'Visual content calendar',
      'Live platform post previews',
      'Core analytics overview',
      'Email support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    audience: 'For growing businesses & freelancers',
    monthlyPriceUsd: 39,
    annualPriceUsd: 32,
    monthlyPriceNgn: 48000,
    annualPriceNgn: 39000,
    description: 'Built for managers coordinating multiple brands and active inboxes.',
    limits: {
      brands: '5 brands',
      socialAccounts: '20 social accounts',
      teamMembers: '4 seats',
      scheduledPosts: 'Unlimited scheduled posts',
      reports: 'Branded monthly digests',
    },
    features: [
      'Everything in Starter',
      'Unified social inbox workspace',
      'Saved replies & tagging',
      'Custom reporting periods',
      'Priority Africa/Lagos timezone scheduling',
    ],
    highlighted: true,
  },
  {
    id: 'agency',
    name: 'Agency',
    audience: 'For marketing agencies & multi-brand teams',
    monthlyPriceUsd: 89,
    annualPriceUsd: 72,
    monthlyPriceNgn: 110000,
    annualPriceNgn: 89000,
    description: 'Full multi-brand capacity with approval queues and client-ready exports.',
    limits: {
      brands: '15 brands',
      socialAccounts: '60 social accounts',
      teamMembers: '12 seats',
      scheduledPosts: 'Unlimited scheduled posts',
      reports: 'White-label client reports',
    },
    features: [
      'Everything in Growth',
      'Client review workflows (planned)',
      'Dedicated onboarding support',
      'Role-based workspace permissions',
    ],
  },
];

export const MOCK_INVOICES: BillingInvoice[] = [
  {
    id: 'inv-1',
    date: 'Dec 1, 2026',
    planName: 'Growth Plan (Monthly · Demo)',
    amountLabel: '₦48,000',
    status: 'paid',
    invoiceNumber: 'PST-2026-1201',
  },
  {
    id: 'inv-2',
    date: 'Nov 1, 2026',
    planName: 'Growth Plan (Monthly · Demo)',
    amountLabel: '₦48,000',
    status: 'paid',
    invoiceNumber: 'PST-2026-1101',
  },
  {
    id: 'inv-3',
    date: 'Oct 1, 2026',
    planName: 'Starter Plan (Monthly · Demo)',
    amountLabel: '₦18,500',
    status: 'paid',
    invoiceNumber: 'PST-2026-1001',
  },
];

export const COMING_SOON_FEATURES: ComingSoonFeature[] = [
  {
    slug: 'ai-content-assistant',
    title: 'AI Content Assistant',
    shortLabel: 'Soon',
    tagline: 'Draft brand-voiced captions, hooks, and repurpose angles in seconds.',
    summary:
      'Turn a short campaign brief or product update into tailored drafts for Instagram, LinkedIn, TikTok, and Facebook while preserving each brand’s tone.',
    problemSolved:
      'Managing multiple client voices every week slows down writing. The assistant keeps tone guidelines attached to every brand so drafts start closer to publish-ready.',
    benefits: [
      {
        title: 'Brand voice memory',
        description: 'Generate drafts aligned with each brand’s approved vocabulary, language, and audience.',
      },
      {
        title: 'Channel-native rewrites',
        description: 'Adapt one announcement cleanly for concise Reels hooks or structured LinkedIn posts.',
      },
      {
        title: 'Review-first workflow',
        description: 'Every suggestion lands in your composer draft editor — nothing publishes automatically.',
      },
    ],
    previewHighlights: [
      'Caption variations tuned for Nigeria & global audiences',
      'Hook & CTA suggestions before scheduling',
      'One-click insert into Content Composer',
    ],
    plannedWindow: 'Planned for Stage 4',
    iconName: 'sparkles',
  },
  {
    slug: 'smartlinks',
    title: 'SmartLinks',
    shortLabel: 'Soon',
    tagline: 'A fast, brand-matched link-in-bio page connected directly to your posts.',
    summary:
      'Build clean mobile landing pages for every brand with click attribution tied back to your publishing calendar and monthly reports.',
    problemSolved:
      'Relying on separate third-party bio link tools fragments your analytics and creates extra subscriptions for small businesses.',
    benefits: [
      {
        title: 'Brand-themed pages',
        description: 'Automatically inherit each brand’s colors, typography, and social links.',
      },
      {
        title: 'Campaign click tracking',
        description: 'Measure which Instagram and TikTok posts send real traffic to menus, stores, or booking links.',
      },
      {
        title: 'Scheduled link updates',
        description: 'Swap featured campaign buttons on the exact day a new post goes live.',
      },
    ],
    previewHighlights: [
      'Custom postellio.link/yourbrand pages',
      'WhatsApp & reservation button blocks',
      'Direct click summaries inside Reports',
    ],
    plannedWindow: 'Planned for Stage 4',
    iconName: 'link',
  },
  {
    slug: 'hashtag-tracker',
    title: 'Hashtag Tracker',
    shortLabel: 'Soon',
    tagline: 'Organize hashtag sets by campaign and see which tags drive real discovery.',
    summary:
      'Save reusable hashtag groups per brand, spot repetitive tags before publishing, and compare reach performance across seasonal campaigns.',
    problemSolved:
      'Copy-pasting the same tags from phone notes makes it impossible to tell which hashtags help reach new followers versus stalling engagement.',
    benefits: [
      {
        title: 'Reusable brand libraries',
        description: 'Keep regional, event, and evergreen hashtag sets tidy inside the composer.',
      },
      {
        title: 'Reach attribution',
        description: 'Compare average impressions across posts using different tag clusters.',
      },
      {
        title: 'Overuse warnings',
        description: 'Gentle prompts when a tag set exceeds recommended platform limits.',
      },
    ],
    previewHighlights: [
      'One-click saved tag sets inside composer',
      'Campaign performance breakdown',
      'Local & industry tag collections',
    ],
    plannedWindow: 'Planned for Stage 5',
    iconName: 'hash',
  },
  {
    slug: 'competitor-analysis',
    title: 'Competitor Analysis',
    shortLabel: 'Soon',
    tagline: 'Benchmark posting cadence, format mix, and audience growth against peers.',
    summary:
      'Monitor public competitor profiles inside each brand workspace so agencies can ground monthly recommendations in clear market context.',
    problemSolved:
      'Clients regularly ask how their numbers compare to nearby competitors. Gathering those snapshots manually takes hours every month.',
    benefits: [
      {
        title: 'Side-by-side cadence view',
        description: 'See how frequently peer brands post Reels, carousels, and announcements.',
      },
      {
        title: 'Format benchmarks',
        description: 'Identify content formats earning higher engagement within your industry.',
      },
      {
        title: 'Exportable client context',
        description: 'Drop competitor summary tables directly into monthly review PDFs.',
      },
    ],
    previewHighlights: [
      'Up to 10 tracked peer accounts per brand',
      'Posting frequency heatmaps',
      'Public engagement benchmarks',
    ],
    plannedWindow: 'Planned for Stage 5',
    iconName: 'radar',
  },
  {
    slug: 'advanced-analytics',
    title: 'Advanced Analytics',
    shortLabel: 'Soon',
    tagline: 'Deep cohort breakdowns, best-time-to-post heatmaps, and custom attribution.',
    summary:
      'Move beyond summary KPIs with granular audience retention charts, campaign tagging comparisons, and exportable raw CSV datasets.',
    problemSolved:
      'Larger brands and agencies need custom slices across campaigns, quarters, and regional audiences without fighting spreadsheet exports.',
    benefits: [
      {
        title: 'Campaign roll-ups',
        description: 'Group posts across Instagram, TikTok, and LinkedIn under a single launch metric.',
      },
      {
        title: 'Optimal posting windows',
        description: 'Discover hour-by-hour activity patterns aligned to Africa/Lagos or client timezones.',
      },
      {
        title: 'Custom KPI builders',
        description: 'Save tailored chart layouts for executive and client check-ins.',
      },
    ],
    previewHighlights: [
      'Cross-brand executive rollup tables',
      'Hour-of-week engagement heatmaps',
      'Scheduled CSV & report snapshots',
    ],
    plannedWindow: 'Planned for Stage 5',
    iconName: 'bar-chart',
  },
  {
    slug: 'advanced-automation',
    title: 'Advanced Automation',
    shortLabel: 'Soon',
    tagline: 'Smart approval chains, evergreen recycling, and inbox routing rules.',
    summary:
      'Automate repetitive coordination across your agency team — from client sign-off reminders to tagging urgent delivery or booking messages.',
    problemSolved:
      'Growing teams lose time chasing post approvals across chat apps and manually re-sharing high-performing evergreen updates.',
    benefits: [
      {
        title: 'Multi-step approvals',
        description: 'Route drafts from writer to brand manager to client before a post locks for publishing.',
      },
      {
        title: 'Evergreen queues',
        description: 'Safely recycle top educational or menu posts on spaced schedules.',
      },
      {
        title: 'Inbox triage rules',
        description: 'Auto-tag incoming questions by keyword like reservation, sizing, or delivery.',
      },
    ],
    previewHighlights: [
      'Visual rule recipes without code',
      'Client approval link previews',
      'Slack & email handoff alerts',
    ],
    plannedWindow: 'Planned for Stage 6',
    iconName: 'workflow',
  },
];
