import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'

export interface XfAutoCompleteOption {
  value: string
  label?: string
  disabled?: boolean
}

export interface XfAutoCompleteProps {
  modelValue?: string
  options?: Array<string | XfAutoCompleteOption>
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  size?: XfSize
  status?: XfFieldStatus
  filterOption?: (query: string, option: XfAutoCompleteOption) => boolean
}
