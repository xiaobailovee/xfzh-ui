<template>
  <article class="doc-prose">
    <h1>定制主题</h1>
    <p>
      颜色、圆角、间距、阴影与动效均定义在 <code>@xfzh/theme</code> 的 CSS 变量中。
      组件样式只消费这些变量，不写死色值。
    </p>
    <h2>引入变量</h2>
    <p>完整引入或按需导入时，需先加载主题变量：</p>
    <pre><code>import '@xfzh/theme/variables.css'</code></pre>
    <h2>覆盖变量</h2>
    <p>在全局样式中覆盖对应的 <code>--xf-*</code> 变量即可调整主题。例如：</p>
    <pre><code>:root {
  --xf-color-primary: #2e8ba8;
  --xf-radius-m: 10px;
}</code></pre>
    <p>
      暗色模式请覆盖
      <code>[data-theme='dark']</code>
      下的同名变量。完整列表见
      <router-link to="/theme/tokens">设计变量</router-link>。
    </p>
    <h2>全局配置</h2>
    <p>
      组件尺寸、主题模式与语言可通过
      <code>XfConfigProvider</code>
      统一设置，详见
      <router-link to="/guide/dark">暗色模式</router-link>
      与
      <router-link to="/components/config-provider">全局配置</router-link>。
    </p>
  </article>
</template>
