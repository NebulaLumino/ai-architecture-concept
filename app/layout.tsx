import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Architecture Concept',
  description: 'Generate innovative architecture concepts for sites, programs, aesthetics, and climate zones.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
