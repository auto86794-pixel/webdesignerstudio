import { INDEXABLE_PATHS, absoluteUrl } from '../lib/site.mjs';
export default function sitemap() {
  return INDEXABLE_PATHS.map(path => ({ url: absoluteUrl(path) }));
}
