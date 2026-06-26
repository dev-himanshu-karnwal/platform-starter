import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/shared/providers/providers';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Platform Admin',
  description: 'Platform Admin — user management and administration',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
