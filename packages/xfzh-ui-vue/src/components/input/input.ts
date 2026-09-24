import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'

export type XfInputType = 'text' | 'password' | 'search'

export interface XfInputProps {
  modelValue?: string | number
  type?: XfInputType
  size?: XfSize
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  maxlength?: number
  showWordLimit?: boolean
  prefixIcon?: string
  suffixIcon?: string
  status?: XfFieldStatus
  name?: string
  id?: string
  autocomplete?: string
}
