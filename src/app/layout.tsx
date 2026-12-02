import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { AppProvider } from '@/components/app-provider';
import { SWRegister } from '@/components/sw-register';
export const metadata: Metadata = {
  title: 'Lock In — Learn. Improve. Achieve.',
  description: 'A smarter place to learn, practise and track your academic progress.',
  applicationName: 'Lock In',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Lock In' },
  icons: { icon: '/icon.svg', apple: '/icon.svg' }
};
export const viewport: Viewport = { themeColor: '#080a12', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{children: ReactNode}>) {
  return <html lang="en"><body className="antialiased"><AppProvider><SWRegister/>{children}</AppProvider></body></html>;
}
