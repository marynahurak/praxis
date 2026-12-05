// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ВЛАСНИЙ ДОМЕН — єдиний перемикач.
// Якщо рядок порожній, сайт працює за адресою GitHub Pages https://marynahurak.github.io/praxis/.
// Після купівлі домену впишіть його без https:// і без скісної риски, наприклад: const DOMAIN = 'praxispo.org';
// Тоді адреси всіх сторінок, карта сайту, canonical-посилання й Open Graph автоматично перейдуть на новий домен.
// Додатково той самий домен треба вказати в GitHub: Settings → Pages → Custom domain.
// Файл CNAME не потрібен: сайт публікується через GitHub Actions, і такий файл GitHub ігнорує.
const DOMAIN = 'praxispo.org';

export default defineConfig({
  site: DOMAIN ? `https://${DOMAIN}` : 'https://marynahurak.github.io',
  base: DOMAIN ? '/' : '/praxis',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'uk',
        locales: { uk: 'uk-UA', en: 'en' },
      },
    }),
  ],
});
