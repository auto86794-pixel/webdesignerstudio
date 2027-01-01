import { absoluteUrl } from '../lib/site.mjs';
export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: '/api/' },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
