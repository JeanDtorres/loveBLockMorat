import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/audio/**'],
      awaitWriteFinish: {
        stabilityThreshold: 400,
        pollInterval: 100,
      },
    },
  },
});
