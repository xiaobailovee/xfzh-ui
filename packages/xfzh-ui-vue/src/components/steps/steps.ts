import type { ComputedRef, InjectionKey } from 'vue'
import type { XfSize } from '../../composables/useConfig'

export type XfStepsDirection = 'horizontal' | 'vertical'
export type XfStepsStatus = 'wait' | 'process' | 'finish' | 'error'
export type XfStepStatus = XfStepsStatus

export interface XfStepData {
  title?: string
  description?: string
  icon?: string
  status?: XfStepStatus
  disabled?: boolean
}

export interface XfStepsProps {
  modelValue?: number
  current?: number
  direction?: XfStepsDirection
  status?: XfStepsStatus
  size?: XfSize
  simple?: boolean
  alignCenter?: boolean
  items?: XfStepData[]
}

export interface XfStepProps {
  title?: string
  description?: string
  icon?: string
  status?: XfStepStatus
  disabled?: boolean
}

export interface XfStepsContext {
  current: ComputedRef<number>
  status: ComputedRef<XfStepsStatus>
  direction: ComputedRef<XfStepsDirection>
  simple: ComputedRef<boolean>
  clickable: ComputedRef<boolean>
  register: () => number
  select: (index: number) => void
}

export const stepsContextKey: InjectionKey<XfStepsContext> = Symbol('xf-steps')

export function resolveStepStatus(
  index: number,
  current: number,
  itemStatus: XfStepStatus | undefined,
  processStatus: XfStepsStatus,
): XfStepStatus {
  if (itemStatus) return itemStatus
  if (index < current) return 'finish'
  if (index === current) return processStatus
  return 'wait'
}
