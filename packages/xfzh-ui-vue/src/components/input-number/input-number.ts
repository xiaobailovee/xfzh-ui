import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'

export interface XfInputNumberProps {
  modelValue?: number | null
  min?: number
  max?: number
  step?: number
  precision?: number
  stepStrictly?: boolean
  disabled?: boolean
  readonly?: boolean
  controls?: boolean
  size?: XfSize
  placeholder?: string
  status?: XfFieldStatus
  name?: string
  id?: string
}
