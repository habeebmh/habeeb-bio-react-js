import { configDefaults, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import resumePdf from './resume/plugin.js';

export default defineConfig({
  plugins: [react(), resumePdf()],
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
    exclude: [...configDefaults.exclude, '_archive/**'],
  },
});
