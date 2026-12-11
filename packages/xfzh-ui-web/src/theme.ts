import { computed, ref } from 'vue'
import { applyTheme, resolveTheme, type XfThemeMode } from '@xfzh/ui'

const KEY = 'xf-docs-theme'

function read(): XfThemeMode {
  if (typeof localStorage === 'undefined') return 'system'
  const saved = localStorage.getItem(KEY) as XfThemeMode | null
  return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
}

const theme = ref<XfThemeMode>(read())
const resolved = computed(() => resolveTheme(theme.value))

export function useDocTheme() {
  function setTheme(value: XfThemeMode) {
    theme.value = value
    if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, value)
    applyTheme(value)
  }

  function toggle() {
    setTheme(resolved.value === 'dark' ? 'light' : 'dark')
  }

  return { theme, resolved, setTheme, toggle }
}
