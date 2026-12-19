export const OPERATOR_LEGAL_NAME = 'KHASHEF INTEGRATED SOLUTIONS';
export const CONTACT_EMAIL_PLACEHOLDER = 'info@postellio.com';
export const CONTACT_ADDRESS = 'Ikeja, Lagos';
export const APP_COPYRIGHT_YEAR = '2026';

export interface LaunchPlan {
  id: 'free' | 'pro';
  name: string;
  priceNgn: number;
  priceLabel: string;
  cadenceLabel: string;
  promoBadge?: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  features: string[];
}

export const LAUNCH_PLANS: LaunchPlan[] = [
  {
    id: 'free',
    name: 'Free',
    priceNgn: 0,
    priceLabel: '₦0',
    cadenceLabel: 'forever',
    summary: 'Everything a solo creator or small business needs to start organizing content in one place.',
    ctaLabel: 'Start Free',
    ctaHref: '/register',
    features: [
      '1 brand workspace',
      'Connect core social channels',
      'Content composer & post drafts',
      'Visual publishing calendar',
      'Essential overview analytics',
      'Basic inbox conversation preview',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    priceNgn: 10000,
    priceLabel: '₦10,000',
    cadenceLabel: '/month',
    promoBadge: '3 MONTHS FREE',
    summary: 'Built for growing brands, social media managers, and agencies managing multiple clients.',
    ctaLabel: 'Start Free',
    ctaHref: '/register',
    highlighted: true,
    features: [
      'Multiple brand workspaces',
      'Expanded social account connections',
      'Full publishing calendar with drag-and-drop rescheduling',
      'Cross-platform analytics & performance comparisons',
      'Unified inbox with saved replies & filtering',
      'Stakeholder-ready report previews',
      'Priority onboarding support',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 'what-is-postellio',
    question: 'What is Postellio?',
    answer:
      'Postellio is a social media management platform that helps digital marketers, creators, small businesses, and agencies plan posts, manage multiple brands, track analytics, handle conversations, and prepare reports from one organized workspace.',
  },
  {
    id: 'which-platforms',
    question: 'Which social media platforms are supported?',
    answer:
      'Postellio is designed for Facebook, Instagram, TikTok, LinkedIn, and YouTube. Specific publishing, analytics, and messaging capabilities vary based on each platform’s official API permissions.',
  },
  {
    id: 'free-plan',
    question: 'Is there a free plan?',
    answer:
      'Yes. Postellio offers a Free plan at ₦0 so you can explore the workspace and manage your publishing workflow before upgrading.',
  },
  {
    id: 'pro-plan-cost',
    question: 'How much does the Pro plan cost?',
    answer:
      'The Pro plan is ₦10,000/month and includes a 3 MONTHS FREE launch offer.',
  },
  {
    id: 'manage-multiple-brands',
    question: 'Can I manage multiple brands?',
    answer:
      'Yes. Postellio is built around isolated brand workspaces so you can switch between client or business brands without mixing drafts, calendars, analytics, or conversations.',
  },
  {
    id: 'agencies-and-teams',
    question: 'Is Postellio suitable for agencies and social media managers?',
    answer:
      'Yes. Agencies, freelancers, and marketing teams can organize multiple client brands, schedule content ahead in one calendar, monitor performance trends, and prepare clear reporting summaries.',
  },
  {
    id: 'international-customers',
    question: 'Can international customers use Postellio?',
    answer:
      'Yes. While Postellio is built with Nigeria and African markets in mind, the platform is designed to be practical and affordable for teams and businesses worldwide.',
  },
  {
    id: 'data-security',
    question: 'Is my social media data secure?',
    answer:
      'Postellio is designed to connect through official social platform permissions and follow strict workspace isolation practices. Note that this frontend preview uses local demo data only and does not connect to live accounts.',
  },
];
