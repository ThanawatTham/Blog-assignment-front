import { Toaster } from '@/components/ui/sonner';
import { interFont } from '@/styles/font';
import { cn } from '@/lib/utils';
import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: {
    template: '%s - Blog',
    default: 'Blog',
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn('font-sans', inter.variable)}>
      <body className={` antialiased ${interFont.className}`}>
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
