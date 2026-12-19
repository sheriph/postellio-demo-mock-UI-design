'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  LayoutDashboard,
  CalendarDays,
  SquarePen,
  Inbox,
  BarChart3,
  X,
} from 'lucide-react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { AppHeader } from '@/components/layout/app-header';
import { cn } from '@/lib/utils';

const MOBILE_TABS = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Calendar', href: '/calendar', icon: CalendarDays },
  { label: 'Compose', href: '/publishing', icon: SquarePen },
  { label: 'Inbox', href: '/inbox', icon: Inbox },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
];

export function AppShell({
  children,
  flush = false,
}: {
  children: React.ReactNode;
  flush?: boolean;
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen w-full flex bg-[#F7F8FA] dark:bg-[#0D1626] transition-colors">
      {/* Desktop persistent sidebar */}
      <div className="hidden lg:block sticky top-0 h-screen">
        <AppSidebar />
      </div>

      {/* Mobile slide-over drawer */}
      <DialogPrimitive.Root open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-[#142238]/55 backdrop-blur-[2px] lg:hidden" />
          <DialogPrimitive.Content
            aria-label="Mobile navigation menu"
            className="fixed inset-y-0 left-0 z-[75] flex lg:hidden outline-none shadow-2xl"
          >
            <DialogPrimitive.Title className="sr-only">
              Postellio Navigation
            </DialogPrimitive.Title>
            <AppSidebar mobile onNavigate={() => setMobileNavOpen(false)} />
            <DialogPrimitive.Close
              aria-label="Close navigation menu"
              className="absolute top-3.5 -right-12 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-white/25 inline-flex items-center justify-center backdrop-blur-sm"
            >
              <X className="w-5 h-5" />
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      {/* Main workspace column */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <AppHeader onOpenMobileNav={() => setMobileNavOpen(true)} />

        <main
          className={cn(
            'flex-1 min-w-0 pb-20 lg:pb-8',
            flush ? 'p-0' : 'px-4 py-6 sm:px-6 lg:px-8 max-w-[1440px] w-full mx-auto'
          )}
        >
          {children}
        </main>

        {/* Subtle mobile bottom nav (<= 60px, well under 15% mobile sticky cap) */}
        <nav
          aria-label="Mobile quick navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-15 bg-white border-t border-[#E4E8EF] dark:bg-[#101C2F] dark:border-[#263954] grid grid-cols-5"
        >
          {MOBILE_TABS.map((tab) => {
            const active =
              tab.href === '/dashboard'
                ? pathname === '/dashboard' || pathname === '/'
                : pathname.startsWith(tab.href);
            const Icon = tab.icon;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  'flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
                  active
                    ? 'text-[#FF6B61]'
                    : 'text-[#647082] dark:text-[#96A9C3]'
                )}
              >
                <Icon className="w-4.5 h-4.5" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
