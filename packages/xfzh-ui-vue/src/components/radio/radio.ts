import type { ComputedRef, InjectionKey } from 'vue'
import type { XfSize } from '../../composables/useConfig'
import type { XfOptionValue } from '../checkbox/checkbox'

export interface XfRadioOption {
  label: string
  value: XfOptionValue
  disabled?: boolean
}

export interface XfRadioProps {
  modelValue?: XfOptionValue
  value?: XfOptionValue
  label?: string
  disabled?: boolean
  size?: XfSize
  name?: string
}

export interface XfRadioGroupProps {
  modelValue?: XfOptionValue
  options?: XfRadioOption[]
  disabled?: boolean
  size?: XfSize
  direction?: 'horizontal' | 'vertical'
  optionType?: 'default' | 'button'
  name?: string
}

export interface RadioGroupContext {
  name: ComputedRef<string | undefined>
  disabled: ComputedRef<boolean>
  size: ComputedRef<XfSize | undefined>
  optionType: ComputedRef<'default' | 'button'>
  modelValue: ComputedRef<XfOptionValue | undefined>
  select: (value: XfOptionValue) => void
}

export const radioGroupKey: InjectionKey<RadioGroupContext> = Symbol('xf-radio-group')
