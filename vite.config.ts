import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

const SHARE_FAVICON_PATH = '/ChatGPT Image Aug 6, 2026, 05_51_32 PM.png';
const SHARE_IMAGE_PATH = '/ChatGPT Image Aug 6, 2026, 05_51_32 PM.png';
const DEFAULT_SITE_URL = 'https://akila-thilini-weddinginvitation.vercel.app';

function getSiteUrl(env: Record<string, string>): string {
  const configured = env.VITE_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, '');
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return DEFAULT_SITE_URL;
}

function siteMetaPlugin(siteUrl: string): Plugin {
  // Encode the filename so it is a valid URL
  const encodedImagePath = encodeURI(SHARE_IMAGE_PATH);
  const shareImageUrl = `${siteUrl}${encodedImagePath}`;
  const encodedFaviconPath = encodeURI(SHARE_FAVICON_PATH);

  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_URL%', siteUrl)
        .replaceAll('%SHARE_IMAGE_URL%', shareImageUrl)
        .replaceAll('%SHARE_IMAGE_PATH%', encodedImagePath)
        .replaceAll('%SHARE_FAVICON_PATH%', encodedFaviconPath);
    },
  };
}

/**
 * Emits groom.html: index.html with the groom named first in the title and link preview.
 * vercel.json serves it for ?side=groom links, because chat apps read these tags without running JS.
 */
function groomPagePlugin(): Plugin {
  return {
    name: 'groom-page',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const page = bundle['index.html'];
      if (page?.type !== 'asset') this.error('index.html was not generated');
      const html = String(page.source);
      const source = html
        .replaceAll('Lakshani &amp; Chathura', 'Chathura &amp; Lakshani')
        .replaceAll('/share-preview.jpg', '/share-preview-groom.jpg');
      if (!source.includes('Chathura &amp; Lakshani') || !source.includes('/share-preview-groom.jpg')) {
        this.error('Link preview tags not found in index.html');
      }
      this.emitFile({type: 'asset', fileName: 'groom.html', source});
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = getSiteUrl(env);

  return {
    plugins: [react(), tailwindcss(), siteMetaPlugin(siteUrl), groomPagePlugin()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
