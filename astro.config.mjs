import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://ictcheungsir.com',
  output: 'static',
  integrations: [tailwind()],
  build: {
    format: 'file'
  }
});
