// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pconix.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    mdx(),
    sitemap({
      // Layout demo pages are for review only and never go in the sitemap.
      filter: (page) => !page.includes('/demo/') && !page.includes('/search/'),
    }),
  ],
});
