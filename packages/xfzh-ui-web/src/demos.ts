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
import BackTopBasic from './examples/backtop/Basic.vue'
import backTopBasicSrc from './examples/backtop/Basic.vue?raw'
import BackTopCustom from './examples/backtop/Custom.vue'
import backTopCustomSrc from './examples/backtop/Custom.vue?raw'

export interface DemoEntry {
  title: string
  component: Component
  source: string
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
  backtop: [
    { title: '基础用法', component: BackTopBasic, source: backTopBasicSrc },
    { title: '自定义内容', component: BackTopCustom, source: backTopCustomSrc },
  ],
}
