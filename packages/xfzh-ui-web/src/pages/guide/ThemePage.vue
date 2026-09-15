<template>
  <article class="doc-prose">
    <h1>主题与变量</h1>
    <p>
      所有颜色、圆角、间距、阴影都是 CSS 变量，定义在 <code>xfzh-theme</code>。组件 SCSS 只消费变量，不写死色值。
      以后若要换一滴更深的溪蓝，改 token 即可。
    </p>
    <p>完整变量表见 <router-link to="/theme/tokens">设计变量</router-link>。</p>
    <p>主色：</p>
    <ul>
      <li>Light <code>--xf-color-primary: #2E8BA8</code></li>
      <li>Dark <code>--xf-color-primary: #5EBFCF</code></li>
    </ul>
  </article>
</template>
