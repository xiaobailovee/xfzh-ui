<template>
  <article class="doc-prose">
    <h1>安装</h1>
    <p>推荐使用 pnpm 安装，也支持 npm 与 yarn。</p>

    <h2>环境准备</h2>
    <p>使用前请确认开发环境满足以下条件：</p>
    <ul>
      <li>Vue 3.4.0 及以上</li>
      <li>现代浏览器（不支持 Internet Explorer）</li>
    </ul>

    <h2>安装组件库</h2>
    <p>本项目已发布至 npm，包名为 <code>@xfzh/ui</code>。</p>
    <pre><code>pnpm add @xfzh/ui</code></pre>
    <p>使用 npm：</p>
    <pre><code>npm install @xfzh/ui</code></pre>
    <p>使用 yarn：</p>
    <pre><code>yarn add @xfzh/ui</code></pre>

    <h2>依赖说明</h2>
    <p>
      设计变量、图标资源与滚动条样式均已打包在主包中，无需单独安装其他依赖。唯一的运行时依赖
      <code>qrcode</code> 会随安装自动引入，仅在调用二维码组件时加载。
    </p>

    <h2>在 monorepo 中使用</h2>
    <p>若在本仓库内开发，业务包可声明 workspace 依赖：</p>
    <pre><code>{
  "dependencies": {
    "@xfzh/ui": "workspace:*"
  }
}</code></pre>

    <p>安装完成后，请继续阅读 <router-link to="/guide/quickstart">快速开始</router-link>。</p>
  </article>
</template>
