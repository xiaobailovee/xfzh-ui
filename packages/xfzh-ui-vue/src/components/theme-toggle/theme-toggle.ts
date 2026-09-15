import type { XfSize, XfThemeMode } from '../../composables/useConfig'
import type { XfThemeTransition } from '../../composables/theme-transition'

export interface XfThemeToggleProps {
  modelValue?: XfThemeMode
  /** 整页过渡方式。文档站默认点击处圆形扩散 */
  transition?: XfThemeTransition
  duration?: number
  size?: XfSize
  round?: boolean
  disabled?: boolean
}
