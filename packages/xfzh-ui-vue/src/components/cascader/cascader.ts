import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'

export interface XfCascaderOption {
  label: string
  value: string | number
  disabled?: boolean
  children?: XfCascaderOption[]
}

export interface XfCascaderProps {
  modelValue?: Array<string | number>
  options?: XfCascaderOption[]
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  changeOnSelect?: boolean
  showAllLevels?: boolean
  separator?: string
  filterable?: boolean
  size?: XfSize
  status?: XfFieldStatus
}
