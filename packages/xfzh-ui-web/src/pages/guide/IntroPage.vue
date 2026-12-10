<template>
  <article class="doc-prose">
    <h1>介绍</h1>
    <p>
      溪浮札痕 UI 是一套面向 Vue 3 的组件库，提供通用、布局、导航、数据录入、数据展示与反馈等常用组件。
      设计变量独立为 <code>@xfzh/theme</code>，线性图标独立为 <code>@xfzh/icons</code>，均可单独引用。
    </p>
    <h2>特性</h2>
    <ul>
      <li>基于 Vue 3 与 TypeScript。</li>
      <li>组件、类名与 CSS 变量统一使用 <code>xf</code> 前缀。</li>
      <li>内置亮色、暗色两套主题，可通过 <code>ConfigProvider</code> 或页面属性切换。</li>
      <li>支持完整引入、按需自动导入与手动按需引入。</li>
      <li>内置中文、英文语言包。</li>
    </ul>
    <h2>浏览器支持</h2>
    <p>支持现代浏览器。不兼容 Internet Explorer。</p>
    <h2>下一步</h2>
    <p>
      先阅读
      <router-link to="/guide/install">安装</router-link>
      与
      <router-link to="/guide/quickstart">快速开始</router-link>。
      主题定制见
      <router-link to="/guide/theme">定制主题</router-link>。
    </p>
  </article>
</template>
