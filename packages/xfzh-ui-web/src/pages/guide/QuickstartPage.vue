<template>
  <article class="doc-prose">
    <h1>快速上手</h1>
    <h2>完整引入</h2>
    <pre><code>import { createApp } from 'vue'
import XfzhUI from 'xfzh-ui-vue'
import 'xfzh-theme/variables.css'
import 'xfzh-ui-vue/style.css'

createApp(App).use(XfzhUI).mount('#app')</code></pre>
    <h2>按需引入</h2>
    <pre><code>import { XButton, message } from 'xfzh-ui-vue'

message.success('这是一条成功消息')</code></pre>
    <p>模板中使用 <code>&lt;x-button type="primary"&gt;主要按钮&lt;/x-button&gt;</code>。默认类名前缀为 <code>x</code>。</p>
  </article>
</template>
