import type { XfSize } from '../../composables/useConfig'

export interface XfRateProps {
  modelValue?: number
  count?: number
  allowHalf?: boolean
  allowClear?: boolean
  disabled?: boolean
  size?: XfSize
  color?: string
  voidColor?: string
  texts?: string[]
  showText?: boolean
}
