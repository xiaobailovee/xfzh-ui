<template>
  <article class="doc-prose">
    <h1>安装</h1>
    <p>推荐使用 pnpm。也可使用 npm 或 yarn。</p>
    <h2>环境</h2>
    <ul>
      <li>Vue 3.4 及以上</li>
      <li>现代浏览器</li>
    </ul>
    <h2>安装</h2>
    <pre><code>pnpm add xfzh-ui-vue xfzh-theme</code></pre>
    <p>使用 npm：</p>
    <pre><code>npm install xfzh-ui-vue xfzh-theme</code></pre>
    <p>使用 yarn：</p>
    <pre><code>yarn add xfzh-ui-vue xfzh-theme</code></pre>
    <h2>本仓库</h2>
    <p>在 monorepo 中开发时，可在业务包中声明 workspace 依赖：</p>
    <pre><code>{
  "dependencies": {
    "xfzh-ui-vue": "workspace:*",
    "xfzh-theme": "workspace:*"
  }
}</code></pre>
    <p>安装完成后，请继续阅读 <router-link to="/guide/quickstart">快速开始</router-link>。</p>
  </article>
</template>
