import type { XfSize } from '../../composables/useConfig'
import type { XfButtonType } from '../button/button'

export type XfLinkUnderline = boolean | 'hover'

export interface XfLinkProps {
  href?: string
  target?: string
  type?: XfButtonType
  underline?: XfLinkUnderline
  disabled?: boolean
  icon?: string
  color?: string
  hoverColor?: string
  size?: XfSize
}
