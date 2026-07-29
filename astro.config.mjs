// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Astro configuration for the Confused Kitchen website.
 *
 * - `site` is the canonical production URL. The sitemap integration needs it,
 *   and BaseLayout uses it to build canonical <link> tags and Open Graph URLs.
 * - `sitemap()` generates /sitemap-index.xml at build time from every page in
 *   src/pages — useful for Google Search Console once the site is live.
 * - No adapter is configured on purpose: the site is fully static
 *   (Astro's default `output: 'static'`), which is exactly what a static host
 *   like Cloudflare Pages serves straight from its CDN.
 */
export default defineConfig({
  site: 'https://confusedkitchen.ca',
  integrations: [sitemap()],
});
