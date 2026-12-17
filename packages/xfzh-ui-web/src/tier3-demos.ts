import type { DemoEntry } from './demos'
import SortableBasic from './examples/sortable-list/Basic.vue'
import sortableBasicSrc from './examples/sortable-list/Basic.vue?raw'
import SortableHorizontal from './examples/sortable-list/Horizontal.vue'
import sortableHorizontalSrc from './examples/sortable-list/Horizontal.vue?raw'
import SortableDisabled from './examples/sortable-list/Disabled.vue'
import sortableDisabledSrc from './examples/sortable-list/Disabled.vue?raw'
import VirtualBasic from './examples/virtual-list/Basic.vue'
import virtualBasicSrc from './examples/virtual-list/Basic.vue?raw'
import VirtualCustom from './examples/virtual-list/Custom.vue'
import virtualCustomSrc from './examples/virtual-list/Custom.vue?raw'
import CropperBasic from './examples/image-cropper/Basic.vue'
import cropperBasicSrc from './examples/image-cropper/Basic.vue?raw'
import CropperRound from './examples/image-cropper/Round.vue'
import cropperRoundSrc from './examples/image-cropper/Round.vue?raw'
import KeyValueBasic from './examples/key-value-editor/Basic.vue'
import keyValueBasicSrc from './examples/key-value-editor/Basic.vue?raw'
import KeyValueLimited from './examples/key-value-editor/Limited.vue'
import keyValueLimitedSrc from './examples/key-value-editor/Limited.vue?raw'
import PageHeaderBasic from './examples/page-header/Basic.vue'
import pageHeaderBasicSrc from './examples/page-header/Basic.vue?raw'
import PageHeaderTabs from './examples/page-header/Tabs.vue'
import pageHeaderTabsSrc from './examples/page-header/Tabs.vue?raw'
import InfiniteBasic from './examples/infinite-scroll/Basic.vue'
import infiniteBasicSrc from './examples/infinite-scroll/Basic.vue?raw'
import InfiniteError from './examples/infinite-scroll/Error.vue'
import infiniteErrorSrc from './examples/infinite-scroll/Error.vue?raw'

export const tier3Demos: Record<string, DemoEntry[]> = {
  'sortable-list': [
    { title: '基础用法', component: SortableBasic, source: sortableBasicSrc },
    { title: '横向排列', component: SortableHorizontal, source: sortableHorizontalSrc },
    { title: '禁用项', component: SortableDisabled, source: sortableDisabledSrc },
  ],
  'virtual-list': [
    { title: '基础用法', component: VirtualBasic, source: virtualBasicSrc },
    { title: '自定义行', component: VirtualCustom, source: virtualCustomSrc },
  ],
  'image-cropper': [
    { title: '基础裁剪', component: CropperBasic, source: cropperBasicSrc },
    { title: '圆形头像', component: CropperRound, source: cropperRoundSrc },
  ],
  'key-value-editor': [
    { title: '基础用法', component: KeyValueBasic, source: keyValueBasicSrc },
    { title: '上限与重复键', component: KeyValueLimited, source: keyValueLimitedSrc },
  ],
  'page-header': [
    { title: '基础用法', component: PageHeaderBasic, source: pageHeaderBasicSrc },
    { title: '带标签页', component: PageHeaderTabs, source: pageHeaderTabsSrc },
  ],
  'infinite-scroll': [
    { title: '基础用法', component: InfiniteBasic, source: infiniteBasicSrc },
    { title: '加载失败重试', component: InfiniteError, source: infiniteErrorSrc },
  ],
}
