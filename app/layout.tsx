import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Alex Morgan | Full Stack Developer',
  description: 'Portfolio of Alex Morgan - Full Stack Developer specializing in React, Next.js, and Node.js',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
