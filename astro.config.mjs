import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.martinbrownelcsw.com',
  trailingSlash: 'always',
  redirects: { '/home': '/' },
  integrations: [sitemap({ filter: url => !url.endsWith('/home/') })],
  devToolbar: { enabled: false },
});
