import type { XSize } from '../../composables/useConfig'

export type XButtonType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface XButtonProps {
  type?: XButtonType
  size?: XSize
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
