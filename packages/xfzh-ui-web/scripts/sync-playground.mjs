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

/*
 * Directory names on disk are still `xfzh-ui-vue` / `xfzh-theme` / `xfzh-icons`; only the
 * published package names carry the @xfzh scope. The files land in public/ under flat
 * names because a scoped name cannot be used as a path segment (`@` and `/`).
 */
const vueDist = resolve(root, 'packages/xfzh-ui-vue/dist/index.js')
if (!existsSync(vueDist)) {
  console.warn('[playground] xfzh-ui-vue/dist missing, run pnpm --filter @xfzh/ui build')
}

copy(vueDist, 'xfzh-ui-vue.js')
copy(resolve(root, 'packages/xfzh-ui-vue/dist/style.css'), 'xfzh-ui-vue.css')
copy(resolve(root, 'packages/xfzh-theme/src/variables.css'), 'xfzh-theme-variables.css')
copy(resolve(root, 'packages/xfzh-theme/src/scrollbar.css'), 'xfzh-theme-scrollbar.css')

// The library imports icons by bare specifier, so the preview needs a mapped file too.
copy(resolve(root, 'packages/xfzh-icons/dist/index.js'), 'xfzh-icons.js')

console.log('[playground] vendor synced →', out)
