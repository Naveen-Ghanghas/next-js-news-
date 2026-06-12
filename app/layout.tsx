import type { Metadata } from 'next';

import { Footer } from '@/components/footer';
import { Header } from '@/components/Header';
import { getCategoryListing } from '@/lib/categories';
import { SITE_CONFIG } from '@/lib/constants';
import { ThemeProvider } from '@/providers/theme-provider';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Modern News & Insights`,
    template: `%s | ${SITE_CONFIG.name}`
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: `${SITE_CONFIG.name} | Modern News & Insights`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} Open Graph Image`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} | Modern News & Insights`,
    description: SITE_CONFIG.description
  }
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const categories = await getCategoryListing();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <div className="relative min-h-screen overflow-x-clip bg-[#f8fafc] text-slate-900 transition-colors dark:bg-[#020617] dark:text-slate-100">
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-80 [background:radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.14),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(245,158,11,0.11),transparent_30%)]" />
            <Header categories={categories} />
            <main className="container mx-auto px-4 py-8">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
