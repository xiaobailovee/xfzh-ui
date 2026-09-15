<template>
  <article class="doc-prose">
    <h1>安装</h1>
    <p>当前只在 monorepo 里本地使用，不发 npm。在仓库根目录：</p>
    <pre><code>pnpm install
pnpm dev</code></pre>
    <p>文档站会通过 Vite alias 直接引用 <code>xfzh-ui-vue/src</code>，改组件即可热更新。</p>
    <p>在 workspace 里的业务包中声明依赖：</p>
    <pre><code>{
  "dependencies": {
    "xfzh-ui-vue": "workspace:*",
    "xfzh-theme": "workspace:*"
  }
}</code></pre>
  </article>
</template>
