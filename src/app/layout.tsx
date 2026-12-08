import type { Metadata, Viewport } from 'next';
import './globals.css';
import { siteConfig } from '@/config/siteConfig';

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline} - Curated Discoveries India`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.shortDescription,
  applicationName: siteConfig.name,
  keywords: [
    'Machiavelli',
    'Machiavelli India',
    'Machiavelli curated products',
    'Machiavelli discoveries',
    'Top rated products India',
    'Best reviewed products India',
    'Verified quality finds',
    'Official brand store finds',
    'Curated fashion recommendations',
    'Best value shopping picks',
    'Curated wellness and lifestyle',
    'Smart gadgets India',
    'Minimalist home decor',
    'Pan-India shopping discovery',
  ],
  authors: [{ name: 'Machiavelli Editorial Research Team', url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    title: `${siteConfig.name} - ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Machiavelli Quality Reviews Value Discovery Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
    images: [siteConfig.ogImage],
    creator: '@machiavelli_in',
    site: '@machiavelli_in',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/logo-icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/logo-icon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FAFAF8',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        alternateName: ['Machiavelli', 'Machiavelli India', 'Machiavelli Discovery'],
        description: siteConfig.shortDescription,
        inLanguage: 'en-IN',
        publisher: {
          '@id': `${siteConfig.url}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${siteConfig.url}/#catalog?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        alternateName: ['Machiavelli', 'Machiavelli Curations'],
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo-icon.svg`,
        email: siteConfig.contact.email,
        description:
          'Machiavelli is an independent product discovery and quality evaluation platform researching best-value finds in India.',
        sameAs: [
          siteConfig.social.instagram,
          siteConfig.social.website,
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Customer Editorial & Inquiry Support',
          email: siteConfig.contact.email,
          availableLanguage: ['English', 'Hindi'],
        },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className="min-h-screen bg-brand-bg text-brand-dark flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
