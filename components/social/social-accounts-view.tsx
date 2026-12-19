'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Minus,
  Plus,
  RefreshCw,
  Unplug,
} from 'lucide-react';
import type { SocialAccount, SocialPlatform } from '@/types/postellio';
import { usePostellio } from '@/hooks/use-postellio-state';
import { formatCompactNumber, PLATFORM_LABELS } from '@/lib/postellio-logic';
import { ConnectionStatusBadge, PlatformIcon } from '@/components/shared/platform-badge';
import {
  Button,
  Card,
  ConfirmDialog,
  FieldLabel,
  Modal,
  PageHeader,
  SelectInput,
  TextInput,
} from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';

export function SocialAccountsView() {
  const { selectedBrand, socialAccounts, updateAccountStatus, addSocialAccount } = usePostellio();
  const { notify } = useToast();

  const [connectOpen, setConnectOpen] = useState(false);
  const [newPlatform, setNewPlatform] = useState<SocialPlatform>('instagram');
  const [newName, setNewName] = useState('');
  const [newHandle, setNewHandle] = useState('');
  const [disconnectTarget, setDisconnectTarget] = useState<SocialAccount | null>(null);

  const brandAccounts = useMemo(
    () => socialAccounts.filter((a) => a.brandId === selectedBrand.id),
    [socialAccounts, selectedBrand.id]
  );

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newHandle.trim()) {
      notify({
        title: 'Account name and handle required',
        tone: 'error',
      });
      return;
    }
    addSocialAccount(selectedBrand.id, newPlatform, newName.trim(), newHandle.trim());
    setConnectOpen(false);
    setNewName('');
    setNewHandle('');
    notify({
      title: `Demo: ${PLATFORM_LABELS[newPlatform]} account added locally`,
      description: 'No OAuth connection was initiated.',
      tone: 'success',
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${selectedBrand.name} · Channel Connections`}
        title="Social Accounts"
        description="Inspect connection health and platform-specific capabilities. Connect, reconnect, and disconnect buttons simulate frontend states only."
        actions={
          <Button variant="primary" size="md" onClick={() => setConnectOpen(true)}>
            <Plus className="w-4 h-4" />
            <span>Connect account</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {brandAccounts.map((account) => (
          <Card key={account.id} className="p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <PlatformIcon platform={account.platform} size="lg" />
                <div className="min-w-0">
                  <h2 className="font-display text-base font-semibold text-[#142238] truncate">
                    {account.accountName}
                  </h2>
                  <p className="text-xs text-[#647082] truncate">
                    {PLATFORM_LABELS[account.platform]} · {account.handle}
                  </p>
                </div>
              </div>
              <ConnectionStatusBadge status={account.status} />
            </div>

            {account.statusNote ? (
              <div className="flex items-start gap-2 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-3 text-xs text-[#92400E]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{account.statusNote}</span>
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#EDF0F5] text-xs">
              <div>
                <p className="text-[#6C7789]">Followers</p>
                <p className="font-display text-lg font-semibold text-[#142238] tabular-nums mt-0.5">
                  {account.followers > 0 ? formatCompactNumber(account.followers) : '—'}
                </p>
              </div>
              <div>
                <p className="text-[#6C7789]">Last synced</p>
                <p className="font-medium text-[#202B3C] mt-1.5">{account.lastSyncedAt}</p>
              </div>
            </div>

            {/* Platform-specific capabilities */}
            <div>
              <p className="text-xs font-semibold text-[#142238] mb-2">
                Supported capabilities
              </p>
              <div className="grid grid-cols-2 gap-2">
                {account.capabilities.map((cap) => (
                  <div
                    key={cap.key}
                    className="flex items-start gap-1.5 text-xs"
                    title={cap.note}
                  >
                    {cap.available ? (
                      <Check className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" />
                    ) : (
                      <Minus className="w-3.5 h-3.5 text-[#A0AAB8] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className={cap.available ? 'text-[#202B3C] font-medium' : 'text-[#8993A3]'}>
                        {cap.label}
                      </p>
                      {cap.note ? (
                        <p className="text-[11px] text-[#8993A3] truncate">{cap.note}</p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 mt-auto pt-2">
              {account.status === 'connected' ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      updateAccountStatus(account.id, 'connected');
                      notify({
                        title: `Demo: Synced ${account.accountName}`,
                        description: 'Local preview timestamp updated.',
                        tone: 'info',
                      });
                    }}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Sync</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-[#B91C1C] border-[#FECACA] hover:bg-[#FEF2F2]"
                    onClick={() => setDisconnectTarget(account)}
                  >
                    <Unplug className="w-3.5 h-3.5" />
                    <span>Disconnect</span>
                  </Button>
                </>
              ) : (
                <Button
                  variant="navy"
                  size="sm"
                  onClick={() => {
                    updateAccountStatus(account.id, 'connected');
                    notify({
                      title: `Demo: ${account.accountName} marked connected`,
                      description: 'Simulated reconnection in local state. No OAuth used.',
                      tone: 'success',
                    });
                  }}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{account.status === 'disconnected' ? 'Connect (Demo)' : 'Reconnect (Demo)'}</span>
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Connect new account modal */}
      <Modal
        open={connectOpen}
        onOpenChange={setConnectOpen}
        title="Connect Social Account (Demo)"
        description={`Simulate linking a channel to ${selectedBrand.name}. Real OAuth flows will be wired by the backend team.`}
        maxWidthClass="max-w-md"
      >
        <form onSubmit={handleConnectSubmit} className="space-y-4">
          <div>
            <FieldLabel htmlFor="acct-platform">Platform</FieldLabel>
            <SelectInput
              id="acct-platform"
              className="w-full"
              value={newPlatform}
              onChange={(e) => setNewPlatform(e.target.value as SocialPlatform)}
            >
              {(Object.keys(PLATFORM_LABELS) as SocialPlatform[]).map((p) => (
                <option key={p} value={p}>
                  {PLATFORM_LABELS[p]}
                </option>
              ))}
            </SelectInput>
          </div>
          <div>
            <FieldLabel htmlFor="acct-name">Account display name</FieldLabel>
            <TextInput
              id="acct-name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder={`e.g. ${selectedBrand.name} Studio`}
            />
          </div>
          <div>
            <FieldLabel htmlFor="acct-handle">Handle or username</FieldLabel>
            <TextInput
              id="acct-handle"
              value={newHandle}
              onChange={(e) => setNewHandle(e.target.value)}
              placeholder="@yourbrand"
            />
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-[#E4E8EF]">
            <Button variant="outline" size="md" onClick={() => setConnectOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Add demo account
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(disconnectTarget)}
        onOpenChange={(open) => {
          if (!open) setDisconnectTarget(null);
        }}
        title={`Disconnect ${disconnectTarget?.accountName ?? 'account'}?`}
        description="This updates the local UI preview to Disconnected without calling any external platform API."
        confirmLabel="Disconnect (Demo)"
        destructive
        onConfirm={() => {
          if (disconnectTarget) {
            updateAccountStatus(disconnectTarget.id, 'disconnected');
            notify({
              title: `Demo: ${disconnectTarget.accountName} disconnected locally`,
              tone: 'info',
            });
          }
        }}
      />
    </div>
  );
}
