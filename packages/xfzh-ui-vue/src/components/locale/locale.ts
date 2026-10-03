import { computed, inject, type ComputedRef, type InjectionKey, type Ref } from 'vue'
import { en } from './lang/en'
import { zhCN, type XfLocale } from './lang/zh-CN'

export type XfLocaleName = 'zh-CN' | 'en'

export const localePackages: Record<XfLocaleName, XfLocale> = {
  'zh-CN': zhCN,
  en,
}

export const localeKey: InjectionKey<Ref<XfLocale> | ComputedRef<XfLocale>> = Symbol('xf-locale')

export function resolveLocale(locale?: XfLocaleName | XfLocale): XfLocale {
  if (!locale) return zhCN
  if (typeof locale === 'string') return localePackages[locale] ?? zhCN
  return locale
}

export function interpolate(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''))
}

export function useLocale() {
  const injected = inject(localeKey, null)
  const locale = computed(() => injected?.value ?? zhCN)
  function t(path: string, vars?: Record<string, string | number>) {
    const parts = path.split('.')
    let current: unknown = locale.value
    for (const part of parts) {
      if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
        current = (current as Record<string, unknown>)[part]
      } else {
        return path
      }
    }
    if (typeof current !== 'string') return path
    return vars ? interpolate(current, vars) : current
  }
  return { locale, t }
}

export type { XfLocale }
export { en, zhCN }
