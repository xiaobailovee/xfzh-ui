import type { Component } from 'vue'
import ButtonBasic from './examples/button/Basic.vue'
import buttonBasicSrc from './examples/button/Basic.vue?raw'
import ButtonTypes from './examples/button/Types.vue'
import buttonTypesSrc from './examples/button/Types.vue?raw'
import ButtonSize from './examples/button/Size.vue'
import buttonSizeSrc from './examples/button/Size.vue?raw'
import ButtonState from './examples/button/State.vue'
import buttonStateSrc from './examples/button/State.vue?raw'
import IconBasic from './examples/icon/Basic.vue'
import iconBasicSrc from './examples/icon/Basic.vue?raw'
import LinkBasic from './examples/link/Basic.vue'
import linkBasicSrc from './examples/link/Basic.vue?raw'
import TypographyBasic from './examples/typography/Basic.vue'
import typographyBasicSrc from './examples/typography/Basic.vue?raw'
import DividerBasic from './examples/divider/Basic.vue'
import dividerBasicSrc from './examples/divider/Basic.vue?raw'
import SpaceBasic from './examples/space/Basic.vue'
import spaceBasicSrc from './examples/space/Basic.vue?raw'
import AlertBasic from './examples/alert/Basic.vue'
import alertBasicSrc from './examples/alert/Basic.vue?raw'
import TooltipBasic from './examples/tooltip/Basic.vue'
import tooltipBasicSrc from './examples/tooltip/Basic.vue?raw'
import MessageBasic from './examples/message/Basic.vue'
import messageBasicSrc from './examples/message/Basic.vue?raw'
import MessageClosable from './examples/message/Closable.vue'
import messageClosableSrc from './examples/message/Closable.vue?raw'
import MessageCustom from './examples/message/Custom.vue'
import messageCustomSrc from './examples/message/Custom.vue?raw'
import ConfigBasic from './examples/config-provider/Basic.vue'
import configBasicSrc from './examples/config-provider/Basic.vue?raw'
import ThemeToggleBasic from './examples/theme-toggle/Basic.vue'
import themeToggleBasicSrc from './examples/theme-toggle/Basic.vue?raw'
import ThemeToggleModes from './examples/theme-toggle/Modes.vue'
import themeToggleModesSrc from './examples/theme-toggle/Modes.vue?raw'
import ThemeToggleNotes from './examples/theme-toggle/Notes.vue'
import BackTopBasic from './examples/backtop/Basic.vue'
import backTopBasicSrc from './examples/backtop/Basic.vue?raw'
import BackTopCustom from './examples/backtop/Custom.vue'
import backTopCustomSrc from './examples/backtop/Custom.vue?raw'
import PaginationBasic from './examples/pagination/Basic.vue'
import paginationBasicSrc from './examples/pagination/Basic.vue?raw'
import PaginationSizes from './examples/pagination/Sizes.vue'
import paginationSizesSrc from './examples/pagination/Sizes.vue?raw'
import PaginationMore from './examples/pagination/More.vue'
import paginationMoreSrc from './examples/pagination/More.vue?raw'
import TableBasic from './examples/table/Basic.vue'
import tableBasicSrc from './examples/table/Basic.vue?raw'
import TableAlign from './examples/table/Align.vue'
import tableAlignSrc from './examples/table/Align.vue?raw'
import TableSelection from './examples/table/Selection.vue'
import tableSelectionSrc from './examples/table/Selection.vue?raw'
import TableBorder from './examples/table/Border.vue'
import tableBorderSrc from './examples/table/Border.vue?raw'
import TableSort from './examples/table/Sort.vue'
import tableSortSrc from './examples/table/Sort.vue?raw'
import TableFilter from './examples/table/Filter.vue'
import tableFilterSrc from './examples/table/Filter.vue?raw'
import TableFixed from './examples/table/Fixed.vue'
import tableFixedSrc from './examples/table/Fixed.vue?raw'
import TableExpand from './examples/table/Expand.vue'
import tableExpandSrc from './examples/table/Expand.vue?raw'
import TableTree from './examples/table/Tree.vue'
import tableTreeSrc from './examples/table/Tree.vue?raw'
import TableVirtual from './examples/table/Virtual.vue'
import tableVirtualSrc from './examples/table/Virtual.vue?raw'
import TableRadio from './examples/table/Radio.vue'
import tableRadioSrc from './examples/table/Radio.vue?raw'
import TableGroup from './examples/table/Group.vue'
import tableGroupSrc from './examples/table/Group.vue?raw'
import TableSpan from './examples/table/Span.vue'
import tableSpanSrc from './examples/table/Span.vue?raw'
import TableSummary from './examples/table/Summary.vue'
import tableSummarySrc from './examples/table/Summary.vue?raw'

