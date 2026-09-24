import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'
import type { XfPickerType } from './datetime'

export interface XfDateShortcut {
  label: string
  value: Date | Date[] | (() => Date | Date[])
}

export interface XfDatePickerProps {
  modelValue?: Date | string | number | Array<Date | string | number> | null
  type?: XfPickerType
  format?: string
  valueFormat?: string
  placeholder?: string
  startPlaceholder?: string
  endPlaceholder?: string
  rangeSeparator?: string
  clearable?: boolean
  disabled?: boolean
  readonly?: boolean
  editable?: boolean
  size?: XfSize
  status?: XfFieldStatus
  disabledDate?: (date: Date) => boolean
  shortcuts?: XfDateShortcut[]
  showTime?: boolean
  showToday?: boolean
  showNow?: boolean
  firstDayOfWeek?: number
  defaultValue?: Date | string | number | null
  unlinkPanels?: boolean
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  use12Hours?: boolean
  disabledHours?: () => number[]
  disabledMinutes?: (hour: number) => number[]
  disabledSeconds?: (hour: number, minute: number) => number[]
}
