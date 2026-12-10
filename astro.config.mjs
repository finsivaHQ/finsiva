import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

const noIndexPages = []; // all pages rewritten to be >800 words

export default defineConfig({
  site: 'https://finsiva.com',
  trailingSlash: 'always',
  i18n: {
    locales: [
      'en',
      'hi',
      'es',
      'fr',
      'de',
      'zh',
      { path: 'zh-tw', codes: ['zh-TW', 'zh-Hant'] },
      'ja',
      'ar',
      'pt',
      'ru',
    ],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [mdx(), sitemap({
    changefreq: 'weekly',
    priority: 0.5,
    lastmod: new Date(),
    filter: (page) => {
      if (page.includes('/405') || page.includes('/404') || page.includes('/settings')) return false;
      const isNoIndex = noIndexPages.some(noIndexPage => page.includes(noIndexPage));
      if (isNoIndex) return false;
      return true;
    }
  })],
  vite: {
    plugins: [tailwindcss()],
  },
});
