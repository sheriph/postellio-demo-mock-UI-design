'use client';

import React, { useState } from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { Bell, Building2, Globe, Lock, Palette, User } from 'lucide-react';
import { usePostellio } from '@/hooks/use-postellio-state';
import {
  Button,
  Card,
  FieldLabel,
  PageHeader,
  SelectInput,
  TextArea,
  TextInput,
} from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';
import { cn } from '@/lib/utils';

type SettingsTab =
  | 'profile'
  | 'organization'
  | 'brand'
  | 'notifications'
  | 'security'
  | 'preferences';

const TABS: { id: SettingsTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'organization', label: 'Organization', icon: Building2 },
  { id: 'brand', label: 'Brand Preferences', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'preferences', label: 'Preferences', icon: Globe },
];

function ToggleRow({
  label,
  description,
  checked,
  onCheckedChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (val: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 border-b border-[#EDF0F5] dark:border-[#263954] last:border-b-0">
      <div>
        <p className="text-sm font-medium text-[#142238] dark:text-white">{label}</p>
        <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5 leading-relaxed">{description}</p>
      </div>
      <SwitchPrimitive.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        aria-label={label}
        className={cn(
          'w-10 h-6 rounded-full transition-colors relative shrink-0 cursor-pointer',
          checked ? 'bg-[#FF6B61]' : 'bg-[#D2D9E5] dark:bg-[#2C415F]'
        )}
      >
        <SwitchPrimitive.Thumb
          className={cn(
            'block w-4.5 h-4.5 rounded-full bg-white shadow transition-transform',
            checked ? 'translate-x-[19px]' : 'translate-x-[3px]'
          )}
        />
      </SwitchPrimitive.Root>
    </div>
  );
}

export function SettingsView() {
  const { selectedBrand } = usePostellio();
  const { notify } = useToast();
  const [tab, setTab] = useState<SettingsTab>('profile');

  const [fullName, setFullName] = useState('Amaka Okafor');
  const [email, setEmail] = useState('amaka@postellio.example.com');
  const [orgName, setOrgName] = useState('Postellio Creative Collective');
  const [timezone, setTimezone] = useState('Africa/Lagos');
  const [currency, setCurrency] = useState('NGN');
  const [notifFailed, setNotifFailed] = useState(true);
  const [notifInbox, setNotifInbox] = useState(true);
  const [notifWeekly, setNotifWeekly] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);

  const handleSave = (section: string) => {
    notify({
      title: `Demo: ${section} settings saved locally`,
      description: 'No backend user or authentication record was modified.',
      tone: 'success',
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account & Workspace Preferences"
        title="Settings"
        description="Frontend demonstration of profile, organization, notification, and workspace controls."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-3 p-2">
          <nav aria-label="Settings sections" className="flex lg:flex-col gap-1 overflow-x-auto">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors text-left cursor-pointer',
                    active
                      ? 'bg-[#142238] text-white dark:bg-[#20334D]'
                      : 'text-[#4B5668] hover:bg-[#F2F4F8] hover:text-[#142238] dark:text-[#B5C4D8] dark:hover:bg-[#1B2C45] dark:hover:text-white'
                  )}
                >
                  <Icon className={cn('w-4 h-4 shrink-0', active ? 'text-[#FF6B61]' : 'text-[#8993A3]')} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </Card>

        <Card className="lg:col-span-9 p-6 space-y-5">
          {tab === 'profile' ? (
            <>
              <div className="flex items-center gap-4 pb-5 border-b border-[#EDF0F5] dark:border-[#263954]">
                <img
                  src="/images/avatar-marketing-lead.jpg"
                  alt="Amaka Okafor"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl object-cover border border-[#E4E8EF] dark:border-[#2C415F]"
                />
                <div>
                  <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">{fullName}</h2>
                  <p className="text-xs text-[#647082] dark:text-[#96A9C3]">Workspace Owner · Lagos, Nigeria</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="set-name">Full name</FieldLabel>
                  <TextInput id="set-name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div>
                  <FieldLabel htmlFor="set-email">Email address</FieldLabel>
                  <TextInput id="set-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div className="flex justify-end pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
                <Button variant="primary" onClick={() => handleSave('Profile')}>Save profile</Button>
              </div>
            </>
          ) : null}

          {tab === 'organization' ? (
            <>
              <div>
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">Organization Details</h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">Shown on client report headers and shared workspaces.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="org-name">Organization name</FieldLabel>
                  <TextInput id="org-name" value={orgName} onChange={(e) => setOrgName(e.target.value)} />
                </div>
                <div>
                  <FieldLabel htmlFor="org-region">Primary market</FieldLabel>
                  <SelectInput id="org-region" className="w-full" defaultValue="NG">
                    <option value="NG">Nigeria (West Africa)</option>
                    <option value="GH">Ghana</option>
                    <option value="KE">Kenya</option>
                    <option value="ZA">South Africa</option>
                    <option value="INTL">International</option>
                  </SelectInput>
                </div>
              </div>
              <div className="flex justify-end pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
                <Button variant="primary" onClick={() => handleSave('Organization')}>Save organization</Button>
              </div>
            </>
          ) : null}

          {tab === 'brand' ? (
            <>
              <div>
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">
                  Brand Preferences · {selectedBrand.name}
                </h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">Default voice, scheduling window, and hashtag guidance.</p>
              </div>
              <div>
                <FieldLabel htmlFor="brand-voice">Voice &amp; tone guidelines</FieldLabel>
                <TextArea id="brand-voice" rows={3} defaultValue={selectedBrand.voiceTone} />
              </div>
              <div>
                <FieldLabel htmlFor="brand-aud">Target audience summary</FieldLabel>
                <TextInput id="brand-aud" defaultValue={selectedBrand.targetAudience} />
              </div>
              <div className="flex justify-end pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
                <Button variant="primary" onClick={() => handleSave('Brand')}>Save preferences</Button>
              </div>
            </>
          ) : null}

          {tab === 'notifications' ? (
            <>
              <div>
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">Notification Rules</h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">Control which workspace alerts appear in your bell menu and email.</p>
              </div>
              <div>
                <ToggleRow
                  label="Publishing failures & token expiry"
                  description="Notify immediately if a connected social account needs reconnection."
                  checked={notifFailed}
                  onCheckedChange={setNotifFailed}
                />
                <ToggleRow
                  label="New unified inbox messages"
                  description="Alert when customers send Instagram DMs or Facebook Messenger inquiries."
                  checked={notifInbox}
                  onCheckedChange={setNotifInbox}
                />
                <ToggleRow
                  label="Weekly performance digest"
                  description="Send a Monday morning summary across all active brands."
                  checked={notifWeekly}
                  onCheckedChange={setNotifWeekly}
                />
              </div>
              <div className="flex justify-end pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
                <Button variant="primary" onClick={() => handleSave('Notification')}>Save notifications</Button>
              </div>
            </>
          ) : null}

          {tab === 'security' ? (
            <>
              <div>
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">Security</h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">Demo controls only — actual auth is managed by the backend service.</p>
              </div>
              <ToggleRow
                label="Two-factor authentication preview"
                description="Require a verification code on new browser sessions."
                checked={twoFactor}
                onCheckedChange={setTwoFactor}
              />
              <div className="pt-3 border-t border-[#EDF0F5] dark:border-[#263954] flex flex-wrap items-center justify-between gap-2 text-xs text-[#647082] dark:text-[#96A9C3]">
                <span>Active session: Chrome on macOS · Lagos, Nigeria (Demo)</span>
                <Button variant="outline" size="sm" onClick={() => handleSave('Security')}>
                  Review sessions
                </Button>
              </div>
            </>
          ) : null}

          {tab === 'preferences' ? (
            <>
              <div>
                <h2 className="font-display text-base font-semibold text-[#142238] dark:text-white">Regional Preferences</h2>
                <p className="text-xs text-[#647082] dark:text-[#96A9C3] mt-0.5">Defaults for calendar timestamps and billing display.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="pref-tz">Default timezone</FieldLabel>
                  <SelectInput id="pref-tz" className="w-full" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                    <option value="Africa/Lagos">Africa/Lagos (WAT, UTC+1)</option>
                    <option value="Africa/Accra">Africa/Accra (GMT, UTC+0)</option>
                    <option value="Africa/Nairobi">Africa/Nairobi (EAT, UTC+3)</option>
                    <option value="Europe/London">Europe/London (GMT/BST)</option>
                    <option value="America/New_York">America/New_York (EST/EDT)</option>
                  </SelectInput>
                </div>
                <div>
                  <FieldLabel htmlFor="pref-cur">Display currency</FieldLabel>
                  <SelectInput id="pref-cur" className="w-full" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                    <option value="NGN">Nigerian Naira (₦ NGN)</option>
                    <option value="USD">US Dollar ($ USD)</option>
                  </SelectInput>
                </div>
              </div>
              <div className="flex justify-end pt-3 border-t border-[#EDF0F5] dark:border-[#263954]">
                <Button variant="primary" onClick={() => handleSave('Regional')}>Save preferences</Button>
              </div>
            </>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
