'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type {
  ActivityItem,
  Brand,
  ConnectionStatus,
  Conversation,
  NotificationItem,
  Post,
  PostStatus,
  SocialAccount,
  SocialPlatform,
} from '@/types/postellio';
import { MOCK_BRANDS } from '@/mock/brands';
import { MOCK_SOCIAL_ACCOUNTS } from '@/mock/social-accounts';
import { MOCK_POSTS } from '@/mock/posts';
import { MOCK_CONVERSATIONS } from '@/mock/conversations';
import { MOCK_ACTIVITIES, MOCK_NOTIFICATIONS } from '@/mock/workspace';

interface PostellioContextValue {
  brands: Brand[];
  selectedBrand: Brand;
  selectedBrandId: string;
  selectBrand: (brandId: string) => void;
  addBrand: (input: Omit<Brand, 'id' | 'slug' | 'createdAt' | 'connectedPlatforms'>) => Brand;
  updateBrand: (brandId: string, patch: Partial<Brand>) => void;

  socialAccounts: SocialAccount[];
  updateAccountStatus: (accountId: string, status: ConnectionStatus) => void;
  addSocialAccount: (brandId: string, platform: SocialPlatform, accountName: string, handle: string) => void;

  posts: Post[];
  addPost: (post: Omit<Post, 'id'>) => Post;
  updatePost: (postId: string, patch: Partial<Post>) => void;
  updatePostStatus: (postId: string, status: PostStatus) => void;
  reschedulePost: (postId: string, isoDate: string) => void;
  deletePost: (postId: string) => void;

  conversations: Conversation[];
  sendMessage: (conversationId: string, text: string) => void;
  resolveConversation: (conversationId: string, resolved: boolean) => void;
  markConversationRead: (conversationId: string) => void;

  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;

  activities: ActivityItem[];
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebarCollapsed: () => void;
  currentPlanId: 'starter' | 'growth' | 'agency';
  setCurrentPlanId: (planId: 'starter' | 'growth' | 'agency') => void;
  isAuthenticated: boolean;
  demoUserEmail: string | null;
  signInDemo: (email?: string) => void;
  signOutDemo: () => void;
}

const PostellioContext = createContext<PostellioContextValue | null>(null);

