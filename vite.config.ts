import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  worker: { format: 'es' },
  // Archived HTML in research/ is not an app entry point.
  optimizeDeps: { entries: ['index.html'] },
});
