'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOMEPAGE_FAQS } from '@/config/pricing';
import { cn } from '@/lib/utils';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(HOMEPAGE_FAQS[0]?.id ?? null);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-[#E4E8EF] rounded-2xl border border-[#E4E8EF] bg-white dark:divide-[#20334D] dark:border-[#263954] dark:bg-[#101C2F]">
      {HOMEPAGE_FAQS.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F7F8FA] dark:hover:bg-[#142238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF6B61] cursor-pointer"
              >
                <span className="font-display text-[15px] font-semibold text-[#142238] dark:text-white">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-[#647082] transition-transform duration-200 dark:text-[#96A9C3]',
                    isOpen && 'rotate-180 text-[#FF6B61]'
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-6 pb-5 pt-0.5 text-sm leading-relaxed text-[#526075] dark:text-[#B5C4D8]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
