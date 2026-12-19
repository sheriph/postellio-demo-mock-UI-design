import type { Metadata } from 'next';
import { Mail, Building2, Clock } from 'lucide-react';
import { MarketingShell } from '@/components/marketing/marketing-shell';
import { ContactForm } from '@/components/marketing/contact-form';
import { CONTACT_EMAIL_PLACEHOLDER, OPERATOR_LEGAL_NAME } from '@/config/pricing';

export const metadata: Metadata = {
  title: 'Contact — Postellio',
  description: 'Get in touch with the Postellio team about workspaces, agencies, or product feedback.',
};

export default function ContactPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B61]">
                Contact
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#142238] dark:text-white">
                Let’s talk about your workflow
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#526075] dark:text-[#B5C4D8]">
                Have questions about multi-brand management, supported platforms, or our launch plans? Send a note using the demo form or email us directly.
              </p>
            </div>

            <div className="space-y-4 border-t border-[#E4E8EF] pt-6 dark:border-[#20334D]">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61] shrink-0">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL_PLACEHOLDER}`}
                    className="text-sm font-medium text-[#142238] hover:text-[#FF6B61] dark:text-white transition-colors"
                  >
                    {CONTACT_EMAIL_PLACEHOLDER}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61] shrink-0">
                  <Building2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
                    Operated by
                  </p>
                  <p className="text-sm font-medium text-[#142238] dark:text-white">
                    {OPERATOR_LEGAL_NAME}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F4F8] text-[#142238] dark:bg-[#20334D] dark:text-[#FF6B61] shrink-0">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#647082] dark:text-[#96A9C3]">
                    Hours
                  </p>
                  <p className="text-sm text-[#4B5668] dark:text-[#B5C4D8]">
                    Monday – Friday, 9:00 AM – 5:00 PM WAT
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
