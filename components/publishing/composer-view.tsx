'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  AlertTriangle,
  CalendarClock,
  Check,
  FileEdit,
  Globe,
  Hash,
  ImagePlus,
  Link2,
  Send,
  Trash2,
  Heart,
  MessageCircle,
  Bookmark,
  ThumbsUp,
  Share2,
  Music2,
} from 'lucide-react';
import type { SocialPlatform } from '@/types/postellio';
import { usePostellio } from '@/hooks/use-postellio-state';
import {
  getTightestCharLimit,
  normalizeHashtag,
  PLATFORM_LABELS,
  validatePostDraft,
} from '@/lib/postellio-logic';
import { BrandAvatar, PlatformIcon } from '@/components/shared/platform-badge';
import {
  Button,
  Card,
  FieldLabel,
  PageHeader,
  TextArea,
  TextInput,
} from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';
import { cn } from '@/lib/utils';

const MEDIA_LIBRARY = [
  { id: 'lib-1', url: '/images/post-urban-bites.jpg', label: 'Grill & Jollof', alt: 'Grilled suya skewers with jollof rice' },
  { id: 'lib-2', url: '/images/post-nova-fashion.jpg', label: 'Coral Linen Look', alt: 'Tailored coral-accented linen resort suit' },
  { id: 'lib-3', url: '/images/post-techsphere.jpg', label: 'Minimal Desk Setup', alt: 'Matte navy laptop on concrete desk' },
  { id: 'lib-4', url: '/images/post-greenlife.jpg', label: 'Botanical Flatlay', alt: 'Amber botanical serum bottles and matcha bowl' },
];

const PREVIEW_PLATFORMS: SocialPlatform[] = ['instagram', 'facebook', 'tiktok', 'linkedin'];

