<template>
  <article class="doc-prose">
    <h1>组件约定</h1>
    <h2>命名</h2>
    <ul>
      <li>组件前缀 <code>xf</code>：组件名 <code>Xf*</code>，标签 <code>xf-*</code>，BEM 类名 <code>.xf-block__el--mod</code>。</li>
      <li>CSS 变量同样使用 <code>--xf-*</code>。</li>
    </ul>
    <h2>尺寸</h2>
    <p>控件尺寸为 <code>sm</code> / <code>md</code> / <code>lg</code> 三档，未传入时跟随 <code>ConfigProvider</code>。</p>
    <h2>语义色</h2>
    <ul>
      <li>主色：<code>--xf-color-primary</code>（溪蓝）</li>
      <li>成功：<code>--xf-color-success</code>（浮萍）</li>
      <li>警告：<code>--xf-color-warning</code>（萱草）</li>
      <li>危险：<code>--xf-color-danger</code>（朱砂），仅用于危险操作，不用作默认按钮</li>
      <li>信息：<code>--xf-color-info</code>（花青）</li>
    </ul>
    <h2>目录</h2>
    <p>每个组件独立目录：<code>Button.vue</code>、<code>button.ts</code>、<code>button.scss</code>、<code>index.ts</code>。</p>
    <p>目录中的组件均已实现。语言包通过 <code>ConfigProvider</code> 的 <code>locale</code> 注入，默认中文。</p>
  </article>
</template>