export function PostellioProvider({ children }: { children: React.ReactNode }) {
  const [brands, setBrands] = useState<Brand[]>(MOCK_BRANDS);
  const [selectedBrandId, setSelectedBrandId] = useState<string>(MOCK_BRANDS[0].id);
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>(MOCK_SOCIAL_ACCOUNTS);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);
  const [activities, setActivities] = useState<ActivityItem[]>(MOCK_ACTIVITIES);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [currentPlanId, setCurrentPlanId] = useState<'starter' | 'growth' | 'agency'>('growth');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [demoUserEmail, setDemoUserEmail] = useState<string | null>(null);

  const selectedBrand = useMemo(
    () => brands.find((b) => b.id === selectedBrandId) ?? brands[0],
    [brands, selectedBrandId]
  );

  const selectBrand = useCallback((brandId: string) => {
    setSelectedBrandId(brandId);
  }, []);

  const addBrand = useCallback(
    (input: Omit<Brand, 'id' | 'slug' | 'createdAt' | 'connectedPlatforms'>) => {
      const slug = input.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const created: Brand = {
        ...input,
        id: `brand-${Date.now()}`,
        slug: slug || `brand-${Date.now()}`,
        createdAt: '2026-12-19',
        connectedPlatforms: ['instagram'],
      };
      setBrands((prev) => [...prev, created]);
      setSelectedBrandId(created.id);
      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          brandId: created.id,
          actor: 'Amaka Okafor',
          action: 'created workspace for',
          target: created.name,
          timeLabel: 'Just now',
          category: 'account',
        },
        ...prev,
      ]);
      return created;
    },
    []
  );

  const updateBrand = useCallback((brandId: string, patch: Partial<Brand>) => {
    setBrands((prev) => prev.map((b) => (b.id === brandId ? { ...b, ...patch } : b)));
  }, []);

  const updateAccountStatus = useCallback((accountId: string, status: ConnectionStatus) => {
    setSocialAccounts((prev) =>
      prev.map((acct) =>
        acct.id === accountId
          ? {
              ...acct,
              status,
              lastSyncedAt: status === 'connected' ? 'Just now (Demo)' : acct.lastSyncedAt,
              statusNote:
                status === 'connected'
                  ? undefined
                  : status === 'disconnected'
                    ? 'Disconnected in local preview.'
                    : acct.statusNote,
            }
          : acct
      )
    );
  }, []);

  const addSocialAccount = useCallback(
    (brandId: string, platform: SocialPlatform, accountName: string, handle: string) => {
      const colorMap: Record<SocialPlatform, string> = {
        instagram: '#C13584',
        facebook: '#1877F2',
        tiktok: '#142238',
        linkedin: '#0A66C2',
        youtube: '#DC2626',
      };
      const newAcct: SocialAccount = {
        id: `acct-${Date.now()}`,
        brandId,
        platform,
        accountName,
        handle: handle.startsWith('@') ? handle : `@${handle}`,
        avatarInitials: accountName
          .split(' ')
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase() ?? '')
          .join(''),
        avatarBg: colorMap[platform],
        status: 'connected',
        followers: 0,
        lastSyncedAt: 'Just now (Demo)',
        capabilities: [
          { key: 'publishing', label: 'Publishing', available: true },
          { key: 'analytics', label: 'Analytics', available: true },
          {
            key: 'inbox',
            label: platform === 'facebook' ? 'Messenger' : 'Inbox DMs',
            available: platform === 'instagram' || platform === 'facebook',
            note:
              platform === 'instagram' || platform === 'facebook'
                ? undefined
                : 'Not supported by platform API',
          },
        ],
      };
      setSocialAccounts((prev) => [newAcct, ...prev]);
      setBrands((prev) =>
        prev.map((b) =>
          b.id === brandId && !b.connectedPlatforms.includes(platform)
            ? { ...b, connectedPlatforms: [...b.connectedPlatforms, platform] }
            : b
        )
      );
    },
    []
  );

  const addPost = useCallback((postInput: Omit<Post, 'id'>) => {
    const created: Post = {
      ...postInput,
      id: `post-${Date.now()}`,
    };
    setPosts((prev) => [created, ...prev]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        brandId: created.brandId,
        actor: created.authorName,
        action:
          created.status === 'draft'
            ? 'saved draft'
            : created.status === 'published'
              ? 'previewed publishing'
              : 'scheduled',
        target: created.title,
        timeLabel: 'Just now',
        category: 'post',
      },
      ...prev,
    ]);
    return created;
  }, []);

  const updatePost = useCallback((postId: string, patch: Partial<Post>) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, ...patch } : p)));
  }, []);

  const updatePostStatus = useCallback((postId: string, status: PostStatus) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, status } : p)));
  }, []);

  const reschedulePost = useCallback((postId: string, isoDate: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, scheduledFor: isoDate, status: p.status === 'failed' ? 'scheduled' : p.status } : p
      )
    );
  }, []);

  const deletePost = useCallback((postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  }, []);

  const sendMessage = useCallback((conversationId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== conversationId) return c;
        return {
          ...c,
          status: c.status === 'resolved' ? 'open' : c.status,
          unreadCount: 0,
          lastMessagePreview: trimmed,
          lastMessageAt: 'Just now',
          messages: [
            ...c.messages,
            {
              id: `msg-${Date.now()}`,
              sender: 'agent',
              authorName: 'Amaka Okafor',
              text: trimmed,
              sentAt: 'Just now (Demo)',
            },
          ],
        };
      })
    );
  }, []);

  const resolveConversation = useCallback((conversationId: string, resolved: boolean) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? { ...c, status: resolved ? 'resolved' : 'open', unreadCount: 0 }
          : c
      )
    );
  }, []);

  const markConversationRead = useCallback((conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId && c.unreadCount > 0
          ? { ...c, unreadCount: 0, status: c.status === 'unread' ? 'open' : c.status }
          : c
      )
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const signInDemo = useCallback((email?: string) => {
    setIsAuthenticated(true);
    setDemoUserEmail(email?.trim() || 'amaka@postellio.example.com');
  }, []);

  const signOutDemo = useCallback(() => {
    setIsAuthenticated(false);
    setDemoUserEmail(null);
  }, []);

  const value = useMemo<PostellioContextValue>(
    () => ({
      brands,
      selectedBrand,
      selectedBrandId,
      selectBrand,
      addBrand,
      updateBrand,
      socialAccounts,
      updateAccountStatus,
      addSocialAccount,
      posts,
      addPost,
      updatePost,
      updatePostStatus,
      reschedulePost,
      deletePost,
      conversations,
      sendMessage,
      resolveConversation,
      markConversationRead,
      notifications,
      markAllNotificationsRead,
      markNotificationRead,
      activities,
      sidebarCollapsed,
      setSidebarCollapsed,
      toggleSidebarCollapsed,
      currentPlanId,
      setCurrentPlanId,
      isAuthenticated,
      demoUserEmail,
      signInDemo,
      signOutDemo,
    }),
    [
      brands,
      selectedBrand,
      selectedBrandId,
      selectBrand,
      addBrand,
      updateBrand,
      socialAccounts,
      updateAccountStatus,
      addSocialAccount,
      posts,
      addPost,
      updatePost,
      updatePostStatus,
      reschedulePost,
      deletePost,
      conversations,
      sendMessage,
      resolveConversation,
      markConversationRead,
      notifications,
      markAllNotificationsRead,
      markNotificationRead,
      activities,
      sidebarCollapsed,
      toggleSidebarCollapsed,
      currentPlanId,
      isAuthenticated,
      demoUserEmail,
      signInDemo,
      signOutDemo,
    ]
  );

  return <PostellioContext.Provider value={value}>{children}</PostellioContext.Provider>;
}

export function usePostellio() {
  const ctx = useContext(PostellioContext);
  if (!ctx) {
    throw new Error('usePostellio must be used inside PostellioProvider');
  }
  return ctx;
}
