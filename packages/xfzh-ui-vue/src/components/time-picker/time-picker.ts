import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'

export interface XfTimePickerProps {
  modelValue?: Date | string | number | Array<Date | string | number> | null
  format?: string
  valueFormat?: string
  placeholder?: string
  startPlaceholder?: string
  endPlaceholder?: string
  rangeSeparator?: string
  range?: boolean
  clearable?: boolean
  disabled?: boolean
  readonly?: boolean
  editable?: boolean
  size?: XfSize
  status?: XfFieldStatus
  use12Hours?: boolean
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  hideDisabled?: boolean
  showNow?: boolean
  disabledHours?: () => number[]
  disabledMinutes?: (hour: number) => number[]
  disabledSeconds?: (hour: number, minute: number) => number[]
}
