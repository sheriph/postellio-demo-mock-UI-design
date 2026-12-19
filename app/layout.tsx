import type { Metadata } from 'next';
import { DM_Sans, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { PostellioProvider } from '@/hooks/use-postellio-state';
import { ThemeProvider } from '@/hooks/use-theme';
import { ToastProvider } from '@/components/ui/toast-provider';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Postellio — Social Media Management Workspace',
  description:
    'Your entire social media workflow in one powerful workspace. Plan posts, manage multiple brands, track analytics, and reply to conversations.',
  openGraph: {
    title: 'Postellio — Social Media Management Workspace',
    description:
      'Manage multiple brands, plan your publishing calendar, track analytics, and stay on top of conversations from one workspace.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Postellio — Social Media Management Workspace',
    description:
      'Social media management platform for agencies, creators, and growing brands across Africa and beyond.',
  },
};

const themeInitScript = `
(function() {
  try {
    var pref = localStorage.getItem('postellio-theme') || 'light';
    var resolved = pref === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : pref;
    if (resolved === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#F7F8FA] text-[#202B3C] dark:bg-[#0D1626] dark:text-[#E6EDF7] min-h-screen transition-colors duration-150"
      >
        <ThemeProvider>
          <ToastProvider>
            <PostellioProvider>{children}</PostellioProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