export function ComposerView() {
  const { selectedBrand, addPost } = usePostellio();
  const { notify } = useToast();
  const router = useRouter();

  const [title, setTitle] = useState('Weekend Campaign Launch');
  const [caption, setCaption] = useState(
    'Fresh from our studio: explore our newest seasonal drop curated for Lagos and beyond. Save this post and tap the link to reserve your spot.'
  );
  const [hashtags, setHashtags] = useState<string[]>(['#PostellioDemo', '#LagosBrands']);
  const [hashtagDraft, setHashtagDraft] = useState('');
  const [linkUrl, setLinkUrl] = useState(selectedBrand.website);
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>(
    selectedBrand.connectedPlatforms.slice(0, 2)
  );
  const [previewPlatform, setPreviewPlatform] = useState<SocialPlatform>('instagram');
  const [mediaItem, setMediaItem] = useState<{
    url: string;
    alt: string;
    type: 'image' | 'video' | 'unsupported';
  } | null>({
    url: selectedBrand.coverImage,
    alt: `${selectedBrand.name} featured creative`,
    type: 'image',
  });
  const [scheduledDate, setScheduledDate] = useState('2026-12-20');
  const [scheduledTime, setScheduledTime] = useState('17:30');
  const [submittedErrors, setSubmittedErrors] = useState<string[]>([]);

  const charLimit = useMemo(
    () => getTightestCharLimit(selectedPlatforms),
    [selectedPlatforms]
  );

  const liveCheck = useMemo(
    () =>
      validatePostDraft({
        caption,
        platforms: selectedPlatforms,
        hasMedia: Boolean(mediaItem),
        mediaType: mediaItem?.type,
        mode: 'schedule',
        scheduledDate,
        scheduledTime,
      }),
    [caption, selectedPlatforms, mediaItem, scheduledDate, scheduledTime]
  );

  const togglePlatform = (platform: SocialPlatform) => {
    setSelectedPlatforms((prev) => {
      const next = prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform];
      if (!next.includes(previewPlatform) && next.length > 0 && PREVIEW_PLATFORMS.includes(next[0])) {
        setPreviewPlatform(next[0]);
      }
      return next;
    });
  };

  const handleAddHashtag = () => {
    const tag = normalizeHashtag(hashtagDraft);
    if (!tag) return;
    if (!hashtags.includes(tag)) {
      setHashtags((prev) => [...prev, tag]);
    }
    setHashtagDraft('');
  };

  const handleAction = (mode: 'draft' | 'schedule' | 'publish_now') => {
    const result = validatePostDraft({
      caption,
      platforms: selectedPlatforms,
      hasMedia: Boolean(mediaItem),
      mediaType: mediaItem?.type,
      mode,
      scheduledDate,
      scheduledTime,
    });

    if (!result.isValid) {
      setSubmittedErrors(result.errors);
      notify({
        title: 'Please check post requirements',
        description: result.errors[0],
        tone: 'error',
      });
      return;
    }

    setSubmittedErrors([]);
    const iso =
      mode === 'publish_now'
        ? new Date().toISOString()
        : new Date(`${scheduledDate}T${scheduledTime}:00`).toISOString();

    addPost({
      brandId: selectedBrand.id,
      title: title.trim() || 'Untitled post',
      caption: caption.trim(),
      hashtags,
      link: linkUrl.trim() || undefined,
      platforms: selectedPlatforms,
      status: mode === 'draft' ? 'draft' : mode === 'publish_now' ? 'published' : 'scheduled',
      scheduledFor: iso,
      timezone: 'Africa/Lagos',
      authorName: 'Amaka Okafor',
      media:
        mediaItem && mediaItem.type !== 'unsupported'
          ? [
              {
                id: `m-${Date.now()}`,
                url: mediaItem.url,
                type: mediaItem.type,
                alt: mediaItem.alt,
                aspectRatio: '4:3',
              },
            ]
          : undefined,
    });

    notify({
      title:
        mode === 'draft'
          ? 'Demo: Draft saved locally'
          : mode === 'publish_now'
            ? 'Demo: Added to local published preview'
            : 'Demo: Added to scheduled-post preview',
      description:
        mode === 'schedule'
          ? `Queued for ${scheduledDate} at ${scheduledTime} (Africa/Lagos). No external API called.`
          : 'No real social network post was published.',
      tone: 'success',
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${selectedBrand.name} · Frontend Composer Demo`}
        title="Publishing Workspace"
        description="Draft, validate, and preview content across social channels. Actions update local demo state only — nothing is sent to external social networks."
        actions={
          <Button variant="outline" size="md" onClick={() => router.push('/calendar')}>
            View Calendar
          </Button>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Editor */}
        <div className="xl:col-span-7 space-y-5 min-w-0">
          {/* Platform selector */}
          <Card className="p-5">
            <p className="text-xs font-semibold text-[#142238] dark:text-white mb-3">
              Select target platforms
            </p>
            <div className="flex flex-wrap gap-2">
              {(['instagram', 'facebook', 'tiktok', 'linkedin', 'youtube'] as SocialPlatform[]).map(
                (platform) => {
                  const selected = selectedPlatforms.includes(platform);
                  return (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => togglePlatform(platform)}
                      aria-pressed={selected}
                      className={cn(
                        'inline-flex items-center gap-2 h-10 px-3 rounded-lg border text-xs font-medium transition-colors cursor-pointer',
                        selected
                          ? 'border-[#142238] bg-[#142238] text-white dark:border-[#FF6B61] dark:bg-[#20334D]'
                          : 'border-[#DCE2EC] bg-white text-[#374151] hover:bg-[#F7F8FA] dark:border-[#2C415F] dark:bg-[#0D1626] dark:text-[#C2CFE1] dark:hover:bg-[#1B2C45]'
                      )}
                    >
                      <PlatformIcon platform={platform} size="xs" inverted={selected} />
                      <span>{PLATFORM_LABELS[platform]}</span>
                      {selected ? <Check className="w-3.5 h-3.5 text-[#FF6B61]" /> : null}
                    </button>
                  );
                }
              )}
            </div>
          </Card>

          {/* Content fields */}
          <Card className="p-5 space-y-5">
            <div>
              <FieldLabel htmlFor="post-title">Internal post title</FieldLabel>
              <TextInput
                id="post-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Weekend Tasting Menu Launch"
              />
            </div>

            <div>
              <FieldLabel
                htmlFor="post-caption"
                hint={`${caption.length} / ${charLimit.toLocaleString('en-US')} chars`}
              >
                Caption
              </FieldLabel>
              <TextArea
                id="post-caption"
                rows={5}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write your caption here..."
              />
            </div>

            {/* Hashtags */}
            <div>
              <FieldLabel htmlFor="hashtag-input">Hashtags</FieldLabel>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Hash className="w-3.5 h-3.5 text-[#8993A3] absolute left-3 top-1/2 -translate-y-1/2" />
                  <TextInput
                    id="hashtag-input"
                    value={hashtagDraft}
                    onChange={(e) => setHashtagDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddHashtag();
                      }
                    }}
                    placeholder="Add hashtag and press Enter"
                    className="pl-8"
                  />
                </div>
                <Button variant="outline" size="md" onClick={handleAddHashtag}>
                  Add
                </Button>
              </div>
              {hashtags.length > 0 ? (
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 mt-2.5 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  {hashtags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setHashtags((prev) => prev.filter((t) => t !== tag))}
                      title="Remove hashtag"
                      className="hover:text-[#B91C1C] transition-colors cursor-pointer"
                    >
                      {tag} ×
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Optional link */}
            <div>
              <FieldLabel htmlFor="post-link" hint="Optional">
                Destination link
              </FieldLabel>
              <div className="relative">
                <Link2 className="w-3.5 h-3.5 text-[#8993A3] absolute left-3 top-1/2 -translate-y-1/2" />
                <TextInput
                  id="post-link"
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://"
                  className="pl-8"
                />
              </div>
            </div>

            {/* Media attachment */}
            <div className="pt-2 border-t border-[#EDF0F5] dark:border-[#263954]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-xs font-semibold text-[#202B3C] dark:text-[#DCE5F2]">Media attachment</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setMediaItem({
                        url: '',
                        alt: 'Unsupported file sample',
                        type: 'unsupported',
                      })
                    }
                    className="text-xs font-medium text-[#B45309] dark:text-[#FBBF24] hover:underline cursor-pointer"
                  >
                    Test unsupported file
                  </button>
                  {mediaItem ? (
                    <button
                      type="button"
                      onClick={() => setMediaItem(null)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C] dark:text-[#F87171] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  ) : null}
                </div>
              </div>

              {mediaItem && mediaItem.type !== 'unsupported' ? (
                <div className="flex items-center gap-3 p-2.5 rounded-xl border border-[#E4E8EF] bg-[#F7F8FA] dark:border-[#2C415F] dark:bg-[#0D1626] mb-3">
                  <img
                    src={mediaItem.url}
                    alt={mediaItem.alt}
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 rounded-lg object-cover border border-[#E4E8EF] dark:border-[#263954] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#142238] dark:text-white truncate">{mediaItem.alt}</p>
                    <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">4:3 JPG · Ready for local preview</p>
                  </div>
                </div>
              ) : mediaItem?.type === 'unsupported' ? (
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] dark:border-[#7F1D1D] dark:bg-[#7F1D1D]/20 p-3 text-xs text-[#991B1B] dark:text-[#FCA5A5] mb-3">
                  <span>Unsupported file simulated (.psd). Pick a JPG asset below to resolve.</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-lg border border-dashed border-[#CBD3DF] bg-[#F9FAFC] dark:border-[#2C415F] dark:bg-[#0D1626] p-4 text-xs text-[#647082] dark:text-[#96A9C3] mb-3">
                  <ImagePlus className="w-4 h-4 text-[#8993A3]" />
                  <span>No media attached. Select a sample creative below.</span>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {MEDIA_LIBRARY.map((item) => {
                  const active = mediaItem?.url === item.url;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setMediaItem({ url: item.url, alt: item.alt, type: 'image' })
                      }
                      className={cn(
                        'rounded-lg overflow-hidden border text-left transition-colors cursor-pointer',
                        active
                          ? 'border-[#FF6B61] ring-2 ring-[#FF6B61]/30'
                          : 'border-[#E4E8EF] hover:border-[#142238]/40 dark:border-[#2C415F] dark:hover:border-[#96A9C3]'
                      )}
                    >
                      <img
                        src={item.url}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-14 object-cover"
                      />
                      <span className="block px-2 py-1 text-[11px] font-medium text-[#202B3C] truncate bg-white dark:bg-[#0D1626] dark:text-[#E6EDF7]">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Scheduling controls */}
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-sm font-semibold text-[#142238] dark:text-white">
                  Schedule Settings
                </h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3]">
                  Default workspace timezone: Africa/Lagos (WAT, UTC+1)
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F6B7E] dark:text-[#96A9C3]">
                <Globe className="w-3.5 h-3.5" />
                <span>Africa/Lagos</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <FieldLabel htmlFor="sched-date">Date</FieldLabel>
                <TextInput
                  id="sched-date"
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                />
              </div>
              <div>
                <FieldLabel htmlFor="sched-time">Time</FieldLabel>
                <TextInput
                  id="sched-time"
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                />
              </div>
            </div>

            {/* Validation errors & warnings */}
            <div aria-live="polite" className="space-y-2">
              {submittedErrors.map((err) => (
                <div
                  key={err}
                  className="flex items-start gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{err}</span>
                </div>
              ))}
              {liveCheck.warnings.map((warn) => (
                <div
                  key={warn}
                  className="flex items-start gap-2 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{warn}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E4E8EF] dark:border-[#263954]">
              <Button variant="outline" size="md" onClick={() => handleAction('draft')}>
                <FileEdit className="w-4 h-4" />
                <span>Save Draft</span>
              </Button>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="navy" size="md" onClick={() => handleAction('publish_now')}>
                  <Send className="w-4 h-4" />
                  <span>Publish Now (Demo)</span>
                </Button>
                <Button variant="primary" size="md" onClick={() => handleAction('schedule')}>
                  <CalendarClock className="w-4 h-4" />
                  <span>Schedule Post</span>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* RIGHT: Live Platform Preview */}
        <div className="xl:col-span-5 space-y-4 min-w-0 xl:sticky xl:top-22">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                  Live Channel Preview
                </h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3]">
                  Mock rendering for {selectedBrand.name}
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Preview platform"
              className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-[#F0F3F7] dark:bg-[#0D1626] mb-5"
            >
              {PREVIEW_PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={previewPlatform === p}
                  onClick={() => setPreviewPlatform(p)}
                  className={cn(
                    'py-1.5 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap',
                    previewPlatform === p
                      ? 'bg-white text-[#142238] shadow-sm dark:bg-[#20334D] dark:text-white'
                      : 'text-[#647082] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white'
                  )}
                >
                  {PLATFORM_LABELS[p]}
                </button>
              ))}
            </div>

            {/* Platform card frame */}
            {previewPlatform === 'tiktok' ? (
              <div className="relative rounded-2xl overflow-hidden bg-[#142238] text-white h-[440px] flex flex-col justify-end">
                {mediaItem && mediaItem.type !== 'unsupported' ? (
                  <img
                    src={mediaItem.url}
                    alt={mediaItem.alt}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-85"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <BrandAvatar brand={selectedBrand} size="xs" />
                    <span className="text-sm font-semibold">@{selectedBrand.slug}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-white/90 line-clamp-3">
                    {caption || 'Your TikTok caption preview appears here.'}{' '}
                    <span className="font-semibold text-white">{hashtags.join(' ')}</span>
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] text-white/80 pt-1">
                    <Music2 className="w-3 h-3" />
                    <span>Original audio — {selectedBrand.name}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-[#E4E8EF] bg-white dark:border-[#2C415F] dark:bg-[#0D1626] overflow-hidden">
                <div className="flex items-center gap-2.5 p-3.5">
                  <BrandAvatar brand={selectedBrand} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#142238] dark:text-white truncate leading-tight">
                      {selectedBrand.name}
                    </p>
                    <p className="text-[11px] text-[#6C7789] dark:text-[#96A9C3] truncate">
                      {previewPlatform === 'linkedin'
                        ? selectedBrand.industry
                        : `${scheduledDate} · ${scheduledTime} WAT`}
                    </p>
                  </div>
                  <PlatformIcon platform={previewPlatform} size="xs" />
                </div>

                {previewPlatform === 'facebook' || previewPlatform === 'linkedin' ? (
                  <div className="px-3.5 pb-3 text-sm text-[#202B3C] dark:text-[#E6EDF7] leading-relaxed whitespace-pre-wrap">
                    {caption || 'Your caption preview will appear here.'}
                    {hashtags.length > 0 ? (
                      <p className="text-xs text-[#1D4ED8] dark:text-[#60A5FA] mt-1.5">{hashtags.join(' ')}</p>
                    ) : null}
                    {linkUrl ? (
                      <p className="text-xs text-[#0A66C2] dark:text-[#60A5FA] mt-1 truncate underline">{linkUrl}</p>
                    ) : null}
                  </div>
                ) : null}

                {mediaItem && mediaItem.type !== 'unsupported' ? (
                  <img
                    src={mediaItem.url}
                    alt={mediaItem.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-64 object-cover bg-[#F0F3F7] dark:bg-[#142238]"
                  />
                ) : (
                  <div className="w-full h-48 bg-[#F0F3F7] dark:bg-[#142238] flex items-center justify-center text-xs text-[#647082] dark:text-[#96A9C3]">
                    No media attached
                  </div>
                )}

                {previewPlatform === 'instagram' ? (
                  <div className="p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-[#142238] dark:text-white">
                      <div className="flex items-center gap-3.5">
                        <Heart className="w-4.5 h-4.5" />
                        <MessageCircle className="w-4.5 h-4.5" />
                        <Share2 className="w-4.5 h-4.5" />
                      </div>
                      <Bookmark className="w-4.5 h-4.5" />
                    </div>
                    <p className="text-xs text-[#202B3C] dark:text-[#DCE5F2] leading-relaxed">
                      <span className="font-semibold text-[#142238] dark:text-white mr-1">
                        {selectedBrand.slug}
                      </span>
                      {caption || 'Write a caption to preview it here.'}
                    </p>
                    {hashtags.length > 0 ? (
                      <p className="text-xs text-[#1D4ED8] dark:text-[#60A5FA]">{hashtags.join(' ')}</p>
                    ) : null}
                  </div>
                ) : (
                  <div className="px-3.5 py-2.5 border-t border-[#EDF0F5] dark:border-[#263954] flex items-center justify-around text-xs font-medium text-[#5F6B7E] dark:text-[#96A9C3]">
                    <span className="inline-flex items-center gap-1.5">
                      <ThumbsUp className="w-3.5 h-3.5" /> Like
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="w-3.5 h-3.5" /> Comment
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Share2 className="w-3.5 h-3.5" /> Share
                    </span>
                  </div>
                )}
              </div>
            )}

            <p className="text-[11px] text-[#6C7789] dark:text-[#96A9C3] mt-3 leading-relaxed">
              Preview only: actual rendering, crops, and publishing permissions vary per platform API.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
