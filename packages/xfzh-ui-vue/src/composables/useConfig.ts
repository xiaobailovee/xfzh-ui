import { computed, inject, type ComputedRef, type InjectionKey, type Ref } from 'vue'

export type XfSize = 'sm' | 'md' | 'lg'
export type XfThemeMode = 'light' | 'dark' | 'system'

export interface XfConfig {
  prefix: string
  theme: XfThemeMode
  size: XfSize
  zIndex: number
}

export const defaultConfig: XfConfig = {
  prefix: 'xf',
  theme: 'system',
  size: 'md',
  zIndex: 2000,
}

export const configKey: InjectionKey<Ref<XfConfig> | ComputedRef<XfConfig>> = Symbol('xf-config')

export function useConfig() {
  const injected = inject(configKey, null)
  return computed(() => injected?.value ?? defaultConfig)
}
