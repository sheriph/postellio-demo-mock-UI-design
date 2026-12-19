'use client';

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X, AlertTriangle, Inbox } from 'lucide-react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary: 'bg-[#FF6B61] text-white hover:bg-[#F2584D]',
        navy: 'bg-[#142238] text-white hover:bg-[#20334D] dark:bg-[#273E5E] dark:hover:bg-[#324D73]',
        outline: 'border border-[#D8DFE9] bg-white text-[#202B3C] hover:bg-[#F7F8FA] dark:border-[#2C415F] dark:bg-[#142238] dark:text-[#E6EDF7] dark:hover:bg-[#20334D]',
        ghost: 'text-[#4B5668] hover:bg-[#EEF1F6] hover:text-[#142238] dark:text-[#C2CFE1] dark:hover:bg-[#20334D] dark:hover:text-white',
        danger: 'bg-[#B91C1C] text-white hover:bg-[#991B1B]',
        coralSoft: 'bg-[#FFE5E1] text-[#B4332A] hover:bg-[#FFD4CD] dark:bg-[#FF6B61]/15 dark:text-[#FF958E] dark:hover:bg-[#FF6B61]/25',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-5 text-sm',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[#E4E8EF] bg-white dark:border-[#263954] dark:bg-[#142238]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="text-xs font-medium text-[#6C7789] dark:text-[#96A9C3] mb-1">{eyebrow}</p>
        ) : null}
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#142238] dark:text-white text-balance">
          {title}
        </h1>
        {description ? (
          <p className="text-sm text-[#5F6B7E] dark:text-[#B5C4D8] mt-1 max-w-2xl leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>
      ) : null}
    </div>
  );
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  maxWidthClass = 'max-w-lg',
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-[#142238]/45 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className={cn(
            'fixed left-1/2 top-1/2 z-[75] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#E4E8EF] bg-white p-6 shadow-2xl max-h-[88vh] overflow-y-auto scrollbar-light dark:border-[#2C415F] dark:bg-[#142238]',
            maxWidthClass
          )}
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="min-w-0">
              <DialogPrimitive.Title className="font-display text-lg font-semibold text-[#142238] dark:text-white">
                {title}
              </DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description className="text-sm text-[#647082] dark:text-[#96A9C3] mt-1">
                  {description}
                </DialogPrimitive.Description>
              ) : null}
            </div>
            <DialogPrimitive.Close
              aria-label="Close dialog"
              className="rounded-lg p-1.5 text-[#8993A3] hover:bg-[#F7F8FA] hover:text-[#142238] dark:hover:bg-[#20334D] dark:hover:text-white transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </DialogPrimitive.Close>
          </div>
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
}) {
  return (
    <Modal open={open} onOpenChange={onOpenChange} title={title} description={description} maxWidthClass="max-w-md">
      <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E4E8EF] dark:border-[#263954]">
        <Button variant="outline" size="md" onClick={() => onOpenChange(false)}>
          {cancelLabel}
        </Button>
        <Button
          variant={destructive ? 'danger' : 'primary'}
          size="md"
          onClick={() => {
            onConfirm();
            onOpenChange(false);
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
      <div className="w-11 h-11 rounded-xl bg-[#F0F3F7] text-[#5F6B7E] dark:bg-[#20334D] dark:text-[#B5C4D8] flex items-center justify-center mb-3">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-display text-base font-semibold text-[#142238] dark:text-white">{title}</h3>
      <p className="text-sm text-[#647082] dark:text-[#96A9C3] mt-1 max-w-sm leading-relaxed">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load view',
  description = 'Something went wrong while preparing this local preview. Retry to restore the demo dataset.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 rounded-xl border border-[#FECACA] bg-[#FEF2F2] dark:border-[#7F1D1D] dark:bg-[#450A0A]/40">
      <div className="w-10 h-10 rounded-full bg-white text-[#B91C1C] dark:bg-[#142238] dark:text-[#FCA5A5] flex items-center justify-center mb-3 border border-[#FECACA] dark:border-[#7F1D1D]">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <h3 className="font-display text-base font-semibold text-[#7F1D1D] dark:text-[#FECACA]">{title}</h3>
      <p className="text-sm text-[#991B1B] dark:text-[#FCA5A5] mt-1 max-w-md">{description}</p>
      {onRetry ? (
        <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-lg bg-[#E9EDF3] dark:bg-[#20334D]', className)} />;
}

export function FieldLabel({
  htmlFor,
  children,
  hint,
}: {
  htmlFor: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-2 mb-1.5">
      <label htmlFor={htmlFor} className="text-xs font-semibold text-[#202B3C] dark:text-[#DCE5F2]">
        {children}
      </label>
      {hint ? <span className="text-xs text-[#6C7789] dark:text-[#96A9C3]">{hint}</span> : null}
    </div>
  );
}

export function TextInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-10 w-full rounded-lg border border-[#D8DFE9] bg-white px-3 text-sm text-[#202B3C] placeholder:text-[#8993A3] transition-colors focus:border-[#142238] focus:outline-none dark:border-[#2C415F] dark:bg-[#0D1626] dark:text-[#E6EDF7] dark:placeholder:text-[#7E92AE] dark:focus:border-[#FF6B61]',
        className
      )}
      {...props}
    />
  );
}

export function TextArea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full rounded-lg border border-[#D8DFE9] bg-white p-3 text-sm text-[#202B3C] placeholder:text-[#8993A3] transition-colors focus:border-[#142238] focus:outline-none leading-relaxed dark:border-[#2C415F] dark:bg-[#0D1626] dark:text-[#E6EDF7] dark:placeholder:text-[#7E92AE] dark:focus:border-[#FF6B61]',
        className
      )}
      {...props}
    />
  );
}

export function SelectInput({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'h-10 rounded-lg border border-[#D8DFE9] bg-white px-3 pr-8 text-sm text-[#202B3C] transition-colors focus:border-[#142238] focus:outline-none cursor-pointer dark:border-[#2C415F] dark:bg-[#0D1626] dark:text-[#E6EDF7] dark:focus:border-[#FF6B61]',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
