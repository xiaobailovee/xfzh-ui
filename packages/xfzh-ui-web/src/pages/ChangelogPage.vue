<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { refreshDocToc } from '../outline'

// 正式版本为默认面板：进入页面先看到已发布的记录。
const active = ref('release')

// Panels are destroyed on hide, so the section list changes without a navigation.
// Tell DocToc to re-collect once the new panel has rendered.
async function onTabChange() {
  await nextTick()
  refreshDocToc()
}
</script>

<template>
  <article class="doc-prose doc-changelog">
    <h1>更新日志</h1>

    <xf-tabs v-model="active" type="line" destroy-on-hide @tab-change="onTabChange">
      <xf-tab-pane name="release" label="正式版本">
        <xf-timeline>
          <xf-timeline-item time="2026-12-17">
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="1.2.0">1.2.0</span>
              <xf-tag type="success" size="sm" round>新增组件</xf-tag>
            </template>
            <ul>
              <li>新增 <code>XfCodeBlock</code> 代码块、<code>XfMarkdownViewer</code> Markdown 渲染、<code>XfLogViewer</code> 日志查看</li>
              <li>新增 <code>XfChat</code>、<code>XfChatMessage</code>、<code>XfChatInput</code> 对话组件，支持流式光标与停止生成</li>
              <li>新增 <code>XfQueryFilter</code> 查询筛选与 <code>XfProTable</code> 高级表格，整合筛选、请求与分页</li>
              <li>新增 <code>XfCalendarHeatmap</code> 日历热力图、<code>XfJsonViewer</code> JSON 查看器、<code>XfDiffViewer</code> 差异对比</li>
              <li>新增 <code>XfSortableList</code> 拖拽排序、<code>XfVirtualList</code> 虚拟列表、<code>XfImageCropper</code> 图片裁剪</li>
              <li>新增 <code>XfKeyValueEditor</code> 键值对编辑、<code>XfPageHeader</code> 页头、<code>XfInfiniteScroll</code> 滚动加载</li>
              <li>统计数值组件新增 <code>trend</code> 与 <code>trendText</code> 趋势展示</li>
              <li>代码块与 Markdown 语言标识统一为小写并按语言区分彩色角标</li>
              <li>日志查看器支持以对象数组传入日志，直接指定每条日志的时间与级别</li>
              <li>组件文档为每个示例补充用途说明，并新增「何时使用」场景指南</li>
              <li>拖拽排序列表优化拖拽体验：整卡浮起跟随、实时重排与过渡动画，光标改为移动标识</li>
              <li>日历组件调整日期格子高度与文档示例尺寸，更贴近常规日历比例</li>
              <li>修复评分组件星标填充层与底色层错位导致的重影问题</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-12-16" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="1.1.1">1.1.1</span>
              <xf-tag type="success" size="sm" round>新增组件</xf-tag>
            </template>
            <ul>
              <li>新增瀑布流组件 <code>XfMasonry</code>，支持响应式列数、间距与卡片自适应高度</li>
              <li>新增悬浮按钮 <code>XfFloatButton</code> 与悬浮按钮组 <code>XfFloatButtonGroup</code>，支持徽标、提示气泡与展开收起</li>
              <li>修复徽标组件在无内容时显示空红点的问题</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-12-11" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="1.1.0">1.1.0</span>
              <xf-tag type="info" size="sm" round>功能更新</xf-tag>
            </template>
            <ul>
              <li>树形控件新增复选框与父子联动、多选、连接线与图标、拖拽排序、异步加载、搜索过滤、虚拟滚动与自定义插槽</li>
              <li>树形控件新增 <code>checkStrictly</code>、<code>blockNode</code> 等属性，展开与选中状态支持受控</li>
              <li>修复树形控件再次点击已选节点无法取消选中的问题</li>
              <li>修复消息提示离场时列表塌陷、留下空白的问题，并优化进出场过渡</li>
              <li>修复分段控制器滑块重复叠加内边距导致位置偏下的问题</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-12-10" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="1.0.1">1.0.1</span>
              <xf-tag type="warning" size="sm" round>问题修复</xf-tag>
            </template>
            <ul>
              <li>修复按需自动导入的解析器注入了不存在的主题包，导致构建报错的问题</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-12-10" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="1.0.0">1.0.0</span>
              <xf-tag type="success" size="sm" round>正式发布</xf-tag>
            </template>
            <ul>
              <li>组件库发布至 npm，包名为 <code>@xfzh/ui</code></li>
              <li>图标与设计变量内联至主包，安装单个包即可使用</li>
              <li>导出入口调整为 <code>dist</code></li>
            </ul>
          </xf-timeline-item>
        </xf-timeline>
      </xf-tab-pane>

      <xf-tab-pane name="development" label="开发阶段">
        <xf-timeline>
          <xf-timeline-item time="2026-10-09">
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.4.2">0.4.2</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增二维码组件</li>
              <li>新增验证码输入组件</li>
              <li>新增标签输入框组件</li>
              <li>新增命令式确认</li>
              <li>文档站支持 Playground</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-10-03" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.4.1">0.4.1</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增二维码组件</li>
              <li>新增验证码组件</li>
              <li>新增标签输入组件</li>
              <li>新增命令式确认</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-10-03">
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.4.0">0.4.0</span>
              <xf-tag type="primary" size="sm" round>阶段更新</xf-tag>
            </template>
            <ul>
              <li>新增步骤条组件</li>
              <li>新增下拉菜单组件</li>
              <li>新增锚点组件</li>
              <li>新增国际化与语言包，ConfigProvider 可切换中文或英文</li>
              <li>新增遮罩层组件</li>
              <li>目录中的规划项全部落地</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-10-03" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.14">0.3.14</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增统计数值组件</li>
              <li>新增水印组件</li>
              <li>新增分段控制器组件</li>
              <li>新增描述列表组件</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-10-03" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.13">0.3.13</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增弹性布局组件</li>
              <li>新增分割面板组件</li>
              <li>新增固钉组件</li>
              <li>新增滚动条组件</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-30" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.12">0.3.12</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增进度条组件</li>
              <li>新增结果组件</li>
              <li>新增加载组件</li>
              <li>新增漫游式引导组件</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-30" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.11">0.3.11</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增列表组件</li>
              <li>新增树形控件组件</li>
              <li>新增骨架屏组件</li>
              <li>新增走马灯组件</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-30" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.10">0.3.10</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增抽屉组件</li>
              <li>新增通知组件</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.9">0.3.9</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增空状态组件</li>
              <li>新增折叠面板组件</li>
              <li>新增气泡卡片组件</li>
              <li>新增气泡确认组件</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.8">0.3.8</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>Badge：角标可拖动，拉离原位后松手即已读，拖动时有黏性拉伸与回弹</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.7">0.3.7</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增标签组件</li>
              <li>新增徽标组件</li>
              <li>新增卡片组件</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.6">0.3.6</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>新增头像组件</li>
              <li>新增图片组件</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.5">0.3.5</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>Calendar：日期居中。保留上一年、上一月、下一月、下一年，也可点顶部年月直接选择，点面板外关闭。离开今天后可返回。选中、当天和外观可配置</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.4">0.3.4</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>Calendar：可按导入的日期标注休假和调休，组件不会请求外网</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.3">0.3.3</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>Calendar：可在日期下标出二十四节气、传统节日、法定节日与纪念日</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.2">0.3.2</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>Calendar：按月或按年展示日期，可自定义单元格并限制可选范围</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.1">0.3.1</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>DatePicker：选择日期、周、月、季度、年或范围，可带时间与快捷项</li>
              <li>TimePicker：选择时刻或时间范围，支持步进、十二小时与禁用时刻</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-24">
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.3.0">0.3.0</span>
              <xf-tag type="primary" size="sm" round>阶段更新</xf-tag>
            </template>
            <ul>
              <li>Form：对齐、栅格与行内布局，校验规则、动态项、反馈与提交。星号位置、标签后缀、状态图标和行内错误可配置</li>
              <li>Input：单行文本，支持清空、密码、字数与前后缀</li>
              <li>InputNumber：按步长增减数字，支持精度与上下限</li>
              <li>Textarea：多行文本，支持自适应高度与字数统计</li>
              <li>Select：下拉选择单值或多值，支持搜索与清空</li>
              <li>Checkbox：多选，支持成组、半选与按钮样式</li>
              <li>Radio：互斥选项，支持成组与按钮样式</li>
              <li>Upload：点击或拖拽选择文件，支持列表、数量限制与自定义请求</li>
              <li>Rate：星级评价，支持半星、清空与辅助文案</li>
              <li>ColorPicker：拾取颜色，支持透明度与预设色</li>
              <li>Cascader：多级选项联动，支持任选一级与搜索</li>
              <li>TreeSelect：在树形数据中单选或多选</li>
              <li>AutoComplete：输入时给出可筛选的建议</li>
              <li>Transfer：在两栏之间移动条目，支持搜索</li>
              <li>Mentions：输入触发符后从列表中插入提及</li>
              <li>Button、Switch、Slider 接入表单的禁用与尺寸</li>
              <li>Modal：主体可放入表单或表格</li>
              <li>下拉子项之间增加间距，避免选项紧贴</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-23" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.2.1">0.2.1</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>Modal：在当前页面上打开内容层。底部按钮可按确定、取消或 actions 配置，也可整段替换；支持遮罩、键盘、滚动锁定、拖拽、全屏与关闭前回调</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-22">
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.2.0">0.2.0</span>
              <xf-tag type="primary" size="sm" round>阶段更新</xf-tag>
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
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>Switch：布尔切换，支持尺寸、禁用、加载与自定义开/关颜色</li>
              <li>Slider：在数值区间内拖选，支持步进、间断点、范围、竖向、刻度、提示格式化与尺寸</li>
              <li>文档示例按可配置项分块展示；连续数值使用滑块调节，颜色提供预设色板与取色器；API 表格补齐事件与插槽</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-15" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.1.1">0.1.1</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
            </template>
            <ul>
              <li>ThemeToggle：亮暗切换，支持圆形扩散、四向与四角对角擦除、栅格、风车、双开门、菱形、矩形、十字展开、百叶窗、扇形、四角扩散、旋涡与淡入。文档站右上角使用点击处扩散</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-15">
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.1.0">0.1.0</span>
              <xf-tag type="primary" size="sm" round>阶段更新</xf-tag>
            </template>
            <ul>
              <li>Table：排序、筛选、固定表头与列、展开行、树形、虚拟滚动、合计、分页、表头分组与单元格合并。工具栏、列设置、刷新与全屏为增量能力</li>
              <li>Pagination：默认每页 10 条，档位 [10, 20, 50, 100] 可配置。Table 内置分页复用该组件</li>
              <li>组件前缀定为 <code>xf</code>：标签 <code>xf-button</code>、组件名 <code>XfButton</code>、类名 <code>.xf-button</code></li>
              <li>按需自动导入：<code>@xfzh/ui/resolver</code> 配合 unplugin-vue-components / unplugin-auto-import</li>
            </ul>
          </xf-timeline-item>
          <xf-timeline-item time="2026-09-15" hollow>
            <template #title>
              <span class="doc-changelog__ver" data-doc-toc data-toc-title="0.0.2">0.0.2</span>
              <xf-tag size="sm" round>日常更新</xf-tag>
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
              <xf-tag type="info" size="sm" round>初始版本</xf-tag>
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
      </xf-tab-pane>
    </xf-tabs>
  </article>
</template>

<style scoped>
.doc-changelog__ver {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}

/* Keep the version and its status tag on one baseline. */
.doc-changelog :deep(.xf-timeline__title) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.doc-changelog :deep(.xf-tag) {
  font-weight: 400;
}

.doc-changelog :deep(.xf-tabs) {
  margin-top: 20px;
}

.doc-changelog :deep(ul) {
  margin: 8px 0 0;
  padding-left: 1.2em;
}

.doc-changelog :deep(li + li) {
  margin-top: 4px;
}
</style>
