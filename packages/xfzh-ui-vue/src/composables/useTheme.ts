import { ref } from 'vue'
import type { XfThemeMode } from './useConfig'

export const documentTheme = ref<'light' | 'dark'>('light')

let observer: MutationObserver | undefined

export function resolveTheme(theme: XfThemeMode): 'light' | 'dark' {
  if (theme !== 'system') return theme
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light'
}

export function syncDocumentTheme(): 'light' | 'dark' {
  if (typeof document === 'undefined') return documentTheme.value
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'dark' || attr === 'light') {
    documentTheme.value = attr
    return attr
  }
  const resolved = resolveTheme('system')
  documentTheme.value = resolved
  return resolved
}

export function watchDocumentTheme() {
  if (observer || typeof document === 'undefined' || typeof MutationObserver === 'undefined') return
  observer = new MutationObserver(() => {
    syncDocumentTheme()
  })
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
}

export function applyTheme(theme: XfThemeMode) {
  const resolved = resolveTheme(theme)
  documentTheme.value = resolved
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', resolved)
}
