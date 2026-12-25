// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://luisperez.me',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/bio/') &&
        !page.includes('/portfolio/') &&
        !page.includes('/year-archive/') &&
        !page.includes('/page-archive/') &&
        !page.includes('/collection-archive/') &&
        !page.includes('/categories/') &&
        !page.includes('/tags/') &&
        !page.includes('/wordpress/') &&
        !page.includes('/publication/2014-spring-teaching-1') &&
        !page.endsWith('/404.html') &&
        !page.endsWith('/bio.html'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
