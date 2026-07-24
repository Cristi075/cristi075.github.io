// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://cristi075.github.io',
  markdown: {
    shikiConfig: {
      theme: 'monokai',
    },
  },
});
