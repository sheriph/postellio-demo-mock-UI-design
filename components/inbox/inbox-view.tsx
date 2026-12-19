'use client';

import React, { useMemo, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import {
  ArrowLeft,
  CheckCircle2,
  Inbox as InboxIcon,
  Info,
  Mail,
  MapPin,
  MessageSquareText,
  RotateCcw,
  Search,
  Send,
} from 'lucide-react';
import type { SocialPlatform } from '@/types/postellio';
import { usePostellio } from '@/hooks/use-postellio-state';
import { MOCK_SAVED_REPLIES } from '@/mock/conversations';
import { filterConversations, PLATFORM_LABELS } from '@/lib/postellio-logic';
import { PlatformIcon } from '@/components/shared/platform-badge';
import { Button, EmptyState, SelectInput } from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';
import { cn } from '@/lib/utils';

export function InboxView() {
  const {
    selectedBrand,
    conversations,
    sendMessage,
    resolveConversation,
    markConversationRead,
  } = usePostellio();
  const { notify } = useToast();

  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'resolved'>('all');
  const [platformFilter, setPlatformFilter] = useState<SocialPlatform | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const [draftReply, setDraftReply] = useState('');
  const [savedOpen, setSavedOpen] = useState(false);

  const filtered = useMemo(
    () =>
      filterConversations(conversations, {
        brandId: selectedBrand.id,
        status: statusFilter,
        platform: platformFilter,
        search: searchQuery,
      }),
    [conversations, selectedBrand.id, statusFilter, platformFilter, searchQuery]
  );

  const activeConversation = useMemo(() => {
    if (selectedId) {
      const exact = filtered.find((c) => c.id === selectedId);
      if (exact) return exact;
    }
    return filtered[0] ?? null;
  }, [filtered, selectedId]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    markConversationRead(id);
    setMobileShowThread(true);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !draftReply.trim()) return;
    sendMessage(activeConversation.id, draftReply);
    setDraftReply('');
    notify({
      title: 'Demo: Reply added locally',
      description: 'No message was sent to an external social network.',
      tone: 'success',
    });
  };

  return (
    <div className="flex flex-col lg:h-[calc(100vh-4rem)] bg-white border-b border-[#E4E8EF] dark:bg-[#142238] dark:border-[#263954]">
      {/* Subtle V1 scope notice */}
      <div className="px-4 lg:px-6 py-2.5 bg-[#F7F8FA] border-b border-[#E4E8EF] dark:bg-[#101C2F] dark:border-[#263954] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F6B7E] dark:text-[#96A9C3]">
        <div className="flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-[#8993A3] shrink-0" />
          <span>
            Unified Inbox demo for <strong className="text-[#142238] dark:text-white">{selectedBrand.name}</strong> ·
            Showing Instagram &amp; Facebook threads (TikTok/LinkedIn/YouTube DMs depend on API access).
          </span>
        </div>
      </div>

      {/* 3-Column Desktop Layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12">
        {/* Column 1: Conversations */}
        <section
          aria-label="Conversation list"
          className={cn(
            'lg:col-span-4 xl:col-span-3 border-r border-[#E4E8EF] dark:border-[#263954] flex flex-col min-h-0 bg-white dark:bg-[#142238]',
            mobileShowThread && 'hidden lg:flex'
          )}
        >
          <div className="p-4 border-b border-[#E4E8EF] dark:border-[#263954] space-y-3 shrink-0">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#8993A3] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search messages or contacts..."
                aria-label="Search conversations"
                className="w-full h-9 rounded-lg border border-[#DCE2EC] bg-[#F7F8FA] pl-8 pr-3 text-xs text-[#202B3C] placeholder:text-[#8993A3] focus:bg-white focus:border-[#142238] focus:outline-none dark:border-[#2C415F] dark:bg-[#0D1626] dark:text-[#E6EDF7] dark:focus:bg-[#101C2F] dark:focus:border-[#FF6B61]"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="flex-1 inline-flex items-center p-0.5 rounded-lg bg-[#F0F3F7] dark:bg-[#0D1626]">
                {([
                  { key: 'all', label: 'All' },
                  { key: 'unread', label: 'Unread' },
                  { key: 'resolved', label: 'Resolved' },
                ] as const).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStatusFilter(tab.key)}
                    className={cn(
                      'flex-1 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer',
                      statusFilter === tab.key
                        ? 'bg-white text-[#142238] shadow-sm dark:bg-[#20334D] dark:text-white'
                        : 'text-[#647082] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white'
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <SelectInput
                aria-label="Filter inbox by platform"
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value as SocialPlatform | 'all')}
                className="h-8 text-xs px-2 pr-6"
              >
                <option value="all">All</option>
                <option value="instagram">IG</option>
                <option value="facebook">FB</option>
              </SelectInput>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-light divide-y divide-[#F0F3F7] dark:divide-[#20334D]">
            {filtered.length === 0 ? (
              <EmptyState
                icon={InboxIcon}
                title="No conversations found"
                description="Adjust your search or status filter to see more threads."
              />
            ) : (
              filtered.map((conv) => {
                const isActive = activeConversation?.id === conv.id;
                const isUnread = conv.unreadCount > 0 || conv.status === 'unread';
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => handleSelect(conv.id)}
                    className={cn(
                      'w-full text-left p-4 transition-colors flex items-start gap-3 cursor-pointer',
                      isActive
                        ? 'bg-[#F0F4FA] dark:bg-[#20334D]'
                        : 'hover:bg-[#F9FAFC] dark:hover:bg-[#1B2C45]/70'
                    )}
                  >
                    <div
                      style={{ backgroundColor: conv.customerAvatarBg }}
                      className="w-10 h-10 rounded-xl text-white font-display font-semibold text-xs flex items-center justify-center shrink-0"
                    >
                      {conv.customerInitials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p
                          className={cn(
                            'text-sm truncate',
                            isUnread ? 'font-bold text-[#142238] dark:text-white' : 'font-medium text-[#202B3C] dark:text-[#E6EDF7]'
                          )}
                        >
                          {conv.customerName}
                        </p>
                        <span className="text-[11px] text-[#8993A3] dark:text-[#96A9C3] shrink-0">
                          {conv.lastMessageAt}
                        </span>
                      </div>
                      <p className="text-xs text-[#647082] dark:text-[#96A9C3] truncate mt-0.5">
                        {conv.lastMessagePreview}
                      </p>
                      <div className="flex items-center justify-between gap-2 mt-2">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#6C7789] dark:text-[#96A9C3]">
                          <PlatformIcon platform={conv.platform} size="xs" />
                          <span className="truncate">{conv.topic}</span>
                        </div>
                        {conv.status === 'resolved' ? (
                          <span className="text-[11px] font-medium text-[#15803D] dark:text-[#4ADE80]">Resolved</span>
                        ) : isUnread ? (
                          <span className="text-[11px] font-semibold text-white bg-[#FF6B61] px-1.5 py-0.5 rounded leading-none tabular-nums">
                            {Math.max(conv.unreadCount, 1)}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </section>

        {/* Column 2: Active Conversation */}
        <section
          aria-label="Conversation messages"
          className={cn(
            'lg:col-span-8 xl:col-span-6 flex flex-col min-h-[520px] lg:min-h-0 bg-[#F7F8FA] dark:bg-[#0D1626]',
            !mobileShowThread && 'hidden lg:flex'
          )}
        >
          {activeConversation ? (
            <>
              {/* Thread header */}
              <div className="px-4 sm:px-5 py-3.5 bg-white border-b border-[#E4E8EF] dark:bg-[#142238] dark:border-[#263954] flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMobileShowThread(false)}
                    aria-label="Back to conversations"
                    className="lg:hidden p-1.5 -ml-1 rounded-lg hover:bg-[#F2F4F8] text-[#142238] dark:hover:bg-[#20334D] dark:text-white cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-[#142238] dark:text-white truncate">
                      {activeConversation.customerName}
                    </h2>
                    <p className="text-xs text-[#647082] dark:text-[#96A9C3] truncate">
                      {PLATFORM_LABELS[activeConversation.platform]} · {activeConversation.customerHandle}
                    </p>
                  </div>
                </div>

                <Button
                  variant={activeConversation.status === 'resolved' ? 'outline' : 'navy'}
                  size="sm"
                  onClick={() => {
                    const nextResolved = activeConversation.status !== 'resolved';
                    resolveConversation(activeConversation.id, nextResolved);
                    notify({
                      title: nextResolved ? 'Conversation marked resolved' : 'Conversation reopened',
                      description: 'Local demo status updated.',
                      tone: 'info',
                    });
                  }}
                >
                  {activeConversation.status === 'resolved' ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reopen</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark resolved</span>
                    </>
                  )}
                </Button>
              </div>

              {/* Message bubbles */}
              <div className="flex-1 overflow-y-auto scrollbar-light p-4 sm:p-5 space-y-4">
                {activeConversation.messages.map((msg) => {
                  const isAgent = msg.sender === 'agent';
                  return (
                    <div
                      key={msg.id}
                      className={cn('flex flex-col', isAgent ? 'items-end' : 'items-start')}
                    >
                      <div
                        className={cn(
                          'max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                          isAgent
                            ? 'bg-[#142238] text-white dark:bg-[#FF6B61] rounded-br-md'
                            : 'bg-white text-[#202B3C] border border-[#E4E8EF] dark:bg-[#142238] dark:text-[#E6EDF7] dark:border-[#2C415F] rounded-bl-md'
                        )}
                      >
                        <p>{msg.text}</p>
                      </div>
                      <span className="text-[11px] text-[#8993A3] dark:text-[#96A9C3] mt-1 px-1">
                        {msg.authorName} · {msg.sentAt}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Composer */}
              <form
                onSubmit={handleSend}
                className="p-4 bg-white border-t border-[#E4E8EF] dark:bg-[#142238] dark:border-[#263954] space-y-2.5 shrink-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <Popover.Root open={savedOpen} onOpenChange={setSavedOpen}>
                    <Popover.Trigger asChild>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#142238] hover:text-[#FF6B61] dark:text-[#DCE5F2] dark:hover:text-[#FF857D] transition-colors cursor-pointer"
                      >
                        <MessageSquareText className="w-3.5 h-3.5" />
                        <span>Insert saved reply</span>
                      </button>
                    </Popover.Trigger>
                    <Popover.Portal>
                      <Popover.Content
                        align="start"
                        sideOffset={8}
                        className="z-[80] w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-[#DCE2EC] bg-white p-2 shadow-xl space-y-1 dark:border-[#2C415F] dark:bg-[#142238]"
                      >
                        {MOCK_SAVED_REPLIES.map((sr) => (
                          <button
                            key={sr.id}
                            type="button"
                            onClick={() => {
                              setDraftReply(sr.body);
                              setSavedOpen(false);
                            }}
                            className="w-full text-left rounded-lg p-2.5 hover:bg-[#F7F8FA] dark:hover:bg-[#20334D] transition-colors cursor-pointer"
                          >
                            <p className="text-xs font-semibold text-[#142238] dark:text-white">
                              {sr.title} <span className="text-[#8993A3] font-normal">· {sr.category}</span>
                            </p>
                            <p className="text-xs text-[#647082] dark:text-[#96A9C3] line-clamp-2 mt-0.5">{sr.body}</p>
                          </button>
                        ))}
                      </Popover.Content>
                    </Popover.Portal>
                  </Popover.Root>
                  <span className="text-[11px] text-[#8993A3] dark:text-[#96A9C3]">Local demo reply only</span>
                </div>

                <div className="flex items-end gap-2">
                  <textarea
                    rows={2}
                    value={draftReply}
                    onChange={(e) => setDraftReply(e.target.value)}
                    placeholder={`Reply to ${activeConversation.customerName}...`}
                    aria-label="Reply message"
                    className="flex-1 rounded-lg border border-[#D8DFE9] bg-[#F7F8FA] p-2.5 text-sm text-[#202B3C] placeholder:text-[#8993A3] focus:bg-white focus:border-[#142238] focus:outline-none resize-none dark:border-[#2C415F] dark:bg-[#0D1626] dark:text-[#E6EDF7] dark:focus:bg-[#101C2F] dark:focus:border-[#FF6B61]"
                  />
                  <Button type="submit" variant="primary" size="md" disabled={!draftReply.trim()}>
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <EmptyState
              icon={InboxIcon}
              title="Select a conversation"
              description="Choose a message thread from the left panel to review history and compose a demo reply."
            />
          )}
        </section>

        {/* Column 3: Contact Details */}
        <aside
          aria-label="Contact details"
          className="hidden xl:flex xl:col-span-3 border-l border-[#E4E8EF] bg-white dark:border-[#263954] dark:bg-[#142238] flex-col overflow-y-auto p-5"
        >
          {activeConversation ? (
            <div className="space-y-6">
              <div className="flex flex-col items-center text-center pb-5 border-b border-[#EDF0F5] dark:border-[#263954]">
                <div
                  style={{ backgroundColor: activeConversation.customerAvatarBg }}
                  className="w-14 h-14 rounded-2xl text-white font-display font-semibold text-base flex items-center justify-center mb-3"
                >
                  {activeConversation.customerInitials}
                </div>
                <h3 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                  {activeConversation.customerName}
                </h3>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">{activeConversation.customerHandle}</p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#6C7789] dark:text-[#96A9C3]">Channel</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#142238] dark:text-white">
                    <PlatformIcon platform={activeConversation.platform} size="xs" />
                    {PLATFORM_LABELS[activeConversation.platform]}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6C7789] dark:text-[#96A9C3]">Status</span>
                  <span className="font-medium capitalize text-[#142238] dark:text-white">
                    {activeConversation.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6C7789] dark:text-[#96A9C3]">Customer since</span>
                  <span className="font-medium text-[#142238] dark:text-white">{activeConversation.customerSince}</span>
                </div>
                <div className="flex items-center gap-2 text-[#4B5668] dark:text-[#B5C4D8] pt-2 border-t border-[#EDF0F5] dark:border-[#263954]">
                  <MapPin className="w-3.5 h-3.5 text-[#8993A3]" />
                  <span>{activeConversation.customerLocation}</span>
                </div>
                {activeConversation.customerEmail ? (
                  <div className="flex items-center gap-2 text-[#4B5668] dark:text-[#B5C4D8]">
                    <Mail className="w-3.5 h-3.5 text-[#8993A3]" />
                    <span className="truncate">{activeConversation.customerEmail}</span>
                  </div>
                ) : null}
              </div>

              <div className="pt-4 border-t border-[#EDF0F5] dark:border-[#263954]">
                <p className="text-xs font-semibold text-[#142238] dark:text-white mb-2">Topic</p>
                <p className="text-xs text-[#5F6B7E] dark:text-[#B5C4D8]">{activeConversation.topic}</p>
              </div>

              <div className="pt-4 border-t border-[#EDF0F5] dark:border-[#263954]">
                <p className="text-xs font-semibold text-[#142238] dark:text-white mb-2">Conversation labels</p>
                <p className="text-xs text-[#5F6B7E] dark:text-[#B5C4D8]">{activeConversation.tags.join(' · ')}</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#8993A3] dark:text-[#96A9C3] text-center my-auto">
              Contact details appear when a thread is selected.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
