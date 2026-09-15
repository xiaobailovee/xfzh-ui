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
    <h2>主题切换按钮</h2>
    <p>
      使用 <code>&lt;xf-theme-toggle&gt;</code> 在亮色与暗色之间切换。文档站右上角使用
      <code>circle-click</code>，过渡从点击处向外扩散，覆盖整页（原生标签与组件库组件）。
      另有中心扩散、四向与四角对角擦除、栅格、风车、双开门、菱形 / 矩形 / 十字展开、百叶窗、扇形扫描、四角扩散与旋涡。
    </p>
    <pre><code>&lt;xf-theme-toggle
  v-model="theme"
  transition="circle-click"
/&gt;</code></pre>
    <h2>过渡注意点</h2>
    <ul>
      <li>过渡拍的是整份文档快照，不需要给每个组件单独接动画。</li>
      <li>颜色变化依赖 <code>--xf-*</code> 或 <code>[data-theme]</code>。硬编码色值不会换成另一套主题。</li>
      <li>浏览器不支持整页视图过渡，或系统开启「减少动效」时，直接切换、不播放过渡。</li>
      <li><code>canvas</code>、视频、iframe 内部画面会整块替换，不会逐像素过渡。</li>
      <li>点击后写入 <code>light</code> 或 <code>dark</code>，不再保持 <code>system</code>。</li>
    </ul>
  </article>
</template>
