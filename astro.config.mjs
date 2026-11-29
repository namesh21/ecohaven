import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ecohaven-seven.vercel.app',
  i18n: {
    defaultLocale: 'es',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});

