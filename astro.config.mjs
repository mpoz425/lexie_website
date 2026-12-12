import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.martinbrownelcsw.com',
  adapter: vercel(),
  trailingSlash: 'always',
  redirects: { '/home': '/' },
  integrations: [sitemap({ filter: url => !url.endsWith('/home/') })],
  devToolbar: { enabled: false },
});
