import localFont from 'next/font/local';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { alternateLanguages, localeUrls, ogImage, siteUrl } from '@/lib/seo';
import '../globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const bodyFont = localFont({
  src: [
    { path: '../fonts/dm-sans-latin-400-normal.woff2', weight: '400' },
    { path: '../fonts/dm-sans-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--body-font',
});
const displayFont = localFont({
  src: '../fonts/space-grotesk-latin-700-normal.woff2',
  weight: '700',
  variable: '--display-font',
});
const monoFont = localFont({
  src: '../fonts/dm-mono-latin-400-normal.woff2',
  weight: '400',
  variable: '--code-font',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  const localeKey = routing.locales.includes(locale as (typeof routing.locales)[number])
    ? (locale as (typeof routing.locales)[number])
    : routing.defaultLocale;
  const canonicalUrl = localeUrls[localeKey];

  return {
    metadataBase: new URL(siteUrl),
    title: t('title'),
    description: t('description'),
    keywords: [
      'Angular',
      'TypeScript',
      'AI-Assisted Development',
      'Senior Software Engineer',
      'Applied AI',
      'React',
      'Node.js',
      'Frontend Engineer',
      'Remote Angular TypeScript Developer',
      'Angular consultant Brazil',
      'Angular contractor Brazil',
      'Latin America timezone',
      'Frontend Architecture',
      'OAuth',
      'OIDC',
      'Remote',
    ],
    alternates: {
      canonical: canonicalUrl,
      languages: alternateLanguages,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [
        { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      ],
      shortcut: '/favicon/favicon.ico',
      apple: '/favicon/apple-touch-icon.png',
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: canonicalUrl,
      siteName: 'Diego Remicio',
      type: 'website' as const,
      locale: localeKey === 'es' ? 'es_ES' : localeKey === 'pt' ? 'pt_BR' : 'en_US',
      alternateLocale: ['en_US', 'es_ES', 'pt_BR'].filter(
        (ogLocale) =>
          ogLocale !== (localeKey === 'es' ? 'es_ES' : localeKey === 'pt' ? 'pt_BR' : 'en_US'),
      ),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [ogImage.url],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.some((value) => value === locale)) notFound();
  const messages = await getMessages();
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Diego Remicio',
    jobTitle: 'Senior Software Engineer',
    url: siteUrl,
    email: 'mailto:diego.remicio.dev@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Curitiba',
      addressCountry: 'BR',
    },
    knowsAbout: [
      'Angular',
      'TypeScript',
      'RxJS',
      'OAuth',
      'OIDC',
      'Frontend Architecture',
      'Performance Optimization',
      'Next.js',
      'Node.js',
      'Applied AI',
      'Gemini Live',
      'LLM APIs',
      'Real-time voice interfaces',
    ],
    sameAs: ['https://www.linkedin.com/in/diego-remicio/', 'https://github.com/diegoremi'],
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <NextIntlClientProvider locale={locale} messages={messages}>
            <a href="#main-content" className="skip">
              {tNav('skipToContent')}
            </a>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
