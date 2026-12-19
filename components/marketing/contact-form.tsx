'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Send } from 'lucide-react';
import { Button, FieldLabel, SelectInput, TextArea, TextInput } from '@/components/shared/ui-primitives';
import { useToast } from '@/components/ui/toast-provider';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  topic: z.enum(['general', 'agency', 'support', 'feedback']),
  message: z.string().min(12, 'Please share a short message (at least 12 characters).'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const { notify } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      topic: 'general',
      message: '',
    },
  });

  const onSubmit = async () => {
    setSubmitted(true);
    notify({
      tone: 'success',
      title: 'Message recorded in demo mode',
      description: 'No email was sent because this preview runs locally without a backend.',
    });
    reset();
  };

  return (
    <div className="rounded-2xl border border-[#E4E8EF] bg-white p-6 sm:p-8 dark:border-[#263954] dark:bg-[#101C2F]">
      {submitted ? (
        <div
          aria-live="polite"
          className="mb-6 flex items-start gap-3 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 dark:border-[#166534] dark:bg-[#052E16]/50"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D] dark:text-[#4ADE80]" />
          <div className="text-sm">
            <p className="font-semibold text-[#14532D] dark:text-[#BBF7D0]">
              Thanks for reaching out
            </p>
            <p className="mt-0.5 text-[#166534] dark:text-[#86EFAC]">
              This preview captures the interaction locally — live message delivery is not connected yet.
            </p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="contact-name">Full name</FieldLabel>
            <TextInput
              id="contact-name"
              placeholder="Amaka Okafor"
              aria-invalid={Boolean(errors.name)}
              {...register('name')}
            />
            {errors.name ? (
              <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.name.message}</p>
            ) : null}
          </div>

          <div>
            <FieldLabel htmlFor="contact-email">Work email</FieldLabel>
            <TextInput
              id="contact-email"
              type="email"
              placeholder="amaka@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
            {errors.email ? (
              <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.email.message}</p>
            ) : null}
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="contact-topic">Topic</FieldLabel>
          <SelectInput id="contact-topic" className="w-full" {...register('topic')}>
            <option value="general">General inquiry</option>
            <option value="agency">Agencies & multi-brand teams</option>
            <option value="support">Workspace help</option>
            <option value="feedback">Product feedback</option>
          </SelectInput>
        </div>

        <div>
          <FieldLabel htmlFor="contact-message">Message</FieldLabel>
          <TextArea
            id="contact-message"
            rows={5}
            placeholder="Tell us about the brands or social channels you manage..."
            aria-invalid={Boolean(errors.message)}
            {...register('message')}
          />
          {errors.message ? (
            <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.message.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
          <p className="text-xs text-[#647082] dark:text-[#96A9C3]">
            Demo form only — submissions stay in your browser session.
          </p>
          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
