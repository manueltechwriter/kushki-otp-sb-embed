import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['color-functions', 'global-builtin', 'import'],
      },
    },
  },
  resolve: {
    alias: {
      '@kushki/suka-react-system-icons': path.resolve(
        __dirname,
        'src/stubs/suka-icons.tsx'
      ),
    },
  },
});
