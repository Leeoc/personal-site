import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://leeoconnell.co.uk',
  // project covers, see src/lib/projects.ts
  image: { domains: ['raw.githubusercontent.com'] },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: 'light-dark()',
    },
  },
  vite: { plugins: [tailwindcss()] },
});
