import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

// ELEONORA — Vite build configuration
//
// - react()                 -> JSX/compilation (fast refresh in dev, esbuild/rollup in prod)
// - ViteImageOptimizer()    -> compresses & converts product photos at build time
//                              (jpg/png get compressed, nothing to configure per-image —
//                              just drop files in src/assets/images/**)
// - build.rollupOptions     -> manual chunk for react/react-dom so the vendor code
//                              is cached separately from your page code
export default defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      jpg: { quality: 80 },
      jpeg: { quality: 80 },
      png: { quality: 80 },
      webp: { quality: 80 },
      svg: {
        multipass: true,
      },
    }),
  ],
  build: {
    target: 'es2019',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
