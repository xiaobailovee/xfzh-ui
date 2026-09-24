import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'

export interface XfTreeNode {
  label: string
  value: string | number
  disabled?: boolean
  children?: XfTreeNode[]
}

export interface XfTreeSelectProps {
  modelValue?: string | number | Array<string | number> | null
  data?: XfTreeNode[]
  multiple?: boolean
  checkStrictly?: boolean
  defaultExpandAll?: boolean
  filterable?: boolean
  clearable?: boolean
  disabled?: boolean
  placeholder?: string
  size?: XfSize
  status?: XfFieldStatus
}
