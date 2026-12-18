import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AVA by Avatek Global Technologies | Enterprise AI, Voice & Cloud SaaS',
  description:
    'Autonomous Neural Voice Agents, Sovereign Private LLMs, and Hyper-Scalable Cloud SaaS—engineered in India for global enterprises across North America, Europe, and the GCC.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="antialiased selection:bg-amber-500/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
