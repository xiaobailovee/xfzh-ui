import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../../..')
const out = resolve(here, '../src/public/playground-vendor')
mkdirSync(out, { recursive: true })

function copy(from, name) {
  if (!existsSync(from)) {
    console.warn(`[playground] missing ${from}`)
    return
  }
  copyFileSync(from, resolve(out, name))
}

const vueDist = resolve(root, 'packages/xfzh-ui-vue/dist/index.js')
if (!existsSync(vueDist)) {
  console.warn('[playground] xfzh-ui-vue/dist missing, run pnpm --filter xfzh-ui-vue build')
}

copy(vueDist, 'xfzh-ui-vue.js')
copy(resolve(root, 'packages/xfzh-ui-vue/dist/style.css'), 'xfzh-ui-vue.css')
copy(resolve(root, 'packages/xfzh-theme/src/variables.css'), 'xfzh-theme-variables.css')
copy(resolve(root, 'packages/xfzh-theme/src/scrollbar.css'), 'xfzh-theme-scrollbar.css')

console.log('[playground] vendor synced →', out)
