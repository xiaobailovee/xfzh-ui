import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // Directory names on disk stay `xfzh-ui-vue` etc.; only the published package
      // names carry the scope, so the paths here must not follow the rename.
      '@xfzh/ui/resolver': fileURLToPath(new URL('../xfzh-ui-vue/src/resolver.ts', import.meta.url)),
      '@xfzh/ui/style.css': fileURLToPath(new URL('../xfzh-ui-vue/src/styles/index.scss', import.meta.url)),
      '@xfzh/ui': fileURLToPath(new URL('../xfzh-ui-vue/src/index.ts', import.meta.url)),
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
