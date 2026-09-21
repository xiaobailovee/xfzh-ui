<template>
  <article class="doc-prose">
    <h1>更新日志</h1>
    <h2>0.1.0</h2>
    <ul>
      <li>初始化 pnpm monorepo：theme / icons / vue / web</li>
      <li>亮色 / 暗色双主题</li>
      <li>P0 组件：ConfigProvider、Button、Icon、Link、Typography、Divider、Space、Alert、Tooltip、Message、BackTop、ThemeToggle、Pagination、Table、Switch、Slider</li>
      <li>ThemeToggle：亮暗切换，支持圆形扩散、四向与四角对角擦除、栅格、风车、双开门、菱形/矩形/十字展开、百叶窗、扇形、四角扩散、旋涡与淡入；文档站右上角使用点击处扩散</li>
      <li>Link：类型、下划线策略、自定义颜色与悬停色、尺寸、图标与禁用</li>
      <li>文档示例按可配效果分块展示。已能并排看全的变体不再加开关；连续数值用滑块调节；颜色提供预设与色盘。API 补齐事件与插槽</li>
      <li>Switch：布尔切换，支持尺寸、禁用、加载与自定义开/关颜色</li>
      <li>Slider：在数值区间内拖选，支持步进、间断点、范围、竖向、刻度、提示格式化与尺寸</li>
      <li>Pagination：默认每页 10 条，档位 [10, 20, 50, 100] 可配置；Table 内置分页复用该组件</li>
      <li>Table：排序、筛选、固定表头/列、展开行、树形、虚拟滚动、合计、分页、表头分组与单元格合并；工具栏、列设置、刷新与全屏为增量能力</li>
      <li>组件前缀为 <code>xf</code>：标签 <code>xf-button</code>、组件名 <code>XfButton</code>、类名 <code>.xf-button</code></li>
      <li>按需自动导入：<code>xfzh-ui-vue/resolver</code> 配合 unplugin-vue-components / unplugin-auto-import</li>
      <li>文档站挂载完整组件目录，未实现项标记为规划中</li>
    </ul>
  </article>
</template>
