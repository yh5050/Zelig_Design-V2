import { defineConfig } from 'vite';

// Served from https://yh5050.github.io/Zelig_Design-V2/
export default defineConfig({
  base: '/Zelig_Design-V2/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
