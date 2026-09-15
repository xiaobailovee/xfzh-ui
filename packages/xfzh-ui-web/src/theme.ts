import { computed, ref } from 'vue'
import { applyTheme, resolveTheme, type XThemeMode } from 'xfzh-ui-vue'

const KEY = 'xf-docs-theme'

function read(): XThemeMode {
  if (typeof localStorage === 'undefined') return 'system'
  const saved = localStorage.getItem(KEY) as XThemeMode | null
  return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
}

const theme = ref<XThemeMode>(read())
const resolved = computed(() => resolveTheme(theme.value))

export function useDocTheme() {
  function setTheme(value: XThemeMode) {
    theme.value = value
    localStorage.setItem(KEY, value)
    applyTheme(value)
  }

  function toggle() {
    setTheme(resolved.value === 'dark' ? 'light' : 'dark')
  }

  return { theme, resolved, setTheme, toggle }
}
