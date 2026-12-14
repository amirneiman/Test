import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'always' }, // one less render-blocking request on cellular
  compressHTML: true,
});
