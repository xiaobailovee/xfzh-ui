import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      'xfzh-ui-vue/resolver': fileURLToPath(new URL('../xfzh-ui-vue/src/resolver.ts', import.meta.url)),
      'xfzh-ui-vue/style.css': fileURLToPath(new URL('../xfzh-ui-vue/src/styles/index.scss', import.meta.url)),
      'xfzh-ui-vue': fileURLToPath(new URL('../xfzh-ui-vue/src/index.ts', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [fileURLToPath(new URL('..', import.meta.url))],
      },
    },
  },
  server: {
    port: 5800,
  },
  publicDir: fileURLToPath(new URL('./src/public', import.meta.url)),
  optimizeDeps: {
    exclude: ['@vue/repl'],
  },
})
