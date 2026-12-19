'use client';

import React from 'react';
import {
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Music2,
  CheckCircle2,
  Clock,
  FileEdit,
  AlertCircle,
  AlertTriangle,
  Plug,
} from 'lucide-react';
import type { Brand, ConnectionStatus, PostStatus, SocialPlatform } from '@/types/postellio';
import { PLATFORM_LABELS } from '@/lib/postellio-logic';
import { cn } from '@/lib/utils';

const PLATFORM_STYLES: Record<SocialPlatform, { bg: string; fg: string; icon: React.ComponentType<{ className?: string }> }> = {
  instagram: { bg: 'bg-[#FDF2F8] dark:bg-[#C13584]/20', fg: 'text-[#C13584] dark:text-[#F472B6]', icon: Instagram },
  facebook: { bg: 'bg-[#EFF6FF] dark:bg-[#1877F2]/20', fg: 'text-[#1877F2] dark:text-[#60A5FA]', icon: Facebook },
  tiktok: { bg: 'bg-[#EEF1F6] dark:bg-white/10', fg: 'text-[#142238] dark:text-[#E6EDF7]', icon: Music2 },
  linkedin: { bg: 'bg-[#EFF6FF] dark:bg-[#0A66C2]/20', fg: 'text-[#0A66C2] dark:text-[#60A5FA]', icon: Linkedin },
  youtube: { bg: 'bg-[#FEF2F2] dark:bg-[#DC2626]/20', fg: 'text-[#DC2626] dark:text-[#F87171]', icon: Youtube },
};

export function PlatformIcon({
  platform,
  size = 'md',
  inverted = false,
  className,
}: {
  platform: SocialPlatform;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  inverted?: boolean;
  className?: string;
}) {
  const cfg = PLATFORM_STYLES[platform];
  const Icon = cfg.icon;
  const dims =
    size === 'xs'
      ? 'w-5 h-5 rounded-md'
      : size === 'sm'
        ? 'w-6 h-6 rounded-md'
        : size === 'lg'
          ? 'w-9 h-9 rounded-lg'
          : 'w-7 h-7 rounded-lg';
  const iconDims =
    size === 'xs'
      ? 'w-3 h-3'
      : size === 'sm'
        ? 'w-3.5 h-3.5'
        : size === 'lg'
          ? 'w-4.5 h-4.5'
          : 'w-4 h-4';

  return (
    <span
      title={PLATFORM_LABELS[platform]}
      className={cn(
        'inline-flex items-center justify-center shrink-0',
        dims,
        inverted ? 'bg-white/12 text-white' : `${cfg.bg} ${cfg.fg}`,
        className
      )}
    >
      <Icon className={iconDims} />
    </span>
  );
}

export function PlatformLabel({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  const cfg = PLATFORM_STYLES[platform];
  const Icon = cfg.icon;
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium text-[#374151] dark:text-[#DCE5F2]', className)}>
      <Icon className={cn('w-3.5 h-3.5 shrink-0', cfg.fg)} />
      <span>{PLATFORM_LABELS[platform]}</span>
    </span>
  );
}

export function BrandAvatar({
  brand,
  size = 'md',
  className,
}: {
  brand: Pick<Brand, 'avatarInitials' | 'avatarBg' | 'avatarText' | 'name'>;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}) {
  const dims =
    size === 'xs'
      ? 'w-6 h-6 text-[10px] rounded-md'
      : size === 'sm'
        ? 'w-8 h-8 text-xs rounded-lg'
        : size === 'lg'
          ? 'w-11 h-11 text-sm rounded-xl'
          : size === 'xl'
            ? 'w-14 h-14 text-base rounded-2xl'
            : 'w-9 h-9 text-xs rounded-lg';

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: brand.avatarBg, color: brand.avatarText }}
      className={cn(
        'inline-flex items-center justify-center font-display font-semibold tracking-tight shrink-0 select-none',
        dims,
        className
      )}
    >
      {brand.avatarInitials}
    </span>
  );
}

export function PostStatusBadge({ status }: { status: PostStatus }) {
  const config: Record<
    PostStatus,
    { label: string; color: string; icon: React.ComponentType<{ className?: string }> }
  > = {
    published: { label: 'Published', color: 'text-[#15803D] dark:text-[#4ADE80]', icon: CheckCircle2 },
    scheduled: { label: 'Scheduled', color: 'text-[#1D4ED8] dark:text-[#60A5FA]', icon: Clock },
    draft: { label: 'Draft', color: 'text-[#5F6B7E] dark:text-[#96A9C3]', icon: FileEdit },
    failed: { label: 'Failed', color: 'text-[#B91C1C] dark:text-[#F87171]', icon: AlertCircle },
  };
  const item = config[status];
  const Icon = item.icon;
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap', item.color)}>
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{item.label}</span>
    </span>
  );
}

export function ConnectionStatusBadge({ status }: { status: ConnectionStatus }) {
  const config: Record<
    ConnectionStatus,
    { label: string; color: string; icon: React.ComponentType<{ className?: string }> }
  > = {
    connected: { label: 'Connected', color: 'text-[#15803D] dark:text-[#4ADE80]', icon: CheckCircle2 },
    needs_attention: { label: 'Needs attention', color: 'text-[#B45309] dark:text-[#FBBF24]', icon: AlertTriangle },
    expired: { label: 'Expired', color: 'text-[#B91C1C] dark:text-[#F87171]', icon: AlertCircle },
    disconnected: { label: 'Disconnected', color: 'text-[#647082] dark:text-[#96A9C3]', icon: Plug },
  };
  const item = config[status];
  const Icon = item.icon;
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap', item.color)}>
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{item.label}</span>
    </span>
  );
}
