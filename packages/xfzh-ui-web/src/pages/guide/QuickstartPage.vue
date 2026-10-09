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
    <h1>快速开始</h1>
    <p>完成安装后，可按完整引入、按需自动导入或手动按需引入三种方式使用。</p>

    <h2>完整引入</h2>
    <p>在入口文件中注册组件库，并引入主题变量与组件样式：</p>
    <pre><code v-html="full" /></pre>
    <p>注册后即可在模板中使用全部组件，例如 <code>&lt;xf-button type="primary"&gt;主要按钮&lt;/xf-button&gt;</code>。</p>

    <h2>按需自动导入</h2>
    <p>
      在 Vite 项目中安装
      <code>unplugin-vue-components</code>
      与
      <code>unplugin-auto-import</code>，并接入
      <code>XfzhVueResolver</code>。模板中的组件与脚本中的
      <code>message</code>、<code>notification</code>、<code>confirm</code>
      会按使用注入，无需再调用
      <code>app.use(XfzhUI)</code>。
    </p>
    <pre><code>pnpm add -D unplugin-vue-components unplugin-auto-import</code></pre>
    <pre><code v-html="plugin" /></pre>
    <pre><code v-html="usage" /></pre>
    <p>
      默认会同时注入主题变量与组件样式。若只自动导入组件、样式自行控制，请传入
      <code>XfzhVueResolver({ importStyle: false })</code>。
    </p>

    <h2>手动按需引入</h2>
    <p>也可以只引入需要的组件或方法：</p>
    <pre><code v-html="manual" /></pre>
    <p>默认类名前缀为 <code>xf</code>。样式文件仍需在入口中引入一次。</p>
  </article>
</template>
