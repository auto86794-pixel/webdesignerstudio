import './globals.css';
import { SITE_URL, SITE_NAME } from '../lib/site.mjs';
import { pageMetadata, siteGraph } from '../lib/seo.mjs';
import JsonLd from './json-ld';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata(),
  applicationName: SITE_NAME,
  icons: { icon: '/icon.svg' },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION.trim() } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION.trim() } } : {}),
  },
};
export const viewport = { themeColor: '#163a2d' };
export default function RootLayout({ children }) {
  return <html lang="hu"><body><JsonLd data={siteGraph}/>{children}</body></html>;
}
