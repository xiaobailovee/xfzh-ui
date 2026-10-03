import type { ComputedRef, InjectionKey } from 'vue'
import type { XfSize } from '../../composables/useConfig'

export type XfSegmentedValue = string | number

export interface XfSegmentedOption {
  value: XfSegmentedValue
  label?: string
  icon?: string
  disabled?: boolean
}

export type XfSegmentedShape = 'round' | 'rect'

export interface XfSegmentedProps {
  modelValue?: XfSegmentedValue
  options?: Array<XfSegmentedValue | XfSegmentedOption>
  size?: XfSize
  block?: boolean
  disabled?: boolean
  shape?: XfSegmentedShape
}

export interface XfSegmentedContext {
  value: ComputedRef<XfSegmentedValue | undefined>
  disabled: ComputedRef<boolean>
  size: ComputedRef<XfSize>
  select: (value: XfSegmentedValue) => void
}

export const segmentedContextKey: InjectionKey<XfSegmentedContext> = Symbol('xf-segmented')

export function normalizeOption(option: XfSegmentedValue | XfSegmentedOption): XfSegmentedOption {
  if (typeof option === 'object' && option != null) {
    return {
      value: option.value,
      label: option.label ?? String(option.value),
      icon: option.icon,
      disabled: Boolean(option.disabled),
    }
  }
  return { value: option, label: String(option) }
}
