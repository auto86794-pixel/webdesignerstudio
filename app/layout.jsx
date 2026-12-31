import './globals.css';
import { SITE_URL } from '../lib/privacy.mjs';

const title = 'Webdesigner Studio | Modern weboldalak és webalkalmazások';
const description = 'Modern weboldalak, landing oldalak és webalkalmazások. Ötletét valóra váltjuk a Webdesigner Studio személyre szabott megoldásaival.';
const url = SITE_URL;

export const metadata = {
  metadataBase: new URL(url),
  title,
  description,
  applicationName: 'Webdesigner Studio',
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url,
    siteName: 'Webdesigner Studio',
    locale: 'hu_HU',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Webdesigner Studio – Ötletét valóra váltjuk!' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
  icons: { icon: '/icon.svg' },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: '#08214c' };

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': url + '/#organization',
      name: 'Webdesigner Studio',
      url,
      logo: url + '/icon.svg',
      sameAs: ['https://www.facebook.com/profile.php?id=61598205333835'],
    },
    {
      '@type': 'WebSite',
      '@id': url + '/#website',
      name: 'Webdesigner Studio',
      url,
      inLanguage: 'hu',
      publisher: { '@id': url + '/#organization' },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="hu">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        {children}
      </body>
    </html>
  );
}
