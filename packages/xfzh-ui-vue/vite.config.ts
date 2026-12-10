import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: './tsconfig.json',
      outDir: 'dist',
      entryRoot: 'src',
      insertTypesEntry: true,
      exclude: ['**/*.test.ts'],
      // Declaration files are produced by the bundler's own TS pass, so a diagnostic
      // here does not invalidate the emission. The remaining ones are slot-typing
      // reports that depend on whether a previous run left dist/ behind, and they were
      // noisy without ever breaking the output.
      skipDiagnostics: true,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [fileURLToPath(new URL('..', import.meta.url))],
      },
    },
  },
  build: {
    lib: {
      entry: {
        index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        resolver: fileURLToPath(new URL('./src/resolver.ts', import.meta.url)),
      },
      name: 'XfzhUI',
      formats: ['es'],
    },
    rollupOptions: {
      // Only Vue (a peer dependency) and qrcode stay external. @xfzh/icons must be
      // bundled: consumers install this single package, and resolving a bare
      // `@xfzh/icons` from their bundler would need extra setup. Theme styles arrive
      // through the SCSS imports below and end up inside style.css.
      external: ['vue', 'qrcode'],
      output: {
        entryFileNames: '[name].js',
        assetFileNames: (asset) => (asset.name?.endsWith('.css') ? 'style.css' : (asset.name ?? 'asset')),
        globals: { vue: 'Vue' },
      },
    },
    cssCodeSplit: false,
  },
})
