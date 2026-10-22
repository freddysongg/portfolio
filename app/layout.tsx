import { Analytics } from '@vercel/analytics/react';
import type { Metadata, Viewport } from 'next';

import { IBM_Plex_Mono, Inter, Newsreader } from 'next/font/google';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-ibm-plex-mono',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-newsreader',
});

export const metadata: Metadata = {
  title: 'Freddy Song | Machine Learning Engineer',
  description:
    'Freddy Song is a machine learning engineer and AI researcher in Los Angeles. Explore his work, projects, and experience.',
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({
  children,
}: Readonly<RootLayoutProps>): React.ReactElement {
  return (
    <html
      lang='en'
      data-theme='light'
      data-accent='terracotta'
      className={`${inter.variable} ${ibmPlexMono.variable} ${newsreader.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
