import type {
  Conversation,
  Post,
  PostStatus,
  SocialPlatform,
} from '../types/postellio';

export const PLATFORM_LABELS: Record<SocialPlatform, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
};

export const PLATFORM_CHAR_LIMITS: Record<SocialPlatform, number> = {
  instagram: 2200,
  facebook: 63206,
  tiktok: 2200,
  linkedin: 3000,
  youtube: 5000,
};

export const PLATFORM_COLORS: Record<SocialPlatform, string> = {
  instagram: '#C13584',
  facebook: '#1877F2',
  tiktok: '#111827',
  linkedin: '#0A66C2',
  youtube: '#DC2626',
};

export interface ComposerValidationInput {
  caption: string;
  platforms: SocialPlatform[];
  hasMedia: boolean;
  mediaType?: 'image' | 'video' | 'unsupported';
  mode: 'draft' | 'schedule' | 'publish_now';
  scheduledDate?: string;
  scheduledTime?: string;
}

export interface ComposerValidationResult {
  errors: string[];
  warnings: string[];
  isValid: boolean;
}

export function formatCompactNumber(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return value.toLocaleString('en-US');
}

export function formatDeltaPercent(value: number): string {
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(1).replace(/\.0$/, '')}%`;
}

export function formatCurrency(amount: number, currency: 'NGN' | 'USD'): string {
  if (currency === 'NGN') {
    return `₦${amount.toLocaleString('en-NG')}`;
  }
  return `$${amount.toLocaleString('en-US')}`;
}

export function normalizeHashtag(raw: string): string {
  const cleaned = raw.trim().replace(/^#+/, '').replace(/\s+/g, '');
  if (!cleaned) return '';
  return `#${cleaned}`;
}

export function getTightestCharLimit(platforms: SocialPlatform[]): number {
  if (platforms.length === 0) return 2200;
  return Math.min(...platforms.map((p) => PLATFORM_CHAR_LIMITS[p]));
}

export function validatePostDraft(input: ComposerValidationInput): ComposerValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const trimmedCaption = input.caption.trim();

  if (input.platforms.length === 0) {
    errors.push('Select at least one social platform before continuing.');
  }

  if (input.mode !== 'draft' && trimmedCaption.length === 0) {
    errors.push('Add a caption before scheduling or previewing publication.');
  }

  if (input.mediaType === 'unsupported') {
    errors.push('Unsupported media format detected. Use JPG, PNG, WebP, or MP4.');
  }

  if (input.mode === 'schedule') {
    if (!input.scheduledDate || !input.scheduledTime) {
      errors.push('Choose both a date and time for scheduled delivery.');
    }
  }

  if (input.platforms.includes('instagram') && !input.hasMedia) {
    if (input.mode !== 'draft') {
      errors.push('Instagram feed posts require at least one image or video.');
    } else {
      warnings.push('Instagram posts will need media attached before scheduling.');
    }
  }

  if (input.platforms.includes('tiktok') && input.hasMedia && input.mediaType === 'image') {
    warnings.push('TikTok performs best with vertical video rather than a single static image.');
  }

  if (input.platforms.includes('youtube') && !input.hasMedia) {
    warnings.push('YouTube Shorts and video posts require video media before publishing.');
  }

  const limit = getTightestCharLimit(input.platforms);
  if (trimmedCaption.length > limit) {
    errors.push(`Caption exceeds the ${limit.toLocaleString('en-US')}-character limit for your selected platforms.`);
  } else if (input.platforms.includes('instagram') && trimmedCaption.length > 125) {
    warnings.push('Captions longer than 125 characters truncate behind "more" on Instagram feeds.');
  }

  return {
    errors,
    warnings,
    isValid: errors.length === 0,
  };
}

export function filterPosts(
  posts: Post[],
  options: {
    brandId: string;
    platform?: SocialPlatform | 'all';
    status?: PostStatus | 'all';
    search?: string;
  }
): Post[] {
  const query = (options.search ?? '').trim().toLowerCase();
  return posts.filter((post) => {
    if (post.brandId !== options.brandId) return false;
    if (options.platform && options.platform !== 'all' && !post.platforms.includes(options.platform)) {
      return false;
    }
    if (options.status && options.status !== 'all' && post.status !== options.status) {
      return false;
    }
    if (query) {
      const hay = `${post.title} ${post.caption} ${post.hashtags.join(' ')}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function filterConversations(
  conversations: Conversation[],
  options: {
    brandId: string;
    status?: 'all' | 'unread' | 'resolved';
    platform?: SocialPlatform | 'all';
    search?: string;
  }
): Conversation[] {
  const query = (options.search ?? '').trim().toLowerCase();
  return conversations.filter((conv) => {
    if (conv.brandId !== options.brandId) return false;
    if (options.status === 'unread' && conv.unreadCount === 0 && conv.status !== 'unread') {
      return false;
    }
    if (options.status === 'resolved' && conv.status !== 'resolved') {
      return false;
    }
    if (options.platform && options.platform !== 'all' && conv.platform !== options.platform) {
      return false;
    }
    if (query) {
      const hay = `${conv.customerName} ${conv.customerHandle} ${conv.topic} ${conv.lastMessagePreview}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function computePostStatusCounts(posts: Post[], brandId: string): Record<PostStatus, number> {
  const counts: Record<PostStatus, number> = {
    draft: 0,
    scheduled: 0,
    published: 0,
    failed: 0,
  };
  for (const post of posts) {
    if (post.brandId === brandId) {
      counts[post.status] += 1;
    }
  }
  return counts;
}

export function buildDateKey(dateInput: Date | string): string {
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatShortTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}
