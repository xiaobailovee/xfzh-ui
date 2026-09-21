import type { XfSize } from '../../composables/useConfig'

export interface XfSwitchProps {
  modelValue?: boolean
  disabled?: boolean
  loading?: boolean
  size?: XfSize
  activeColor?: string
  inactiveColor?: string
}
