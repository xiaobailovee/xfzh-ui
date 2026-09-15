<template>
  <article class="doc-prose">
    <h1>暗色模式</h1>
    <p>
      在 <code>html</code> 上设置 <code>data-theme="light"</code> 或 <code>data-theme="dark"</code>。
      <code>XfConfigProvider</code> 的 <code>theme</code> 可取 <code>light</code> / <code>dark</code> / <code>system</code>。
    </p>
    <pre><code>&lt;xf-config-provider theme="dark"&gt;
  &lt;App /&gt;
&lt;/xf-config-provider&gt;</code></pre>
    <p>文档站右上角的日夜按钮就是在切换这一属性。点一下，整库颜色应一起走。</p>
  </article>
</template>
