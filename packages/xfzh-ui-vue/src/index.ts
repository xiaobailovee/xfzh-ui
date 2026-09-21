import type { App, Plugin } from 'vue'
import { XfConfigProvider } from './components/config-provider'
import { XfButton } from './components/button'
import { XfIcon } from './components/icon'
import { XfLink } from './components/link'
import { XfSwitch } from './components/switch'
import { XfSlider } from './components/slider'
import { XfTitle, XfText, XfParagraph } from './components/typography'
import { XfDivider } from './components/divider'
import { XfSpace } from './components/space'
import { XfAlert } from './components/alert'
import { XfTooltip } from './components/tooltip'
import { XfBackTop } from './components/back-top'
import { XfThemeToggle } from './components/theme-toggle'
import { XfPagination } from './components/pagination'
import { XfTable } from './components/table'
import { message, XfMessage } from './components/message'

import 'xfzh-theme/variables.css'
import 'xfzh-theme/scrollbar.css'
import './styles/index.scss'

const components = [
  XfConfigProvider,
  XfButton,
  XfIcon,
  XfLink,
  XfTitle,
  XfText,
  XfParagraph,
  XfDivider,
  XfSpace,
  XfAlert,
  XfTooltip,
  XfBackTop,
  XfThemeToggle,
  XfPagination,
  XfTable,
  XfSwitch,
  XfSlider,
]

export const XfzhUI: Plugin = {
  install(app: App) {
    for (const component of components) {
      app.component(component.name!, component)
    }
    app.config.globalProperties.$message = message
  },
}

export {
  XfConfigProvider,
  XfButton,
  XfIcon,
  XfLink,
  XfTitle,
  XfText,
  XfParagraph,
  XfDivider,
  XfSpace,
  XfAlert,
  XfTooltip,
  XfBackTop,
  XfThemeToggle,
  XfPagination,
  XfTable,
  XfSwitch,
  XfSlider,
  message,
  XfMessage,
}

export default XfzhUI

export type { XfConfig, XfSize, XfThemeMode } from './composables/useConfig'
export type { XfButtonProps, XfButtonType } from './components/button/button'
export type { XfLinkProps, XfLinkUnderline } from './components/link/link'
export type { XfSwitchProps } from './components/switch/switch'
export type { XfSliderMarks, XfSliderProps, XfSliderValue } from './components/slider/slider'
export type { XfAlertType } from './components/alert/alert'
export type { XfMessageOptions, XfMessageType } from './components/message/message'
export type { XfBackTopProps } from './components/back-top/back-top'
export type { XfThemeToggleProps } from './components/theme-toggle/theme-toggle'
export type {
  XfThemeTransition,
  XfThemeTransitionMeta,
  XfThemeTransitionOptions,
} from './composables/theme-transition'
export type { XfPaginationProps } from './components/pagination/pagination'
export type {
  XfTableAction,
  XfTableAlign,
  XfTableColumn,
  XfTableFilterOption,
  XfTableKey,
  XfTablePagination,
  XfTableProps,
  XfTableRow,
  XfTableSortOrder,
  XfTableSortState,
} from './components/table/table'
export { useConfig } from './composables/useConfig'
export { useNamespace } from './composables/useNamespace'
export { useZIndex } from './composables/useZIndex'
export { applyTheme, resolveTheme } from './composables/useTheme'
export {
  XF_THEME_TRANSITION_META,
  XF_THEME_TRANSITIONS,
  currentTheme,
  oppositeTheme,
  themeTransitionKeyframes,
  transitionTheme,
} from './composables/theme-transition'
