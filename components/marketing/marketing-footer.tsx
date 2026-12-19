import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Send } from 'lucide-react';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import {
  APP_COPYRIGHT_YEAR,
  CONTACT_ADDRESS,
  CONTACT_EMAIL_PLACEHOLDER,
  OPERATOR_LEGAL_NAME,
} from '@/config/pricing';

const PRODUCT_LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/dashboard', label: 'Workspace Preview' },
];

const COMPANY_LINKS = [
  { href: '/#faq', label: 'FAQ' },
  { href: '/#company', label: 'Company' },
  { href: '/login', label: 'Sign In' },
  { href: '/register', label: 'Create Account' },
];

const LEGAL_LINKS = [
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-[#E4E8EF] bg-white dark:border-[#20334D] dark:bg-[#0D1626]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#142238] text-white dark:bg-[#20334D] shrink-0">
                <Send className="h-4 w-4 text-[#FF6B61] -rotate-12" />
              </span>
              <span className="font-display text-[17px] font-bold tracking-tight text-[#142238] dark:text-white">
                Postellio
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#5F6B7E] dark:text-[#96A9C3]">
              A focused social media management workspace for marketers, small businesses, and agencies across Africa and worldwide.
            </p>
            <div className="space-y-2 text-sm text-[#4B5668] dark:text-[#B5C4D8]">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#FF6B61] shrink-0" />
                <a
                  href={`mailto:${CONTACT_EMAIL_PLACEHOLDER}`}
                  className="font-medium text-[#142238] underline decoration-[#D8DFE9] underline-offset-4 hover:decoration-[#FF6B61] dark:text-white dark:decoration-[#2C415F]"
                >
                  {CONTACT_EMAIL_PLACEHOLDER}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FF6B61] shrink-0" />
                <span>{CONTACT_ADDRESS}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142238] dark:text-white mb-3.5">
                Product
              </h3>
              <ul className="space-y-2.5">
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#5F6B7E] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142238] dark:text-white mb-3.5">
                Company
              </h3>
              <ul className="space-y-2.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#5F6B7E] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142238] dark:text-white mb-3.5">
                Legal
              </h3>
              <ul className="space-y-2.5">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#5F6B7E] hover:text-[#142238] dark:text-[#96A9C3] dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E4E8EF] pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#20334D]">
          <p className="text-xs text-[#647082] dark:text-[#96A9C3]">
            © {APP_COPYRIGHT_YEAR} Postellio. Operated by {OPERATOR_LEGAL_NAME}.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-[#647082] dark:text-[#96A9C3]">
              {CONTACT_ADDRESS} · Frontend preview using local sample data.
            </p>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