export interface DemoEntry {
  title: string
  component: Component
  source: string
}

export const notes: Record<string, Component> = {
  'theme-toggle': ThemeToggleNotes,
}

export const demos: Record<string, DemoEntry[]> = {
  button: [
    { title: '基础用法', component: ButtonBasic, source: buttonBasicSrc },
    { title: '不同类型', component: ButtonTypes, source: buttonTypesSrc },
    { title: '不同尺寸', component: ButtonSize, source: buttonSizeSrc },
    { title: '图标、加载与禁用', component: ButtonState, source: buttonStateSrc },
  ],
  icon: [{ title: '图标列表', component: IconBasic, source: iconBasicSrc }],
  link: [{ title: '基础用法', component: LinkBasic, source: linkBasicSrc }],
  typography: [{ title: '基础用法', component: TypographyBasic, source: typographyBasicSrc }],
  divider: [{ title: '基础用法', component: DividerBasic, source: dividerBasicSrc }],
  space: [{ title: '基础用法', component: SpaceBasic, source: spaceBasicSrc }],
  alert: [{ title: '提示类型', component: AlertBasic, source: alertBasicSrc }],
  tooltip: [{ title: '不同位置', component: TooltipBasic, source: tooltipBasicSrc }],
  message: [
    { title: '基础用法', component: MessageBasic, source: messageBasicSrc },
    { title: '可关闭', component: MessageClosable, source: messageClosableSrc },
    { title: '自定义图标与颜色', component: MessageCustom, source: messageCustomSrc },
  ],
  'config-provider': [{ title: '全局尺寸', component: ConfigBasic, source: configBasicSrc }],
  'theme-toggle': [
    { title: '基础用法', component: ThemeToggleBasic, source: themeToggleBasicSrc },
    { title: '过渡模式', component: ThemeToggleModes, source: themeToggleModesSrc },
  ],
  backtop: [
    { title: '基础用法', component: BackTopBasic, source: backTopBasicSrc },
    { title: '自定义内容', component: BackTopCustom, source: backTopCustomSrc },
  ],
  pagination: [
    { title: '基础用法', component: PaginationBasic, source: paginationBasicSrc },
    { title: '每页条数档位', component: PaginationSizes, source: paginationSizesSrc },
    { title: '跳转与简洁', component: PaginationMore, source: paginationMoreSrc },
  ],
  table: [
    { title: '基础用法', component: TableBasic, source: tableBasicSrc },
    { title: '对齐方式', component: TableAlign, source: tableAlignSrc },
    { title: '勾选与固定操作列', component: TableSelection, source: tableSelectionSrc },
    { title: '单选', component: TableRadio, source: tableRadioSrc },
    { title: '边框与斑马纹', component: TableBorder, source: tableBorderSrc },
    { title: '排序', component: TableSort, source: tableSortSrc },
    { title: '筛选', component: TableFilter, source: tableFilterSrc },
    { title: '固定表头与列', component: TableFixed, source: tableFixedSrc },
    { title: '表头分组', component: TableGroup, source: tableGroupSrc },
    { title: '展开行', component: TableExpand, source: tableExpandSrc },
    { title: '树形数据', component: TableTree, source: tableTreeSrc },
    { title: '合并单元格', component: TableSpan, source: tableSpanSrc },
    { title: '虚拟滚动', component: TableVirtual, source: tableVirtualSrc },
    { title: '合计与分页', component: TableSummary, source: tableSummarySrc },
  ],
}
