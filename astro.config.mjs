import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://www.martinbrownelcsw.com',
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
  trailingSlash: 'always',
  redirects: { '/home': '/' },
  integrations: [sitemap({ filter: url => !url.endsWith('/home/') })],
  devToolbar: { enabled: false },
});
