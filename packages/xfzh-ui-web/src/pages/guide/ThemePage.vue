<template>
  <article class="doc-prose">
    <h1>定制主题</h1>
    <p>
      颜色、圆角、间距、阴影与动效均以 <code>--xf-*</code> CSS 变量定义，随
      <code>@xfzh/ui/style.css</code> 一同发布。组件样式仅使用这些变量，不包含硬编码色值。
    </p>
    <h2>引入变量</h2>
    <p>完整引入或按需导入时，引入一次组件样式即可，主题变量已包含在该文件中：</p>
    <pre><code>import '@xfzh/ui/style.css'</code></pre>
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
      <router-link to="/components/config-provider">全局配置</router-link>
      页面。
    </p>
  </article>
</template>
