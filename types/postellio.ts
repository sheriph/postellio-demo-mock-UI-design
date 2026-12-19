export type SocialPlatform = 'instagram' | 'facebook' | 'tiktok' | 'linkedin' | 'youtube';

export type PostStatus = 'draft' | 'scheduled' | 'published' | 'failed';

export type ConnectionStatus = 'connected' | 'needs_attention' | 'expired' | 'disconnected';

export type PlatformCapability = 'publishing' | 'analytics' | 'inbox' | 'stories' | 'video';

export type DateRangeKey = '7d' | '30d' | '90d';

export type CalendarViewMode = 'month' | 'week' | 'day';

export type ConversationStatus = 'open' | 'unread' | 'resolved';

export interface Brand {
  id: string;
  name: string;
  slug: string;
  industry: string;
  description: string;
  tagline: string;
  location: string;
  timezone: string;
  avatarInitials: string;
  avatarBg: string;
  avatarText: string;
  accentColor: string;
  coverImage: string;
  website: string;
  createdAt: string;
  connectedPlatforms: SocialPlatform[];
  targetAudience: string;
  voiceTone: string;
}

export interface SocialAccount {
  id: string;
  brandId: string;
  platform: SocialPlatform;
  accountName: string;
  handle: string;
  avatarInitials: string;
  avatarBg: string;
  status: ConnectionStatus;
  followers: number;
  lastSyncedAt: string;
  statusNote?: string;
  capabilities: {
    key: PlatformCapability;
    label: string;
    available: boolean;
    note?: string;
  }[];
}

export interface PostMedia {
  id: string;
  url: string;
  type: 'image' | 'video';
  alt: string;
  aspectRatio: '1:1' | '4:5' | '16:9' | '4:3';
}

export interface PostMetrics {
  reach: number;
  impressions: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  engagementRate: number;
}

export interface Post {
  id: string;
  brandId: string;
  title: string;
  caption: string;
  hashtags: string[];
  link?: string;
  platforms: SocialPlatform[];
  status: PostStatus;
  scheduledFor: string; // ISO string
  timezone: string;
  media?: PostMedia[];
  authorName: string;
  failureReason?: string;
  metrics?: PostMetrics;
}

export interface AnalyticsPoint {
  date: string;
  label: string;
  reach: number;
  impressions: number;
  engagement: number;
  followers: number;
}

export interface PlatformAnalyticsRow {
  platform: SocialPlatform;
  followers: number;
  followerChange: number;
  reach: number | null; // null represents unsupported / unavailable metric
  impressions: number | null;
  engagementRate: number | null;
  publishedCount: number;
  unavailableReason?: string;
}

export interface AnalyticsSummary {
  brandId: string;
  range: DateRangeKey;
  totalFollowers: number;
  followersDelta: number;
  totalReach: number;
  reachDelta: number;
  totalImpressions: number;
  impressionsDelta: number;
  engagementRate: number;
  engagementDelta: number;
  publishedPosts: number;
  publishedDelta: number;
  scheduledPosts: number;
  series: AnalyticsPoint[];
  platforms: PlatformAnalyticsRow[];
  contentMix: {
    label: string;
    percentage: number;
    count: number;
    color: string;
  }[];
}

export interface Message {
  id: string;
  sender: 'customer' | 'agent';
  authorName: string;
  text: string;
  sentAt: string;
  channelNote?: string;
}

export interface Conversation {
  id: string;
  brandId: string;
  platform: SocialPlatform;
  customerName: string;
  customerHandle: string;
  customerInitials: string;
  customerAvatarBg: string;
  customerLocation: string;
  customerEmail?: string;
  customerSince: string;
  sentiment: 'positive' | 'neutral' | 'urgent';
  status: ConversationStatus;
  topic: string;
  lastMessagePreview: string;
  lastMessageAt: string;
  unreadCount: number;
  tags: string[];
  messages: Message[];
}

export interface SavedReply {
  id: string;
  title: string;
  category: string;
  body: string;
}

export interface ReportItem {
  id: string;
  brandId: string;
  title: string;
  periodLabel: string;
  generatedAt: string;
  platforms: SocialPlatform[];
  totalReach: number;
  engagementRate: number;
  followerGrowth: number;
  publishedPosts: number;
  highlight: string;
  status: 'ready' | 'scheduled';
}

export interface NotificationItem {
  id: string;
  brandId: string;
  title: string;
  description: string;
  timeLabel: string;
  read: boolean;
  type: 'publishing' | 'inbox' | 'account' | 'report';
  href: string;
}

export interface ActivityItem {
  id: string;
  brandId: string;
  actor: string;
  action: string;
  target: string;
  timeLabel: string;
  category: 'post' | 'inbox' | 'account' | 'report';
}

export interface SubscriptionPlan {
  id: 'starter' | 'growth' | 'agency';
  name: string;
  audience: string;
  monthlyPriceUsd: number;
  annualPriceUsd: number;
  monthlyPriceNgn: number;
  annualPriceNgn: number;
  description: string;
  limits: {
    brands: string;
    socialAccounts: string;
    teamMembers: string;
    scheduledPosts: string;
    reports: string;
  };
  features: string[];
  highlighted?: boolean;
}

export interface BillingInvoice {
  id: string;
  date: string;
  planName: string;
  amountLabel: string;
  status: 'paid' | 'pending';
  invoiceNumber: string;
}

export interface ComingSoonFeature {
  slug: string;
  title: string;
  shortLabel: string;
  tagline: string;
  summary: string;
  problemSolved: string;
  benefits: {
    title: string;
    description: string;
  }[];
  previewHighlights: string[];
  plannedWindow: string;
  iconName: 'sparkles' | 'link' | 'hash' | 'radar' | 'bar-chart' | 'workflow';
}
