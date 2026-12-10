<script setup lang="ts">
import { computed, onMounted, shallowRef, watchEffect } from 'vue'
import { Repl, useStore, useVueImportMap } from '@vue/repl'
import CodeMirror from '@vue/repl/codemirror-editor'
import '@vue/repl/style.css'
import { useRoute, useRouter } from 'vue-router'
import { XfIcon, XfThemeToggle } from '@xfzh/ui'
import { useDocTheme } from '../theme'
import { DEFAULT_DEMO, decodePlaygroundSource, withPlaygroundStyles } from '../playground'

const route = useRoute()
const router = useRouter()
const { theme, setTheme } = useDocTheme()
const ready = shallowRef(false)
const { importMap: builtinImportMap, vueVersion } = useVueImportMap()
const store = useStore({ builtinImportMap, vueVersion })

const initialCode = computed(() => {
  const encoded = typeof route.query.code === 'string' ? route.query.code : ''
  const decoded = encoded ? decodePlaygroundSource(encoded) : ''
  return withPlaygroundStyles(decoded || DEFAULT_DEMO)
})

const backTo = computed(() => {
  const from = typeof route.query.from === 'string' ? route.query.from : ''
  return from.startsWith('/components/') ? from : '/components/button'
})

// The import-map keys are the published package names; the values are plain files in
// public/playground-vendor. A scoped name cannot be used as a file name there (`@` and
// `/` are not path characters), so the targets stay flat.
function localImports() {
  return {
    imports: {
      '@xfzh/ui': '/playground-vendor/xfzh-ui-vue.js',
      // The built library imports this by bare specifier, so the preview needs it mapped.
      '@xfzh/icons': '/playground-vendor/xfzh-icons.js',
      '@xfzh/theme/variables.css': '/playground-vendor/xfzh-theme-variables.css',
      '@xfzh/theme/scrollbar.css': '/playground-vendor/xfzh-theme-scrollbar.css',
      '@xfzh/ui/style.css': '/playground-vendor/xfzh-ui-vue.css',
    },
  }
}

onMounted(async () => {
  store.setImportMap(localImports(), true)
  await store.setFiles({ 'src/App.vue': initialCode.value }, 'src/App.vue')
  ready.value = true
})

watchEffect(() => {
  if (ready.value) store.setImportMap(localImports(), true)
})

const previewOptions = {
  headHTML: [
    '<link rel="stylesheet" href="/playground-vendor/xfzh-theme-variables.css">',
    '<link rel="stylesheet" href="/playground-vendor/xfzh-theme-scrollbar.css">',
    '<link rel="stylesheet" href="/playground-vendor/xfzh-ui-vue.css">',
    '<style>html,body,#app{margin:0;min-height:100%;background:var(--xf-color-bg,#fff);color:var(--xf-color-text,#1c1e20);font:14px/1.6 system-ui,sans-serif}#app{padding:16px}</style>',
  ].join(''),
  customCode: {
    importCode: "import XfzhUI from '@xfzh/ui'",
    useCode: 'app.use(XfzhUI)',
  },
}

function reset() {
  void store.setFiles({ 'src/App.vue': initialCode.value }, 'src/App.vue')
}

function back() {
  if (window.history.length > 1) {
    window.close()
    window.setTimeout(() => {
      if (!document.hidden) void router.replace(backTo.value)
    }, 80)
    return
  }
  void router.replace(backTo.value)
}
</script>

<template>
  <div class="doc-playground">
    <header class="doc-playground__bar">
      <router-link to="/" class="doc-brand">
        <span class="doc-brand__mark">溪</span>
        <span>
          <strong>Playground</strong>
          <small>修改左侧源码，右侧即时预览</small>
        </span>
      </router-link>
      <div class="doc-playground__right">
        <div class="doc-playground__actions">
          <button type="button" class="doc-playground__action" title="返回组件" aria-label="返回组件" @click="back">
            <xf-icon name="arrow-left" :size="16" />
          </button>
          <button type="button" class="doc-playground__action" title="重置当前示例" aria-label="重置当前示例" @click="reset">
            <xf-icon name="refresh-cw" :size="16" />
          </button>
        </div>
        <xf-theme-toggle :model-value="theme" transition="circle-click" @update:model-value="setTheme" />
      </div>
    </header>
    <Repl
      v-if="ready"
      class="doc-playground__repl"
      :store="store"
      :editor="CodeMirror"
      :show-compile-output="false"
      :preview-options="previewOptions"
    />
  </div>
</template>
