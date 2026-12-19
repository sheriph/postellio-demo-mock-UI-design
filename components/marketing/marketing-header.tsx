'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ArrowRight, Menu, Send, X } from 'lucide-react';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { usePostellio } from '@/hooks/use-postellio-state';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function MarketingLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61]',
        className
      )}
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#142238] text-white dark:bg-[#20334D] shrink-0">
        <Send className="h-4 w-4 text-[#FF6B61] -rotate-12" />
      </span>
      <span className="font-display text-[17px] font-bold tracking-tight text-[#142238] dark:text-white">
        Postellio
      </span>
    </Link>
  );
}

export function MarketingHeader() {
  const pathname = usePathname();
  const { isAuthenticated } = usePostellio();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E8EF] bg-white/90 backdrop-blur-md dark:border-[#20334D] dark:bg-[#0D1626]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8 min-w-0">
          <MarketingLogo />
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61]',
                    active
                      ? 'text-[#142238] bg-[#F2F4F8] dark:text-white dark:bg-[#1B2C45]'
                      : 'text-[#526075] hover:text-[#142238] hover:bg-[#F7F8FA] dark:text-[#B5C4D8] dark:hover:text-white dark:hover:bg-[#142238]'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          {isAuthenticated ? (
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FF6B61] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#F2584D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] focus-visible:ring-offset-2"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-lg px-3.5 text-sm font-medium text-[#202B3C] transition-colors hover:bg-[#F2F4F8] dark:text-[#DCE5F2] dark:hover:bg-[#1B2C45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61]"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FF6B61] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#F2584D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] focus-visible:ring-offset-2"
              >
                <span>Start Free</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden shrink-0">
          <ThemeToggle />
          <DialogPrimitive.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogPrimitive.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E8EF] bg-white text-[#142238] hover:bg-[#F2F4F8] dark:border-[#2C415F] dark:bg-[#142238] dark:text-[#E6EDF7] dark:hover:bg-[#20334D] transition-colors cursor-pointer"
              >
                <Menu className="h-4 w-4" />
              </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-[#0D1626]/55 backdrop-blur-[2px]" />
              <DialogPrimitive.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-[75] flex w-[min(20rem,88vw)] flex-col border-l border-[#E4E8EF] bg-white p-6 shadow-2xl dark:border-[#263954] dark:bg-[#101C2F]"
              >
                <div className="flex items-center justify-between pb-5 border-b border-[#E4E8EF] dark:border-[#20334D]">
                  <DialogPrimitive.Title className="font-display text-base font-bold text-[#142238] dark:text-white">
                    Postellio
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Close
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#5F6B7E] hover:bg-[#F2F4F8] hover:text-[#142238] dark:text-[#B5C4D8] dark:hover:bg-[#20334D] dark:hover:text-white transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </DialogPrimitive.Close>
                </div>

                <nav aria-label="Mobile navigation" className="mt-5 flex flex-col gap-1">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      pathname === '/'
                        ? 'bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-white'
                        : 'text-[#4B5668] hover:bg-[#F7F8FA] dark:text-[#C2CFE1] dark:hover:bg-[#1B2C45]'
                    )}
                  >
                    Home
                  </Link>
                  {NAV_LINKS.map((link) => {
                    const active = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                          active
                            ? 'bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-white'
                            : 'text-[#4B5668] hover:bg-[#F7F8FA] dark:text-[#C2CFE1] dark:hover:bg-[#1B2C45]'
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-auto pt-6 border-t border-[#E4E8EF] dark:border-[#20334D] flex flex-col gap-2.5">
                  {isAuthenticated ? (
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF6B61] px-4 text-sm font-semibold text-white hover:bg-[#F2584D] transition-colors"
                    >
                      <span>Go to Dashboard</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex h-11 items-center justify-center rounded-lg border border-[#D8DFE9] bg-white px-4 text-sm font-medium text-[#142238] hover:bg-[#F7F8FA] dark:border-[#2C415F] dark:bg-[#142238] dark:text-[#E6EDF7] dark:hover:bg-[#20334D] transition-colors"
                      >
                        Login
                      </Link>
                      <Link
                        href="/register"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF6B61] px-4 text-sm font-semibold text-white hover:bg-[#F2584D] transition-colors"
                      >
                        <span>Start Free</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </>
                  )}
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>
    </header>
  );
}
