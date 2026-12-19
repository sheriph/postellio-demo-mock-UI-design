'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Check, ChevronsUpDown, Plus, Search } from 'lucide-react';
import { usePostellio } from '@/hooks/use-postellio-state';
import { BrandAvatar, PlatformIcon } from '@/components/shared/platform-badge';
import { useToast } from '@/components/ui/toast-provider';
import { cn } from '@/lib/utils';

export function BrandSwitcher({
  collapsed = false,
  onSelectComplete,
}: {
  collapsed?: boolean;
  onSelectComplete?: () => void;
}) {
  const { brands, selectedBrand, selectBrand } = usePostellio();
  const { notify } = useToast();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.industry.toLowerCase().includes(q) ||
        b.location.toLowerCase().includes(q)
    );
  }, [brands, query]);

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <button
          type="button"
          aria-label={`Switch brand. Current brand: ${selectedBrand.name}`}
          className={cn(
            'w-full flex items-center gap-2.5 rounded-xl bg-[#20334D] hover:bg-[#273E5E] border border-[#2D4260] transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61]',
            collapsed ? 'justify-center p-2' : 'px-2.5 py-2.5'
          )}
        >
          <BrandAvatar brand={selectedBrand} size="sm" />
          {!collapsed ? (
            <>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white truncate leading-tight">
                  {selectedBrand.name}
                </p>
                <p className="text-xs text-[#A3B3CA] truncate leading-tight mt-0.5">
                  {selectedBrand.connectedPlatforms.length} accounts · {selectedBrand.location.split(',')[0]}
                </p>
              </div>
              <ChevronsUpDown className="w-4 h-4 text-[#A3B3CA] shrink-0" />
            </>
          ) : null}
        </button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side={collapsed ? 'right' : 'bottom'}
          align={collapsed ? 'start' : 'start'}
          sideOffset={8}
          className="z-[80] w-72 rounded-xl border border-[#DCE2EC] bg-white p-2 shadow-xl"
        >
          <div className="relative mb-2">
            <Search className="w-3.5 h-3.5 text-[#8993A3] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a brand..."
              aria-label="Filter brands"
              className="w-full h-9 rounded-lg border border-[#E4E8EF] bg-[#F7F8FA] pl-8 pr-3 text-xs text-[#202B3C] placeholder:text-[#8993A3] focus:bg-white focus:border-[#142238] focus:outline-none"
            />
          </div>

          <div className="max-h-64 overflow-y-auto scrollbar-light space-y-0.5">
            {filteredBrands.length === 0 ? (
              <p className="text-xs text-[#647082] text-center py-5">No brands match “{query}”.</p>
            ) : (
              filteredBrands.map((brand) => {
                const isSelected = brand.id === selectedBrand.id;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => {
                      selectBrand(brand.id);
                      setOpen(false);
                      setQuery('');
                      notify({
                        title: `Switched to ${brand.name}`,
                        description: 'Workspace updated with local brand demo data.',
                        tone: 'info',
                      });
                      onSelectComplete?.();
                    }}
                    className={cn(
                      'w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer',
                      isSelected ? 'bg-[#F0F4FA]' : 'hover:bg-[#F7F8FA]'
                    )}
                  >
                    <BrandAvatar brand={brand} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-[#142238] truncate">{brand.name}</p>
                        {isSelected ? <Check className="w-4 h-4 text-[#FF6B61] shrink-0" /> : null}
                      </div>
                      <p className="text-xs text-[#6C7789] truncate">{brand.industry}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {brand.connectedPlatforms.slice(0, 4).map((p) => (
                          <PlatformIcon key={p} platform={p} size="xs" />
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <div className="pt-2 mt-2 border-t border-[#E4E8EF]">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onSelectComplete?.();
                router.push('/brands?new=1');
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#142238] hover:bg-[#FFE5E1] hover:text-[#B4332A] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add new brand</span>
            </button>
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
