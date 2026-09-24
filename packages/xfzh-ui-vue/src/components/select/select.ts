import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'

export interface XfSelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

export interface XfSelectProps {
  modelValue?: string | number | Array<string | number> | null
  options?: XfSelectOption[]
  multiple?: boolean
  clearable?: boolean
  filterable?: boolean
  disabled?: boolean
  placeholder?: string
  size?: XfSize
  status?: XfFieldStatus
  maxTagCount?: number
  filterOption?: (query: string, option: XfSelectOption) => boolean
}
