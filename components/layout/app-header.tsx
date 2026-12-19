'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Popover from '@radix-ui/react-popover';
import {
  Bell,
  ChevronRight,
  HelpCircle,
  Menu,
  Search,
  SquarePen,
  Settings,
  CreditCard,
  Layers,
  Check,
  CalendarDays,
  BarChart3,
  Inbox,
  Globe,
  LogOut,
} from 'lucide-react';
import { getPageMetaFromPath } from '@/components/navigation/nav-config';
import { usePostellio } from '@/hooks/use-postellio-state';
import { BrandAvatar } from '@/components/shared/platform-badge';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Modal } from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';
import { cn } from '@/lib/utils';

export function AppHeader({ onOpenMobileNav }: { onOpenMobileNav: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { notify } = useToast();
  const {
    selectedBrand,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    posts,
    isAuthenticated,
    demoUserEmail,
    signOutDemo,
  } = usePostellio();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const meta = getPageMetaFromPath(pathname);

  const brandNotifications = notifications.filter(
    (n) => n.brandId === selectedBrand.id || n.brandId === 'brand-urban-bites'
  );
  const unreadCount = brandNotifications.filter((n) => !n.read).length;

  const quickLinks = [
    { label: 'Overview Dashboard', href: '/dashboard', icon: Layers },
    { label: 'Content Calendar', href: '/calendar', icon: CalendarDays },
    { label: 'Create Post Composer', href: '/publishing', icon: SquarePen },
    { label: 'Brand Analytics', href: '/analytics', icon: BarChart3 },
    { label: 'Unified Inbox', href: '/inbox', icon: Inbox },
    { label: 'Billing & Subscription', href: '/billing', icon: CreditCard },
  ];

  const matchingLinks = quickLinks.filter((l) =>
    l.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const matchingPosts = searchQuery.trim()
    ? posts
        .filter(
          (p) =>
            p.brandId === selectedBrand.id &&
            (p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.caption.toLowerCase().includes(searchQuery.toLowerCase()))
        )
        .slice(0, 4)
    : [];

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#101C2F]/95 backdrop-blur-sm border-b border-[#E4E8EF] dark:border-[#263954] px-4 lg:px-7 flex items-center justify-between gap-4 shrink-0 transition-colors">
        {/* Left: Mobile trigger + Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#142238] hover:bg-[#F2F4F8] dark:text-[#E6EDF7] dark:hover:bg-[#20334D] transition-colors shrink-0 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 min-w-0 text-sm">
            <span className="hidden sm:inline text-[#6C7789] dark:text-[#96A9C3] whitespace-nowrap">{meta.section}</span>
            <ChevronRight className="hidden sm:inline w-3.5 h-3.5 text-[#B4BECC] dark:text-[#556B8A] shrink-0" />
            <span className="font-display font-semibold text-[#142238] dark:text-white truncate">
              {meta.title}
            </span>
            <span className="hidden md:inline text-[#CBD3DF] dark:text-[#415776] px-1">·</span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-[#5F6B7E] dark:text-[#B5C4D8] whitespace-nowrap">
              <BrandAvatar brand={selectedBrand} size="xs" />
              <span>{selectedBrand.name}</span>
            </span>
          </nav>
        </div>

        {/* Right: Search + Theme + Notifications + Help + Account */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search workspace"
            className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-[#E4E8EF] bg-[#F7F8FA] hover:bg-[#EEF1F6] text-xs text-[#647082] dark:border-[#2C415F] dark:bg-[#142238] dark:hover:bg-[#20334D] dark:text-[#B5C4D8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#8993A3]" />
            <span>Search...</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search workspace"
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#4B5668] hover:bg-[#F2F4F8] dark:text-[#C2CFE1] dark:hover:bg-[#20334D] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <ThemeToggle />

          {/* Notifications */}
          <Popover.Root>
            <Popover.Trigger asChild>
              <button
                type="button"
                aria-label={`Notifications (${unreadCount} unread)`}
                className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4B5668] hover:bg-[#F2F4F8] hover:text-[#142238] dark:text-[#C2CFE1] dark:hover:bg-[#20334D] dark:hover:text-white transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 ? (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF6B61]" />
                ) : null}
              </button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                align="end"
                sideOffset={8}
                className="z-[80] w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-[#DCE2EC] bg-white shadow-xl overflow-hidden dark:border-[#2C415F] dark:bg-[#142238]"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#E4E8EF] dark:border-[#263954]">
                  <p className="text-sm font-semibold text-[#142238] dark:text-white">Notifications</p>
                  {unreadCount > 0 ? (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#D1483E] hover:text-[#B4332A] dark:text-[#FF857D] cursor-pointer"
                    >
                      <Check className="w-3 h-3" />
                      <span>Mark read</span>
                    </button>
                  ) : null}
                </div>
                <div className="max-h-80 overflow-y-auto scrollbar-light divide-y divide-[#F0F3F7] dark:divide-[#20334D]">
                  {brandNotifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(item.id);
                        router.push(item.href);
                      }}
                      className={cn(
                        'w-full text-left px-4 py-3 hover:bg-[#F7F8FA] dark:hover:bg-[#1B2C45] transition-colors cursor-pointer',
                        !item.read && 'bg-[#FFF7F6] dark:bg-[#FF6B61]/10'
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-[#142238] dark:text-white truncate">
                          {item.title}
                        </p>
                        <span className="text-[11px] text-[#8993A3] dark:text-[#96A9C3] shrink-0">
                          {item.timeLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#5F6B7E] dark:text-[#B5C4D8] mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </button>
                  ))}
                </div>
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>

          <Link
            href="/help"
            aria-label="Help and support"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4B5668] hover:bg-[#F2F4F8] hover:text-[#142238] dark:text-[#C2CFE1] dark:hover:bg-[#20334D] dark:hover:text-white transition-colors"
          >
            <HelpCircle className="w-4 h-4" />
          </Link>

          <Link
            href="/publishing"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#FF6B61] hover:bg-[#F2584D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <SquarePen className="w-3.5 h-3.5" />
            <span>Create Post</span>
          </Link>

          {/* User menu */}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                aria-label="Open account menu for Amaka Okafor"
                className="inline-flex items-center gap-2 rounded-lg p-1 hover:bg-[#F2F4F8] dark:hover:bg-[#20334D] transition-colors cursor-pointer shrink-0"
              >
                <img
                  src="/images/avatar-marketing-lead.jpg"
                  alt="Amaka Okafor"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-lg object-cover border border-[#E4E8EF] dark:border-[#2C415F]"
                />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-[80] w-56 rounded-xl border border-[#DCE2EC] bg-white p-1.5 shadow-xl dark:border-[#2C415F] dark:bg-[#142238]"
              >
                <div className="px-3 py-2 border-b border-[#E4E8EF] dark:border-[#263954] mb-1">
                  <p className="text-sm font-semibold text-[#142238] dark:text-white">Amaka Okafor</p>
                  <p className="text-xs text-[#6C7789] dark:text-[#96A9C3] truncate">
                    {demoUserEmail || 'amaka@postellio.example.com'}
                  </p>
                </div>
                <DropdownMenu.Item asChild>
                  <Link
                    href="/settings"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#202B3C] hover:bg-[#F7F8FA] dark:text-[#DCE5F2] dark:hover:bg-[#20334D] outline-none cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-[#647082] dark:text-[#96A9C3]" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item asChild>
                  <Link
                    href="/brands"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#202B3C] hover:bg-[#F7F8FA] dark:text-[#DCE5F2] dark:hover:bg-[#20334D] outline-none cursor-pointer"
                  >
                    <Layers className="w-4 h-4 text-[#647082] dark:text-[#96A9C3]" />
                    <span>Manage Brands</span>
                  </Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item asChild>
                  <Link
                    href="/billing"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#202B3C] hover:bg-[#F7F8FA] dark:text-[#DCE5F2] dark:hover:bg-[#20334D] outline-none cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-[#647082] dark:text-[#96A9C3]" />
                    <span>Billing &amp; Subscription</span>
                  </Link>
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-[#E4E8EF] dark:bg-[#263954]" />
                <DropdownMenu.Item asChild>
                  <Link
                    href="/"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#202B3C] hover:bg-[#F7F8FA] dark:text-[#DCE5F2] dark:hover:bg-[#20334D] outline-none cursor-pointer"
                  >
                    <Globe className="w-4 h-4 text-[#647082] dark:text-[#96A9C3]" />
                    <span>Public homepage</span>
                  </Link>
                </DropdownMenu.Item>
                {isAuthenticated ? (
                  <DropdownMenu.Item
                    onSelect={() => {
                      signOutDemo();
                      notify({
                        title: 'Signed out of demo session',
                        description: 'Returned to public homepage.',
                        tone: 'info',
                      });
                      router.push('/');
                    }}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#B91C1C] hover:bg-[#FEF2F2] dark:text-[#FCA5A5] dark:hover:bg-[#B91C1C]/20 outline-none cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign out demo</span>
                  </DropdownMenu.Item>
                ) : null}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </header>

      <Modal
        open={searchOpen}
        onOpenChange={setSearchOpen}
        title="Quick Search"
        description={`Jump across pages or search mock posts for ${selectedBrand.name}.`}
        maxWidthClass="max-w-md"
      >
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8993A3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search screens or scheduled posts..."
              className="w-full h-10 rounded-lg border border-[#D8DFE9] bg-[#F7F8FA] pl-9 pr-3 text-sm text-[#202B3C] focus:bg-white focus:border-[#142238] focus:outline-none dark:border-[#2C415F] dark:bg-[#0D1626] dark:text-[#E6EDF7] dark:focus:bg-[#101C2F] dark:focus:border-[#FF6B61]"
            />
          </div>

          <div>
            <p className="text-xs font-medium text-[#6C7789] dark:text-[#96A9C3] mb-2">Quick Navigation</p>
            <div className="space-y-1">
              {matchingLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                      router.push(item.href);
                    }}
                    className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#202B3C] hover:bg-[#F7F8FA] dark:text-[#E6EDF7] dark:hover:bg-[#20334D] transition-colors cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-[#647082] dark:text-[#96A9C3]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {matchingPosts.length > 0 ? (
            <div className="pt-3 border-t border-[#E4E8EF] dark:border-[#263954]">
              <p className="text-xs font-medium text-[#6C7789] dark:text-[#96A9C3] mb-2">Posts in {selectedBrand.name}</p>
              <div className="space-y-1">
                {matchingPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                      router.push('/calendar');
                    }}
                    className="w-full text-left rounded-lg px-3 py-2 hover:bg-[#F7F8FA] dark:hover:bg-[#20334D] transition-colors cursor-pointer"
                  >
                    <p className="text-sm font-medium text-[#142238] dark:text-white truncate">{post.title}</p>
                    <p className="text-xs text-[#6C7789] dark:text-[#96A9C3] truncate">{post.caption}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Modal>
    </>
  );
}
