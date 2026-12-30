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
});