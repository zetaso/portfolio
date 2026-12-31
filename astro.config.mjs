// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://cetaceo.dev',
  base: '/',
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
  },
  integrations: [react()],
  // the contact form's worker, when it runs locally (see worker/)
  vite: {
    server: { proxy: { '/api': 'http://localhost:8787' } },
  },
});