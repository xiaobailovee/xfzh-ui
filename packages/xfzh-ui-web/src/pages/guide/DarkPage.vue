<template>
  <article class="doc-prose">
    <h1>暗色模式</h1>
    <p>
      在 <code>html</code> 上设置 <code>data-theme="light"</code> 或 <code>data-theme="dark"</code>。
      <code>XConfigProvider</code> 的 <code>theme</code> 支持 <code>light</code>、<code>dark</code>、<code>system</code>。
    </p>
    <pre><code>&lt;x-config-provider theme="dark"&gt;
  &lt;App /&gt;
&lt;/x-config-provider&gt;</code></pre>
    <p>文档站右上角的主题按钮会切换该属性，组件颜色随变量一起变化。</p>
  </article>
</template>
