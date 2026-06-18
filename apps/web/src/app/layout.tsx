import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BookVerse AI',
  description: 'Transform any book into an immersive audiobook experience',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}