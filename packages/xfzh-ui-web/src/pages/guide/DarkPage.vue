<template>
  <article class="doc-prose">
    <h1>暗色模式</h1>
    <p>
      溪浮札痕 UI 第一期即提供亮色与暗色两套变量。切换主题只改
      <code>data-theme</code> 或 <code>XfConfigProvider</code> 的
      <code>theme</code>，组件颜色随 CSS 变量变化。
    </p>
    <h2>页面主题</h2>
    <p>
      在 <code>html</code> 上设置 <code>data-theme="light"</code> 或
      <code>data-theme="dark"</code>。未设置时使用亮色变量。
    </p>
    <h2>组件主题</h2>
    <p>
      <code>XfConfigProvider</code> 的 <code>theme</code> 支持
      <code>light</code>、<code>dark</code>、<code>system</code>。
      <code>system</code> 跟随操作系统的颜色方案。
    </p>
    <pre><code>&lt;xf-config-provider theme="dark"&gt;
  &lt;App /&gt;
&lt;/xf-config-provider&gt;</code></pre>
    <h2>文档站</h2>
    <p>文档站右上角的主题按钮会切换该属性，组件颜色随变量一起变化。</p>
  </article>
</template>
