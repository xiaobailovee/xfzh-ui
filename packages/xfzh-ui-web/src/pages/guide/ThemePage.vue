<template>
  <article class="doc-prose">
    <h1>主题与变量</h1>
    <p>
      颜色、圆角、间距、阴影均以 CSS 变量定义在 <code>xfzh-theme</code> 中。
      组件样式只消费变量，不硬编码色值。
    </p>
    <h2>主色</h2>
    <ul>
      <li>亮色 <code>--xf-color-primary: #2E8BA8</code></li>
      <li>暗色 <code>--xf-color-primary: #5EBFCF</code></li>
    </ul>
    <h2>覆盖变量</h2>
    <p>
      在页面中覆盖对应的 <code>--xf-*</code> 变量即可定制主题。完整变量表见
      <router-link to="/theme/tokens">设计变量</router-link>。
    </p>
  </article>
</template>
