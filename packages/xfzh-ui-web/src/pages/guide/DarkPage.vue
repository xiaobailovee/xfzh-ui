<template>
  <article class="doc-prose">
    <h1>暗色模式</h1>
    <p>
      组件库内置亮色与暗色两套变量。切换主题时只需修改
      <code>data-theme</code>
      属性或
      <code>ConfigProvider</code>
      的
      <code>theme</code>，组件颜色会随 CSS 变量更新。
    </p>
    <h2>通过页面属性</h2>
    <p>
      在
      <code>html</code>
      上设置
      <code>data-theme="light"</code>
      或
      <code>data-theme="dark"</code>。未设置时使用亮色。
    </p>
    <h2>通过 ConfigProvider</h2>
    <p>
      <code>theme</code>
      支持
      <code>light</code>、<code>dark</code>
      与
      <code>system</code>。
      <code>system</code>
      跟随操作系统的颜色方案。
    </p>
    <pre><code>&lt;xf-config-provider theme="dark"&gt;
  &lt;App /&gt;
&lt;/xf-config-provider&gt;</code></pre>
    <h2>主题切换</h2>
    <p>
      使用
      <code>&lt;xf-theme-toggle&gt;</code>
      在亮色与暗色之间切换。可指定整页过渡效果，例如从点击处向外扩散：
    </p>
    <pre><code>&lt;xf-theme-toggle
  v-model="theme"
  transition="circle-click"
/&gt;</code></pre>
    <h2>说明</h2>
    <ul>
      <li>过渡作用于整页快照，组件无需单独接入动画。</li>
      <li>颜色变化依赖 <code>--xf-*</code> 或 <code>[data-theme]</code>。硬编码色值不会随主题切换。</li>
      <li>浏览器不支持视图过渡，或系统开启减少动效时，将直接切换、不播放过渡。</li>
      <li><code>canvas</code>、视频与 iframe 内部画面会整块替换。</li>
      <li>用户手动切换后写入 <code>light</code> 或 <code>dark</code>，不再保持 <code>system</code>。</li>
    </ul>
  </article>
</template>
