import type { XfSize } from '../../composables/useConfig'

export type XfSliderValue = number | [number, number]
export type XfSliderMarks = Record<number, string>

export interface XfSliderProps {
  modelValue?: XfSliderValue
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  range?: boolean
  vertical?: boolean
  height?: number | string
  showStops?: boolean
  showTooltip?: boolean
  formatTooltip?: (value: number) => string
  marks?: XfSliderMarks
  size?: XfSize
  placement?: 'top' | 'bottom' | 'left' | 'right'
}
