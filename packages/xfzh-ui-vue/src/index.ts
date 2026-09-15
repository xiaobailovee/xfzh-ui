import type { App, Plugin } from 'vue'
import { XfConfigProvider } from './components/config-provider'
import { XfButton } from './components/button'
import { XfIcon } from './components/icon'
import { XfLink } from './components/link'
import { XfTitle, XfText, XfParagraph } from './components/typography'
import { XfDivider } from './components/divider'
import { XfSpace } from './components/space'
import { XfAlert } from './components/alert'
import { XfTooltip } from './components/tooltip'
import { message } from './components/message'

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
  message,
}

export default XfzhUI

export type { XfConfig, XfSize, XfThemeMode } from './composables/useConfig'
export type { XfButtonProps, XfButtonType } from './components/button/button'
export type { XfAlertType } from './components/alert/alert'
export type { XfMessageOptions, XfMessageType } from './components/message/message'
export { useConfig } from './composables/useConfig'
export { useNamespace } from './composables/useNamespace'
export { useZIndex } from './composables/useZIndex'
export { applyTheme, resolveTheme } from './composables/useTheme'
