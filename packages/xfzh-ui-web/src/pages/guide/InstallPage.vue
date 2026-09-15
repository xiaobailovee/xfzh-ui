<template>
  <article class="doc-prose">
    <h1>安装</h1>
    <p>当前仅支持在本仓库的 pnpm workspace 中本地引用，暂不发布到 npm。</p>
    <h2>安装依赖</h2>
    <pre><code>pnpm install</code></pre>
    <h2>在业务包中使用</h2>
    <p>在对应 package.json 中声明 workspace 依赖：</p>
    <pre><code>{
  "dependencies": {
    "xfzh-ui-vue": "workspace:*",
    "xfzh-theme": "workspace:*"
  }
}</code></pre>
    <p>文档站通过 Vite alias 指向 <code>xfzh-ui-vue/src</code>，修改组件后可热更新。开发服务器默认端口为 5800。</p>
  </article>
</template>
