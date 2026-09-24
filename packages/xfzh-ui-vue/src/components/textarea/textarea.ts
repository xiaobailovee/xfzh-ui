import type { XfFieldStatus } from '../form/form'

export interface XfTextareaAutosize {
  minRows?: number
  maxRows?: number
}

export interface XfTextareaProps {
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  rows?: number
  autosize?: boolean | XfTextareaAutosize
  maxlength?: number
  showWordLimit?: boolean
  resize?: 'none' | 'vertical' | 'both'
  status?: XfFieldStatus
  name?: string
  id?: string
}
