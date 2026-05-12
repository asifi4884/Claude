import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Readiness Assessment',
  description: 'How ready is your company for AI?',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
