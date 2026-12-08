import type { Metadata } from 'next';
import { siteConfig } from '@/config/siteConfig';

export const metadata: Metadata = {
  title: 'Contact Editorial Team | Machiavelli',
  description:
    'Get in touch with the Machiavelli editorial and research team. Suggest verified product curations or ask questions regarding our quality standards.',
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: 'Contact Editorial Team | Machiavelli',
    description:
      'Get in touch with the Machiavelli editorial and research team. Suggest verified product curations or ask questions regarding our quality standards.',
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
