// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Where the site lives on GitHub Pages: https://mievens.github.io/PassionProject/
  site: 'https://mievens.github.io',
  base: '/PassionProject',

  // Jost from Google Fonts, downloaded at build time and served from this site.
  // Use it in CSS with var(--font-jost).
  fonts: [
    {
      name: 'Jost',
      cssVariable: '--font-jost',
      provider: fontProviders.google(),
      weights: [400, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
});
