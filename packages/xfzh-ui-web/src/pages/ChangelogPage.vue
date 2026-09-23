<template>
  <article class="doc-prose doc-changelog">
    <h1>更新日志</h1>
    <xf-timeline>
      <xf-timeline-item time="2026-09-23" hollow>
        <template #title>
          <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.2.1">0.2.1</span>
          <span class="doc-changelog__kind">日常更新</span>
        </template>
        <ul>
          <li>Modal：在当前页面上打开内容层。底部按钮可按确定、取消或 actions 配置，也可整段替换；支持遮罩、键盘、滚动锁定、拖拽、全屏与关闭前回调</li>
        </ul>
      </xf-timeline-item>
      <xf-timeline-item time="2026-09-22">
        <template #title>
          <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.2.0">0.2.0</span>
          <span class="doc-changelog__kind">阶段更新</span>
        </template>
        <ul>
          <li>Grid：24 栏 Row / Col，支持间距、对齐、偏移、响应式断点、嵌套、Flex 填充、排序推移与自定义栏数</li>
          <li>Layout：页头、侧栏、内容与页脚，支持自动方向、折叠、响应式断点、覆盖式侧栏与吸顶；侧栏可直接放入菜单，收起后只显示图标</li>
          <li>Menu：内嵌、垂直、水平三种模式，支持子菜单、分组、手风琴、折叠浮层与数据驱动。菜单栏背景、子菜单背景、文字、悬停与选中色可单独配置</li>
          <li>Navbar：顶部品牌、导航与操作区，可嵌入水平菜单或放入页头</li>
          <li>Breadcrumb：层级路径，支持分隔符、图标、链接、下拉子项与溢出折叠</li>
          <li>Tabs：线型、卡片、描边卡片、分段，支持四向位置、可编辑、拉伸、额外操作、指示条与溢出滚动</li>
        </ul>
      </xf-timeline-item>
      <xf-timeline-item time="2026-09-21" hollow>
        <template #title>
          <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.1.2">0.1.2</span>
          <span class="doc-changelog__kind">日常更新</span>
        </template>
        <ul>
          <li>Switch：布尔切换，支持尺寸、禁用、加载与自定义开/关颜色</li>
          <li>Slider：在数值区间内拖选，支持步进、间断点、范围、竖向、刻度、提示格式化与尺寸</li>
          <li>文档示例按可配效果分块展示。已能并排看全的变体不再加开关；连续数值用滑块调节；颜色提供预设与色盘。API 补齐事件与插槽</li>
        </ul>
      </xf-timeline-item>
      <xf-timeline-item time="2026-09-15" hollow>
        <template #title>
          <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.1.1">0.1.1</span>
          <span class="doc-changelog__kind">日常更新</span>
        </template>
        <ul>
          <li>ThemeToggle：亮暗切换，支持圆形扩散、四向与四角对角擦除、栅格、风车、双开门、菱形、矩形、十字展开、百叶窗、扇形、四角扩散、旋涡与淡入。文档站右上角使用点击处扩散</li>
        </ul>
      </xf-timeline-item>
      <xf-timeline-item time="2026-09-15">
        <template #title>
          <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.1.0">0.1.0</span>
          <span class="doc-changelog__kind">阶段更新</span>
        </template>
        <ul>
          <li>Table：排序、筛选、固定表头与列、展开行、树形、虚拟滚动、合计、分页、表头分组与单元格合并。工具栏、列设置、刷新与全屏为增量能力</li>
          <li>Pagination：默认每页 10 条，档位 [10, 20, 50, 100] 可配置。Table 内置分页复用该组件</li>
          <li>组件前缀定为 <code>xf</code>：标签 <code>xf-button</code>、组件名 <code>XfButton</code>、类名 <code>.xf-button</code></li>
          <li>按需自动导入：<code>xfzh-ui-vue/resolver</code> 配合 unplugin-vue-components / unplugin-auto-import</li>
        </ul>
      </xf-timeline-item>
      <xf-timeline-item time="2026-09-15" hollow>
        <template #title>
          <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.0.2">0.0.2</span>
          <span class="doc-changelog__kind">日常更新</span>
        </template>
        <ul>
          <li>BackTop：滚动超过设定高度后显示，点击返回顶部</li>
          <li>Tooltip：悬停或聚焦时的轻量说明</li>
          <li>整理示例站的版式与文案</li>
        </ul>
      </xf-timeline-item>
      <xf-timeline-item time="2026-09-15">
        <template #title>
          <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.0.1">0.0.1</span>
          <span class="doc-changelog__kind">初始版本</span>
        </template>
        <ul>
          <li>初始化 pnpm monorepo：theme、icons、vue、web</li>
          <li>亮色与暗色两套主题</li>
          <li>ConfigProvider、Button、Icon、Link、Typography、Divider、Space、Alert、Message</li>
          <li>Link：类型、下划线、自定义颜色与悬停色、尺寸、图标与禁用</li>
          <li>文档站挂载组件目录，未实现项标记为规划中</li>
        </ul>
      </xf-timeline-item>
    </xf-timeline>
  </article>
</template>

<style scoped>
.doc-changelog__ver {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}

.doc-changelog__kind {
  margin-left: 8px;
  color: var(--xf-color-text-tertiary);
  font-size: var(--xf-font-size-s);
  font-weight: 400;
}

.doc-changelog :deep(ul) {
  margin: 8px 0 0;
  padding-left: 1.2em;
}

.doc-changelog :deep(li + li) {
  margin-top: 4px;
}
</style>
