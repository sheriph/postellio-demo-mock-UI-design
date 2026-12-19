'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { Button, FieldLabel, TextInput } from '@/components/shared/ui-primitives';
import { usePostellio } from '@/hooks/use-postellio-state';
import { useToast } from '@/components/ui/toast-provider';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

const registerSchema = z.object({
  fullName: z.string().min(2, 'Enter your full name.'),
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

const forgotSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
});

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;
type ForgotValues = z.infer<typeof forgotSchema>;

function LoginForm() {
  const router = useRouter();
  const { signInDemo } = usePostellio();
  const { notify } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'amaka@postellio.example.com', password: 'demo-password' },
  });

  const onSubmit = (values: LoginValues) => {
    signInDemo(values.email);
    notify({
      tone: 'success',
      title: 'Signed into demo workspace',
      description: `Previewing as ${values.email}.`,
    });
    router.push('/dashboard');
  };

  const handleGoogleLogin = () => {
    signInDemo('google.demo@postellio.com');
    notify({
      tone: 'success',
      title: 'Signed in with Google (Demo)',
      description: 'Previewing the Postellio workspace using local demo credentials.',
    });
    router.push('/dashboard');
  };

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={handleGoogleLogin}
        className="inline-flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-[#D8DFE9] bg-white px-4 text-sm font-semibold text-[#142238] transition-colors hover:bg-[#F7F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] dark:border-[#2C415F] dark:bg-[#142238] dark:text-white dark:hover:bg-[#20334D] cursor-pointer"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#E4E8EF] bg-white font-display text-xs font-bold text-[#4285F4] shrink-0"
        >
          G
        </span>
        <span>Login with Google</span>
      </button>

      <div className="relative flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-[#E4E8EF] dark:bg-[#20334D]" />
        <span className="text-xs font-medium text-[#647082] dark:text-[#96A9C3]">
          or continue with email
        </span>
        <span className="h-px flex-1 bg-[#E4E8EF] dark:bg-[#20334D]" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <FieldLabel htmlFor="login-email">Email address</FieldLabel>
          <TextInput
            id="login-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="login-password" className="text-xs font-semibold text-[#202B3C] dark:text-[#DCE5F2]">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-[#FF6B61] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B61] rounded"
            >
              Forgot password?
            </Link>
          </div>
          <TextInput
            id="login-password"
            type="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            {...register('password')}
          />
          {errors.password ? (
            <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.password.message}</p>
          ) : null}
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          <span>Sign in to demo workspace</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}

function RegisterForm() {
  const router = useRouter();
  const { signInDemo } = usePostellio();
  const { notify } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '' },
  });

  const onSubmit = (values: RegisterValues) => {
    signInDemo(values.email);
    notify({
      tone: 'success',
      title: 'Demo workspace ready',
      description: `Welcome, ${values.fullName}. Exploring the local Postellio preview.`,
    });
    router.push('/dashboard');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <FieldLabel htmlFor="register-name">Full name</FieldLabel>
        <TextInput
          id="register-name"
          autoComplete="name"
          placeholder="Amaka Okafor"
          aria-invalid={Boolean(errors.fullName)}
          {...register('fullName')}
        />
        {errors.fullName ? (
          <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.fullName.message}</p>
        ) : null}
      </div>

      <div>
        <FieldLabel htmlFor="register-email">Work email</FieldLabel>
        <TextInput
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="amaka@agency.com"
          aria-invalid={Boolean(errors.email)}
          {...register('email')}
        />
        {errors.email ? (
          <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.email.message}</p>
        ) : null}
      </div>

      <div>
        <FieldLabel htmlFor="register-password">Password</FieldLabel>
        <TextInput
          id="register-password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a password"
          aria-invalid={Boolean(errors.password)}
          {...register('password')}
        />
        {errors.password ? (
          <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.password.message}</p>
        ) : null}
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full">
        <span>Start Free</span>
        <ArrowRight className="h-4 w-4" />
      </Button>

      <p className="text-center text-xs leading-relaxed text-[#647082] dark:text-[#96A9C3]">
        By continuing, you acknowledge the{' '}
        <Link href="/terms" className="underline hover:text-[#142238] dark:hover:text-white">
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link href="/privacy" className="underline hover:text-[#142238] dark:hover:text-white">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

function ForgotForm() {
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (values: ForgotValues) => {
    setSentEmail(values.email);
  };

  if (sentEmail) {
    return (
      <div
        aria-live="polite"
        className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 dark:border-[#166534] dark:bg-[#052E16]/50"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D] dark:text-[#4ADE80]" />
          <div className="text-sm">
            <p className="font-semibold text-[#14532D] dark:text-[#BBF7D0]">
              Reset link simulated
            </p>
            <p className="mt-1 text-[#166534] dark:text-[#86EFAC]">
              In the live product, instructions would be sent to <span className="font-medium">{sentEmail}</span>. No email was sent in this local preview.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <FieldLabel htmlFor="forgot-email">Account email</FieldLabel>
        <TextInput
          id="forgot-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          {...register('email')}
        />
        {errors.email ? (
          <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.email.message}</p>
        ) : null}
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full">
        <span>Send reset instructions</span>
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}

export function AuthCard({ mode }: { mode: 'login' | 'register' | 'forgot' }) {
  const copy = {
    login: {
      title: 'Sign in to Postellio',
      subtitle: 'Access your multi-brand workspace preview using any valid demo credentials.',
      footerLabel: 'New to Postellio?',
      footerLink: 'Create a free account',
      footerHref: '/register',
    },
    register: {
      title: 'Create your free workspace',
      subtitle: 'Start on the Free plan at ₦0 and explore publishing, calendar, analytics, and inbox workflows.',
      footerLabel: 'Already have an account?',
      footerLink: 'Sign in',
      footerHref: '/login',
    },
    forgot: {
      title: 'Reset your password',
      subtitle: 'Enter the email connected to your workspace to simulate a password reset request.',
      footerLabel: 'Remembered your password?',
      footerLink: 'Back to sign in',
      footerHref: '/login',
    },
  }[mode];

  return (
    <section className="mx-auto max-w-md px-4 py-16 sm:py-20">
      <div className="rounded-2xl border border-[#E4E8EF] bg-white p-7 sm:p-8 shadow-sm dark:border-[#263954] dark:bg-[#101C2F]">
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#142238] dark:text-white">
          {copy.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#5F6B7E] dark:text-[#96A9C3]">
          {copy.subtitle}
        </p>

        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E4E8EF] bg-[#F7F8FA] p-3 text-xs text-[#526075] dark:border-[#20334D] dark:bg-[#142238] dark:text-[#B5C4D8]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B61]" />
          <span>Demo authentication only — no credentials are stored or sent to a server.</span>
        </div>

        <div className="mt-6">
          {mode === 'login' ? <LoginForm /> : null}
          {mode === 'register' ? <RegisterForm /> : null}
          {mode === 'forgot' ? <ForgotForm /> : null}
        </div>

        <p className="mt-6 border-t border-[#E4E8EF] pt-5 text-center text-sm text-[#5F6B7E] dark:border-[#20334D] dark:text-[#96A9C3]">
          {copy.footerLabel}{' '}
          <Link
            href={copy.footerHref}
            className="font-semibold text-[#142238] hover:text-[#FF6B61] dark:text-white dark:hover:text-[#FF6B61] transition-colors"
          >
            {copy.footerLink}
          </Link>
        </p>
      </div>
    </section>
  );
}
