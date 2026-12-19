'use client';

import React, { useState } from 'react';
import { Check, Edit3, Globe, MapPin, Plus } from 'lucide-react';
import type { Brand } from '@/types/postellio';
import { usePostellio } from '@/hooks/use-postellio-state';
import { BrandAvatar, PlatformIcon } from '@/components/shared/platform-badge';
import {
  Button,
  Card,
  FieldLabel,
  Modal,
  PageHeader,
  TextArea,
  TextInput,
} from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';
import { cn } from '@/lib/utils';

const COLOR_SWATCHES = ['#FF6B61', '#142238', '#0F4C81', '#1F6E58', '#B45309'];

export function BrandsView() {
  const { brands, selectedBrandId, selectBrand, addBrand, updateBrand, socialAccounts } =
    usePostellio();
  const { notify } = useToast();

  const [formOpen, setFormOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [detailBrand, setDetailBrand] = useState<Brand | null>(null);

  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Lagos, Nigeria');
  const [website, setWebsite] = useState('');
  const [avatarBg, setAvatarBg] = useState(COLOR_SWATCHES[0]);

  const openAdd = () => {
    setEditingBrand(null);
    setName('');
    setIndustry('');
    setDescription('');
    setLocation('Lagos, Nigeria');
    setWebsite('https://');
    setAvatarBg(COLOR_SWATCHES[0]);
    setFormOpen(true);
  };

  const openEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setName(brand.name);
    setIndustry(brand.industry);
    setDescription(brand.description);
    setLocation(brand.location);
    setWebsite(brand.website);
    setAvatarBg(brand.avatarBg);
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !industry.trim()) {
      notify({
        title: 'Brand name and industry are required',
        tone: 'error',
      });
      return;
    }

    const initials = name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');

    if (editingBrand) {
      updateBrand(editingBrand.id, {
        name: name.trim(),
        industry: industry.trim(),
        description: description.trim() || editingBrand.description,
        location: location.trim() || editingBrand.location,
        website: website.trim() || editingBrand.website,
        avatarBg,
        avatarInitials: initials || editingBrand.avatarInitials,
      });
      notify({
        title: `Demo: Updated ${name.trim()}`,
        description: 'Changes apply to local frontend state only.',
        tone: 'success',
      });
    } else {
      addBrand({
        name: name.trim(),
        industry: industry.trim(),
        description: description.trim() || 'Multi-channel brand managed inside Postellio.',
        tagline: `${industry.trim()} brand workspace.`,
        location: location.trim() || 'Lagos, Nigeria',
        timezone: 'Africa/Lagos',
        avatarInitials: initials || 'NB',
        avatarBg,
        avatarText: '#FFFFFF',
        accentColor: avatarBg,
        coverImage: '/images/post-techsphere.jpg',
        website: website.trim() || 'https://example.com',
        targetAudience: 'Growing digital audience',
        voiceTone: 'Friendly, confident, clear',
      });
      notify({
        title: `Demo: Added ${name.trim()}`,
        description: 'New mock brand created and selected locally.',
        tone: 'success',
      });
    }

    setFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Multi-Brand Workspaces"
        title="Brands"
        description="Manage every client or business brand under one account. Adding or editing brands updates local mock state only."
        actions={
          <Button variant="primary" size="md" onClick={openAdd}>
            <Plus className="w-4 h-4" />
            <span>Add brand</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {brands.map((brand) => {
          const isCurrent = brand.id === selectedBrandId;
          const accountCount = socialAccounts.filter(
            (a) => a.brandId === brand.id && a.status !== 'disconnected'
          ).length;

          return (
            <Card
              key={brand.id}
              className={cn(
                'overflow-hidden flex flex-col transition-colors',
                isCurrent && 'ring-1 ring-[#FF6B61]'
              )}
            >
              <div className="h-32 w-full relative bg-[#142238]">
                <img
                  src={brand.coverImage}
                  alt={brand.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142238]/75 via-transparent to-transparent" />
                {isCurrent ? (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#142238]">
                    <Check className="w-3 h-3 text-[#FF6B61]" />
                    Active brand
                  </span>
                ) : null}
                <div className="absolute bottom-3 left-4 flex items-center gap-3">
                  <BrandAvatar brand={brand} size="lg" className="ring-2 ring-white" />
                  <div className="text-white">
                    <h2 className="font-display text-lg font-semibold leading-tight">
                      {brand.name}
                    </h2>
                    <p className="text-xs text-white/85">{brand.industry}</p>
                  </div>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col gap-4">
                <p className="text-sm text-[#4B5668] dark:text-[#B5C4D8] leading-relaxed">{brand.description}</p>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#647082] dark:text-[#96A9C3] pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8993A3]" />
                    {brand.location}
                  </span>
                  <span className="tabular-nums">
                    {accountCount} active accounts · Created {brand.createdAt}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-auto pt-2">
                  <div className="flex items-center gap-1">
                    {brand.connectedPlatforms.map((p) => (
                      <PlatformIcon key={p} platform={p} size="xs" />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => setDetailBrand(brand)}>
                      Details
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => openEdit(brand)}>
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </Button>
                    {!isCurrent ? (
                      <Button
                        variant="navy"
                        size="sm"
                        onClick={() => {
                          selectBrand(brand.id);
                          notify({
                            title: `Switched to ${brand.name}`,
                            tone: 'info',
                          });
                        }}
                      >
                        Switch
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Add / Edit modal */}
      <Modal
        open={formOpen}
        onOpenChange={setFormOpen}
        title={editingBrand ? `Edit ${editingBrand.name}` : 'Add New Brand (Demo)'}
        description="Brand records are stored in local frontend state for this prototype."
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <FieldLabel htmlFor="brand-name">Brand name</FieldLabel>
              <TextInput
                id="brand-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Kora Coffee"
              />
            </div>
            <div>
              <FieldLabel htmlFor="brand-industry">Industry / category</FieldLabel>
              <TextInput
                id="brand-industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Food & Beverage"
              />
            </div>
          </div>

          <div>
            <FieldLabel htmlFor="brand-desc">Description</FieldLabel>
            <TextArea
              id="brand-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short summary of the brand's offering and social focus..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <FieldLabel htmlFor="brand-location">Location</FieldLabel>
              <TextInput
                id="brand-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel htmlFor="brand-web">Website</FieldLabel>
              <TextInput
                id="brand-web"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#202B3C] dark:text-[#DCE5F2] mb-2">Avatar color</p>
            <div className="flex items-center gap-2">
              {COLOR_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Select color ${hex}`}
                  onClick={() => setAvatarBg(hex)}
                  style={{ backgroundColor: hex }}
                  className={cn(
                    'w-8 h-8 rounded-lg transition-transform cursor-pointer',
                    avatarBg === hex && 'ring-2 ring-offset-2 ring-[#142238] dark:ring-[#FF6B61] dark:ring-offset-[#142238] scale-105'
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E4E8EF] dark:border-[#263954]">
            <Button variant="outline" size="md" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              {editingBrand ? 'Save changes' : 'Create brand'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Brand Details Modal */}
      <Modal
        open={Boolean(detailBrand)}
        onOpenChange={(open) => {
          if (!open) setDetailBrand(null);
        }}
        title={detailBrand?.name ?? 'Brand details'}
        description={detailBrand?.industry}
        maxWidthClass="max-w-md"
      >
        {detailBrand ? (
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <BrandAvatar brand={detailBrand} size="lg" />
              <div>
                <p className="font-semibold text-[#142238] dark:text-white">{detailBrand.tagline}</p>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3]">{detailBrand.location} · {detailBrand.timezone}</p>
              </div>
            </div>
            <p className="text-[#4B5668] dark:text-[#B5C4D8] leading-relaxed">{detailBrand.description}</p>
            <div className="space-y-2 pt-3 border-t border-[#EDF0F5] dark:border-[#263954] text-xs text-[#4B5668] dark:text-[#B5C4D8]">
              <p><span className="font-semibold text-[#142238] dark:text-white">Audience:</span> {detailBrand.targetAudience}</p>
              <p><span className="font-semibold text-[#142238] dark:text-white">Voice &amp; Tone:</span> {detailBrand.voiceTone}</p>
              <p className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#8993A3]" />
                <span>{detailBrand.website}</span>
              </p>
            </div>
            <div className="flex justify-end pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
              <Button variant="primary" size="sm" onClick={() => setDetailBrand(null)}>
                Close
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
