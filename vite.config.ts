import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { resolveSiteUrl } from './src/utils/siteUrl.ts';

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), '');
  const siteUrl = resolveSiteUrl({
    ...fileEnv,
    ...process.env,
  });

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-absolute-og-url',
        transformIndexHtml(html: string): string {
          return html.replaceAll('__SITE_URL__', siteUrl);
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
