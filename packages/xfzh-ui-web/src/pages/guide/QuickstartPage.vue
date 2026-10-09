<script setup lang="ts">
import { highlightCode } from '../../highlight'

const full = highlightCode(
  [
    "import { createApp } from 'vue'",
    "import XfzhUI from 'xfzh-ui-vue'",
    "import 'xfzh-theme/variables.css'",
    "import 'xfzh-ui-vue/style.css'",
    '',
    "createApp(App).use(XfzhUI).mount('#app')",
  ].join('\n'),
)

const plugin = highlightCode(
  [
    "import { defineConfig } from 'vite'",
    "import vue from '@vitejs/plugin-vue'",
    "import AutoImport from 'unplugin-auto-import/vite'",
    "import Components from 'unplugin-vue-components/vite'",
    "import { XfzhVueResolver } from 'xfzh-ui-vue/resolver'",
    '',
    'export default defineConfig({',
    '  plugins: [',
    '    vue(),',
    '    AutoImport({',
    '      resolvers: [XfzhVueResolver()],',
    '    }),',
    '    Components({',
    '      resolvers: [XfzhVueResolver()],',
    '    }),',
    '  ],',
    '})',
  ].join('\n'),
)

const usage = highlightCode(
  [
    '<template>',
    '  <xf-button type="primary" @click="onClick">主要按钮</xf-button>',
    '</template>',
    '',
    '<script setup lang="ts">',
    'function onClick() {',
    "  message.success('这是一条成功消息')",
    '}',
    '</' + 'script>',
  ].join('\n'),
)

const manual = highlightCode(
  [
    "import { XfButton, message } from 'xfzh-ui-vue'",
    "import 'xfzh-theme/variables.css'",
    "import 'xfzh-ui-vue/style.css'",
    '',
    "message.success('这是一条成功消息')",
  ].join('\n'),
)
</script>

<template>
  <article class="doc-prose">
    <h1>快速上手</h1>
    <h2>完整引入</h2>
    <pre><code v-html="full" /></pre>
    <h2>按需自动导入</h2>
    <p>
      在 Vite 中接入 <code>XfzhVueResolver</code>。模板中的
      <code>&lt;xf-button&gt;</code>、<code>&lt;xf-table&gt;</code>，以及脚本中的
      <code>message</code> 会按使用注入，不必手写 import，也不必
      <code>app.use(XfzhUI)</code>。
    </p>
    <pre><code>pnpm add -D unplugin-vue-components unplugin-auto-import</code></pre>
    <pre><code v-html="plugin" /></pre>
    <pre><code v-html="usage" /></pre>
    <p>
      解析器会注入主题变量与组件样式。若只自动导入组件、样式自行控制，传入
      <code>XfzhVueResolver({ importStyle: false })</code>。
    </p>
    <h2>手动按需引入</h2>
    <pre><code v-html="manual" /></pre>
    <p>模板中使用 <code>&lt;xf-button type="primary"&gt;主要按钮&lt;/xf-button&gt;</code>。默认类名前缀为 <code>xf</code>。</p>
  </article>
</template>
