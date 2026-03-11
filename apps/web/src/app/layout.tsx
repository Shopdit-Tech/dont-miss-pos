import type { Metadata, Viewport } from 'next';
import { AntdProvider } from '@/lib/providers/AntdProvider';
import { QueryProvider } from '@/lib/providers/QueryProvider';
import './globals.css';

export const metadata: Metadata = {
  title: "Don't Miss This Saturday - POS",
  description: 'World-class POS platform for restaurant and event management',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#6366F1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="font-main antialiased">
        <QueryProvider>
          <AntdProvider>{children}</AntdProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
