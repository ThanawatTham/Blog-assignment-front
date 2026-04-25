import { inter } from '@/styles/font';
import './globals.css';
import { Metadata } from 'next';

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
    <html lang="en">
      <body className={` antialiased ${inter.className}`}>{children}</body>
    </html>
  );
}
