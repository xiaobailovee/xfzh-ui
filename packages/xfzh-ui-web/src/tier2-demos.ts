import type { DemoEntry } from './demos'
import HeatmapBasic from './examples/calendar-heatmap/Basic.vue'
import heatmapBasicSrc from './examples/calendar-heatmap/Basic.vue?raw'
import HeatmapCustom from './examples/calendar-heatmap/Custom.vue'
import heatmapCustomSrc from './examples/calendar-heatmap/Custom.vue?raw'
import HeatmapWeekStart from './examples/calendar-heatmap/WeekStart.vue'
import heatmapWeekStartSrc from './examples/calendar-heatmap/WeekStart.vue?raw'
import JsonBasic from './examples/json-viewer/Basic.vue'
import jsonBasicSrc from './examples/json-viewer/Basic.vue?raw'
import JsonString from './examples/json-viewer/String.vue'
import jsonStringSrc from './examples/json-viewer/String.vue?raw'
import JsonCollapsed from './examples/json-viewer/Collapsed.vue'
import jsonCollapsedSrc from './examples/json-viewer/Collapsed.vue?raw'
import DiffBasic from './examples/diff-viewer/Basic.vue'
import diffBasicSrc from './examples/diff-viewer/Basic.vue?raw'
import DiffCode from './examples/diff-viewer/Code.vue'
import diffCodeSrc from './examples/diff-viewer/Code.vue?raw'
import DiffContext from './examples/diff-viewer/Context.vue'
import diffContextSrc from './examples/diff-viewer/Context.vue?raw'
import DiffOnlyChanges from './examples/diff-viewer/OnlyChanges.vue'
import diffOnlyChangesSrc from './examples/diff-viewer/OnlyChanges.vue?raw'
import StatisticTrend from './examples/statistic/Trend.vue'
import statisticTrendSrc from './examples/statistic/Trend.vue?raw'

export const tier2Demos: Record<string, DemoEntry[]> = {
  'calendar-heatmap': [
    { title: '基础用法', component: HeatmapBasic, source: heatmapBasicSrc },
    { title: '自定义配色与分级', component: HeatmapCustom, source: heatmapCustomSrc },
    { title: '周日起始', component: HeatmapWeekStart, source: heatmapWeekStartSrc },
  ],
  'json-viewer': [
    { title: '基础用法', component: JsonBasic, source: jsonBasicSrc },
    { title: '解析字符串', component: JsonString, source: jsonStringSrc },
    { title: '默认折叠', component: JsonCollapsed, source: jsonCollapsedSrc },
  ],
  'diff-viewer': [
    { title: '基础用法', component: DiffBasic, source: diffBasicSrc },
    { title: '代码高亮与行内差异', component: DiffCode, source: diffCodeSrc },
    { title: '折叠未变化内容', component: DiffContext, source: diffContextSrc },
    { title: '仅显示差异', component: DiffOnlyChanges, source: diffOnlyChangesSrc },
  ],
}

/** 追加到已有组件演示列表的额外示例 */
export const tier2ExtraDemos: Record<string, DemoEntry[]> = {
  statistic: [{ title: '趋势', component: StatisticTrend, source: statisticTrendSrc }],
}
