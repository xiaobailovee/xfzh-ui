import { computed, inject, type ComputedRef, type InjectionKey, type Ref } from 'vue'

export type XSize = 'sm' | 'md' | 'lg'
export type XThemeMode = 'light' | 'dark' | 'system'

export interface XConfig {
  prefix: string
  theme: XThemeMode
  size: XSize
  zIndex: number
}

export const defaultConfig: XConfig = {
  prefix: 'x',
  theme: 'system',
  size: 'md',
  zIndex: 2000,
}

export const configKey: InjectionKey<Ref<XConfig> | ComputedRef<XConfig>> = Symbol('x-config')

export function useConfig() {
  const injected = inject(configKey, null)
  return computed(() => injected?.value ?? defaultConfig)
}
