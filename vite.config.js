import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    host: '127.0.0.1'
  },
  build: {
    manifest: true,
    rollupOptions: {
      input: {
        factory: resolve(__dirname, 'factory.html'),
        main: resolve(__dirname, 'index.html'),
        sizeOptions: resolve(__dirname, 'size-options.html'),
        quote: resolve(__dirname, 'request-a-quote.html'),
        paperBagSelection: resolve(__dirname, 'paper-bag-selection.html'),
        blog: resolve(__dirname, 'blog.html')
      }
    }
  }
});
