<script setup lang="ts">
import { highlightCode } from '../../highlight'

const full = highlightCode(
  [
    "import { createApp } from 'vue'",
    "import XfzhUI from '@xfzh/ui'",
    "import '@xfzh/ui/style.css'",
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
    "import { XfzhVueResolver } from '@xfzh/ui/resolver'",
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
    "import { XfButton, message } from '@xfzh/ui'",
    "import '@xfzh/ui/style.css'",
    '',
    "message.success('这是一条成功消息')",
  ].join('\n'),
)
</script>

<template>
  <article class="doc-prose">
    <h1>快速开始</h1>
    <p>安装完成后，可通过完整引入、按需自动导入或手动引入三种方式使用组件。</p>

    <h2>完整引入</h2>
    <p>在入口文件中注册组件库，并引入一次样式文件（主题变量包含在同一文件中）：</p>
    <pre><code v-html="full" /></pre>
    <p>注册完成后即可在模板中使用全部组件，例如 <code>&lt;xf-button type="primary"&gt;主要按钮&lt;/xf-button&gt;</code>。</p>

    <h2>按需自动导入</h2>
    <p>
      在 Vite 项目中安装
      <code>unplugin-vue-components</code>
      与
      <code>unplugin-auto-import</code>，并接入
      <code>XfzhVueResolver</code>。模板中的组件以及脚本中的
      <code>message</code>、<code>notification</code>、<code>confirm</code>
      会按实际使用情况自动引入，无需调用
      <code>app.use(XfzhUI)</code>。
    </p>
    <pre><code>pnpm add -D unplugin-vue-components unplugin-auto-import</code></pre>
    <pre><code v-html="plugin" /></pre>
    <pre><code v-html="usage" /></pre>
    <p>
      解析器默认为每个组件注入组件样式与主题变量。若需自行控制样式引入时机，可传入
      <code>XfzhVueResolver({ importStyle: false })</code>。
    </p>

    <h2>手动引入</h2>
    <p>也可只引入当前页面需要的组件或方法：</p>
    <pre><code v-html="manual" /></pre>
    <p>组件类名前缀为 <code>xf</code>。样式文件仍需在入口中引入一次。</p>
  </article>
</template>
