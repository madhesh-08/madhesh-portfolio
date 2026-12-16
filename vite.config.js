import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/madhesh-portfolio/',
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      ignored: ['**/*.pdf'],
    },
  },
});