import type { ComputedRef, InjectionKey } from 'vue'
import type { XfSize } from '../../composables/useConfig'

export type XfOptionValue = string | number | boolean

export interface XfCheckboxOption {
  label: string
  value: XfOptionValue
  disabled?: boolean
}

export interface XfCheckboxProps {
  modelValue?: boolean
  value?: XfOptionValue
  label?: string
  disabled?: boolean
  indeterminate?: boolean
  size?: XfSize
  name?: string
}

export interface XfCheckboxGroupProps {
  modelValue?: XfOptionValue[]
  options?: XfCheckboxOption[]
  disabled?: boolean
  size?: XfSize
  direction?: 'horizontal' | 'vertical'
  optionType?: 'default' | 'button'
  name?: string
}

export interface CheckboxGroupContext {
  name: ComputedRef<string | undefined>
  disabled: ComputedRef<boolean>
  size: ComputedRef<XfSize | undefined>
  optionType: ComputedRef<'default' | 'button'>
  has: (value: XfOptionValue) => boolean
  toggle: (value: XfOptionValue) => void
}

export const checkboxGroupKey: InjectionKey<CheckboxGroupContext> = Symbol('xf-checkbox-group')
