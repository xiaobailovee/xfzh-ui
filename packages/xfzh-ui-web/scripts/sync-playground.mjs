import { copyFileSync, existsSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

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

/*
 * xfzh-icons ships TypeScript only (`exports` points at src/index.ts), but the built
 * library imports it by bare specifier, so the Playground's import map has to resolve
 * it too — otherwise the preview dies with "Failed to resolve module specifier".
 * Strip the types and emit a browser-ready ESM file. Only types are removed here, so
 * transpileModule is enough; no type checking or module resolution is involved.
 */
const iconsSrc = resolve(root, 'packages/xfzh-icons/src/index.ts')
if (!existsSync(iconsSrc)) {
  console.warn('[playground] xfzh-icons/src/index.ts missing')
} else {
  const { outputText } = ts.transpileModule(readFileSync(iconsSrc, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
    fileName: 'index.ts',
  })
  writeFileSync(resolve(out, 'xfzh-icons.js'), outputText)
}

console.log('[playground] vendor synced →', out)
