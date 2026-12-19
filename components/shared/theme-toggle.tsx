'use client';

import React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme, type ThemePreference } from '@/hooks/use-theme';
import { cn } from '@/lib/utils';

const THEME_OPTIONS: { value: ThemePreference; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Color theme: ${theme} (active: ${resolvedTheme})`}
          title={`Theme: ${theme}`}
          className={cn(
            'inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E4E8EF] bg-white text-[#4B5668] hover:bg-[#F2F4F8] hover:text-[#142238] dark:border-[#2C415F] dark:bg-[#142238] dark:text-[#C2CFE1] dark:hover:bg-[#20334D] dark:hover:text-white transition-colors cursor-pointer shrink-0',
            className
          )}
        >
          {resolvedTheme === 'dark' ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[90] w-40 rounded-xl border border-[#DCE2EC] bg-white p-1 shadow-xl dark:border-[#2C415F] dark:bg-[#142238]"
        >
          {THEME_OPTIONS.map((option) => {
            const Icon = option.icon;
            const active = theme === option.value;
            return (
              <DropdownMenu.Item
                key={option.value}
                onSelect={() => setTheme(option.value)}
                className={cn(
                  'flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium outline-none cursor-pointer transition-colors',
                  active
                    ? 'bg-[#F0F4FA] text-[#142238] dark:bg-[#20334D] dark:text-white'
                    : 'text-[#4B5668] hover:bg-[#F7F8FA] hover:text-[#142238] dark:text-[#C2CFE1] dark:hover:bg-[#1B2C45] dark:hover:text-white'
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{option.label}</span>
                </span>
                {active ? <Check className="w-3.5 h-3.5 text-[#FF6B61]" /> : null}
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
