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
      external: ['vue', 'qrcode', 'xfzh-icons', 'xfzh-theme'],
      output: {
        entryFileNames: '[name].js',
        assetFileNames: (asset) => (asset.name?.endsWith('.css') ? 'style.css' : (asset.name ?? 'asset')),
        globals: { vue: 'Vue' },
      },
    },
    cssCodeSplit: false,
  },
})
