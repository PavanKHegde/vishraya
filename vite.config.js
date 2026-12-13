import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import seo from './plugins/seo.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = env.VITE_SITE_URL || 'https://vishraya.co.in';

  return {
    plugins: [react(), seo({ siteUrl })],
    server: { port: 5173, open: false },
    preview: { port: 4173 },
    build: {
      target: 'es2020',
      sourcemap: false,
      rollupOptions: {
        output: {
          // Long-lived vendor chunks: they change far less often than the site's own code.
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return 'react';
            if (id.includes('framer-motion') || id.includes('motion-')) return 'motion';
            return undefined;
          },
        },
      },
    },
  };
});
