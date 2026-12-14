import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { pages } from './src/routes.ts';

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  appType: 'mpa',
  plugins: [react()],
  build: isSsrBuild ? { copyPublicDir: false } : {
    rolldownOptions: {
      input: Object.values(pages).map(path => path ? `${path}/index.html` : 'index.html'),
    },
  },
}));
