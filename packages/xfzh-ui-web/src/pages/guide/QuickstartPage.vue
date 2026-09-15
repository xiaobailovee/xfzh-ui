<template>
  <article class="doc-prose">
    <h1>快速上手</h1>
    <p>全量注册：</p>
    <pre><code>import { createApp } from 'vue'
import XfzhUI from 'xfzh-ui-vue'
import 'xfzh-theme/variables.css'
import 'xfzh-ui-vue/style.css'

createApp(App).use(XfzhUI).mount('#app')</code></pre>
    <p>或按组件引入：</p>
    <pre><code>import { XfButton, message } from 'xfzh-ui-vue'

message.success('写进札里了')</code></pre>
    <p>模板里使用 <code>&lt;xf-button type="primary"&gt;溪蓝&lt;/xf-button&gt;</code>。默认类名前缀是 <code>xf</code>。</p>
  </article>
</template>
