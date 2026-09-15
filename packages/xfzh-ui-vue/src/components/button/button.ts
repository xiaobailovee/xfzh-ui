import type { XfSize } from '../../composables/useConfig'

export type XfButtonType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface XfButtonProps {
  type?: XfButtonType
  size?: XfSize
  nativeType?: 'button' | 'submit' | 'reset'
  plain?: boolean
  text?: boolean
  dashed?: boolean
  disabled?: boolean
  loading?: boolean
  block?: boolean
  round?: boolean
  circle?: boolean
  icon?: string
}
