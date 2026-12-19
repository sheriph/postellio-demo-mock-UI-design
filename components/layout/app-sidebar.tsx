'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PanelLeftClose, PanelLeftOpen, Send } from 'lucide-react';
import {
  ACCOUNT_NAV,
  BRAND_NAV,
  COMING_SOON_NAV,
  PRIMARY_NAV,
  type NavItemConfig,
} from '@/components/navigation/nav-config';
import { BrandSwitcher } from '@/components/navigation/brand-switcher';
import { usePostellio } from '@/hooks/use-postellio-state';
import { cn } from '@/lib/utils';

function SidebarGroup({
  label,
  items,
  pathname,
  collapsed,
  unreadInboxCount,
  onNavigate,
}: {
  label?: string;
  items: NavItemConfig[];
  pathname: string;
  collapsed: boolean;
  unreadInboxCount: number;
  onNavigate?: () => void;
}) {
  return (
    <div className="space-y-1">
      {label && !collapsed ? (
        <p className="px-3 pb-1 text-[11px] font-medium tracking-wide text-[#7E92AE]">
          {label}
        </p>
      ) : null}
      {label && collapsed ? <div className="my-2 border-t border-white/10 mx-2" /> : null}

      <ul className="space-y-0.5">
        {items.map((item) => {
          const isActive =
            item.href === '/dashboard'
              ? pathname === '/dashboard' || pathname === '/'
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          const showBadge = item.badgeCountKey === 'inbox' && unreadInboxCount > 0;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'group relative flex items-center gap-2.5 rounded-lg text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61]',
                  collapsed ? 'justify-center px-0 py-2 mx-1' : 'px-2.5 py-1.5',
                  isActive
                    ? 'bg-[#20334D] text-white'
                    : item.comingSoon
                      ? 'text-[#90A2BC] hover:bg-[#1B2C45] hover:text-[#DCE5F2]'
                      : 'text-[#C2CFE1] hover:bg-[#1B2C45] hover:text-white'
                )}
              >
                <Icon
                  className={cn(
                    'w-4 h-4 shrink-0 transition-colors',
                    isActive
                      ? 'text-[#FF6B61]'
                      : item.comingSoon
                        ? 'text-[#7387A4] group-hover:text-[#B9C8DC]'
                        : 'text-[#96A9C3] group-hover:text-white'
                  )}
                />
                {!collapsed ? (
                  <>
                    <span className="truncate flex-1">{item.label}</span>
                    {showBadge ? (
                      <span className="tabular-nums text-[11px] font-semibold text-white bg-[#FF6B61] rounded-md px-1.5 py-0.5 leading-none">
                        {unreadInboxCount}
                      </span>
                    ) : null}
                    {item.comingSoon ? (
                      <span className="text-[11px] font-medium text-[#7F94B2]">Soon</span>
                    ) : null}
                  </>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function AppSidebar({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebarCollapsed, conversations, selectedBrandId } =
    usePostellio();

  const collapsed = mobile ? false : sidebarCollapsed;
  const unreadInboxCount = conversations.filter(
    (c) => c.brandId === selectedBrandId && (c.unreadCount > 0 || c.status === 'unread')
  ).length;

  return (
    <aside
      aria-label="Primary workspace navigation"
      className={cn(
        'flex flex-col bg-[#142238] text-white h-full border-r border-[#1F324D] shrink-0 transition-[width] duration-200 ease-out',
        mobile ? 'w-[280px]' : collapsed ? 'w-[72px]' : 'w-[264px]'
      )}
    >
      {/* Brand mark header */}
      <div
        className={cn(
          'flex items-center h-16 px-4 border-b border-white/[0.08] shrink-0',
          collapsed ? 'justify-center px-2' : 'justify-between'
        )}
      >
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-[#FF6B61] text-white inline-flex items-center justify-center shrink-0">
            <Send className="w-4 h-4 -rotate-12" />
          </span>
          {!collapsed ? (
            <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap">
              Postellio
            </span>
          ) : null}
        </Link>

        {!mobile && !collapsed ? (
          <button
            type="button"
            onClick={toggleSidebarCollapsed}
            aria-label="Collapse sidebar"
            className="p-1.5 rounded-lg text-[#95A7C1] hover:text-white hover:bg-[#20334D] transition-colors cursor-pointer"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        ) : null}
      </div>

      {/* Expand button when collapsed */}
      {!mobile && collapsed ? (
        <div className="px-2 pt-3 flex justify-center">
          <button
            type="button"
            onClick={toggleSidebarCollapsed}
            aria-label="Expand sidebar"
            className="p-2 rounded-lg text-[#95A7C1] hover:text-white hover:bg-[#20334D] transition-colors cursor-pointer"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        </div>
      ) : null}

      {/* Brand switcher */}
      <div className={cn('px-3 pt-4 pb-3 shrink-0', collapsed && 'px-2')}>
        <BrandSwitcher collapsed={collapsed} onSelectComplete={onNavigate} />
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto scrollbar-navy px-3 pb-4 space-y-5">
        <SidebarGroup
          items={PRIMARY_NAV}
          pathname={pathname}
          collapsed={collapsed}
          unreadInboxCount={unreadInboxCount}
          onNavigate={onNavigate}
        />
        <SidebarGroup
          label="Brand Management"
          items={BRAND_NAV}
          pathname={pathname}
          collapsed={collapsed}
          unreadInboxCount={unreadInboxCount}
          onNavigate={onNavigate}
        />
        <SidebarGroup
          label="Coming Soon"
          items={COMING_SOON_NAV}
          pathname={pathname}
          collapsed={collapsed}
          unreadInboxCount={unreadInboxCount}
          onNavigate={onNavigate}
        />
        <SidebarGroup
          label="Account"
          items={ACCOUNT_NAV}
          pathname={pathname}
          collapsed={collapsed}
          unreadInboxCount={unreadInboxCount}
          onNavigate={onNavigate}
        />
      </nav>
    </aside>
  );
}
