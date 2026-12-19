import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCompactNumber,
  formatDeltaPercent,
  formatCurrency,
  normalizeHashtag,
  validatePostDraft,
  filterPosts,
  filterConversations,
  computePostStatusCounts,
} from './postellio-logic';
import type { Conversation, Post } from '../types/postellio';

test('formatCompactNumber formats thousands and millions cleanly', () => {
  assert.equal(formatCompactNumber(850), '850');
  assert.equal(formatCompactNumber(1500), '1.5K');
  assert.equal(formatCompactNumber(48000), '48K');
  assert.equal(formatCompactNumber(1250000), '1.3M');
});

test('formatDeltaPercent and formatCurrency include correct symbols', () => {
  assert.equal(formatDeltaPercent(12.4), '+12.4%');
  assert.equal(formatDeltaPercent(-3.0), '-3%');
  assert.equal(formatCurrency(48000, 'NGN'), '₦48,000');
  assert.equal(formatCurrency(39, 'USD'), '$39');
});

test('normalizeHashtag cleans whitespace and extra hashes', () => {
  assert.equal(normalizeHashtag('##Lagos Foodie '), '#LagosFoodie');
  assert.equal(normalizeHashtag('   '), '');
});

test('validatePostDraft enforces platform, caption, Instagram media, and unsupported files', () => {
  const missingPlatform = validatePostDraft({
    caption: 'Hello world',
    platforms: [],
    hasMedia: true,
    mediaType: 'image',
    mode: 'schedule',
    scheduledDate: '2026-12-20',
    scheduledTime: '10:00',
  });
  assert.equal(missingPlatform.isValid, false);
  assert.ok(missingPlatform.errors.some((e) => e.includes('at least one social platform')));

  const igNoMedia = validatePostDraft({
    caption: 'Photo needed',
    platforms: ['instagram'],
    hasMedia: false,
    mode: 'schedule',
    scheduledDate: '2026-12-20',
    scheduledTime: '10:00',
  });
  assert.equal(igNoMedia.isValid, false);
  assert.ok(igNoMedia.errors.some((e) => e.includes('Instagram feed posts require')));

  const unsupported = validatePostDraft({
    caption: 'Bad file',
    platforms: ['facebook'],
    hasMedia: true,
    mediaType: 'unsupported',
    mode: 'draft',
  });
  assert.equal(unsupported.isValid, false);

  const validPost = validatePostDraft({
    caption: 'Ready to go',
    platforms: ['instagram', 'tiktok'],
    hasMedia: true,
    mediaType: 'image',
    mode: 'schedule',
    scheduledDate: '2026-12-20',
    scheduledTime: '10:00',
  });
  assert.equal(validPost.isValid, true);
  assert.ok(validPost.warnings.some((w) => w.includes('TikTok performs best')));
});

test('filterPosts and computePostStatusCounts group by brand and criteria', () => {
  const samplePosts: Post[] = [
    {
      id: '1',
      brandId: 'b1',
      title: 'Jollof Night',
      caption: 'Smoky party jollof',
      hashtags: ['#Lagos'],
      platforms: ['instagram'],
      status: 'scheduled',
      scheduledFor: '2026-12-19T18:00:00',
      timezone: 'Africa/Lagos',
      authorName: 'Amaka',
    },
    {
      id: '2',
      brandId: 'b1',
      title: 'Lunch Special',
      caption: 'Midweek combo',
      hashtags: ['#Lunch'],
      platforms: ['facebook'],
      status: 'draft',
      scheduledFor: '2026-12-20T12:00:00',
      timezone: 'Africa/Lagos',
      authorName: 'Amaka',
    },
    {
      id: '3',
      brandId: 'b2',
      title: 'Linen Drop',
      caption: 'Resort wear',
      hashtags: ['#Fashion'],
      platforms: ['instagram'],
      status: 'published',
      scheduledFor: '2026-12-15T10:00:00',
      timezone: 'Africa/Lagos',
      authorName: 'Zainab',
    },
  ];

  const counts = computePostStatusCounts(samplePosts, 'b1');
  assert.deepEqual(counts, { draft: 1, scheduled: 1, published: 0, failed: 0 });
  assert.equal(filterPosts(samplePosts, { brandId: 'b1', platform: 'instagram' }).length, 1);
  assert.equal(filterPosts(samplePosts, { brandId: 'b1', search: 'jollof' }).length, 1);
});

test('filterConversations filters unread, resolved, and search terms', () => {
  const sample: Conversation[] = [
    {
      id: 'c1',
      brandId: 'b1',
      platform: 'instagram',
      customerName: 'Tomiwa Adeyemi',
      customerHandle: '@tomiwa',
      customerInitials: 'TA',
      customerAvatarBg: '#000',
      customerLocation: 'Lagos',
      customerSince: '2025',
      sentiment: 'positive',
      status: 'unread',
      topic: 'Booking',
      lastMessagePreview: 'Table for 10?',
      lastMessageAt: '10:00 AM',
      unreadCount: 2,
      tags: [],
      messages: [],
    },
    {
      id: 'c2',
      brandId: 'b1',
      platform: 'facebook',
      customerName: 'Damilola',
      customerHandle: 'dami',
      customerInitials: 'DO',
      customerAvatarBg: '#000',
      customerLocation: 'Lagos',
      customerSince: '2025',
      sentiment: 'positive',
      status: 'resolved',
      topic: 'Brunch',
      lastMessagePreview: 'Thanks!',
      lastMessageAt: 'Yesterday',
      unreadCount: 0,
      tags: [],
      messages: [],
    },
  ];

  assert.equal(filterConversations(sample, { brandId: 'b1', status: 'unread' }).length, 1);
  assert.equal(filterConversations(sample, { brandId: 'b1', status: 'resolved' }).length, 1);
  assert.equal(filterConversations(sample, { brandId: 'b1', search: 'table' }).length, 1);
});
