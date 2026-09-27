import type { XfSize } from '../../composables/useConfig'

export type XfTagType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface XfTagProps {
  type?: XfTagType
  size?: XfSize
  closable?: boolean
  plain?: boolean
  round?: boolean
  disabled?: boolean
}
