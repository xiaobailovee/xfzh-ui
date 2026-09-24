import type { XfFieldStatus } from '../form/form'

export interface XfMentionOption {
  value: string
  label?: string
  disabled?: boolean
}

export interface XfMentionsProps {
  modelValue?: string
  options?: XfMentionOption[]
  prefix?: string | string[]
  split?: string
  rows?: number
  placeholder?: string
  disabled?: boolean
  status?: XfFieldStatus
  filterOption?: (query: string, option: XfMentionOption) => boolean
}
