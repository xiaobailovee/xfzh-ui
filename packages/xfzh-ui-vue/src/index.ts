import type { App, Plugin } from 'vue'
import { XConfigProvider } from './components/config-provider'
import { XButton } from './components/button'
import { XIcon } from './components/icon'
import { XLink } from './components/link'
import { XTitle, XText, XParagraph } from './components/typography'
import { XDivider } from './components/divider'
import { XSpace } from './components/space'
import { XAlert } from './components/alert'
import { XTooltip } from './components/tooltip'
import { XBackTop } from './components/back-top'
import { message } from './components/message'

import 'xfzh-theme/variables.css'
import 'xfzh-theme/scrollbar.css'
import './styles/index.scss'

const components = [
  XConfigProvider,
  XButton,
  XIcon,
  XLink,
  XTitle,
  XText,
  XParagraph,
  XDivider,
  XSpace,
  XAlert,
  XTooltip,
  XBackTop,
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
  XConfigProvider,
  XButton,
  XIcon,
  XLink,
  XTitle,
  XText,
  XParagraph,
  XDivider,
  XSpace,
  XAlert,
  XTooltip,
  XBackTop,
  message,
}

export default XfzhUI

export type { XConfig, XSize, XThemeMode } from './composables/useConfig'
export type { XButtonProps, XButtonType } from './components/button/button'
export type { XAlertType } from './components/alert/alert'
export type { XMessageOptions, XMessageType } from './components/message/message'
export type { XBackTopProps } from './components/back-top/back-top'
export { useConfig } from './composables/useConfig'
export { useNamespace } from './composables/useNamespace'
export { useZIndex } from './composables/useZIndex'
export { applyTheme, resolveTheme } from './composables/useTheme'
