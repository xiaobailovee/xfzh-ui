import type { ComputedRef, InjectionKey } from 'vue'
import type { XfSize } from '../../composables/useConfig'

export type XfTabsType = 'line' | 'card' | 'border-card' | 'segment'
export type XfTabPosition = 'top' | 'right' | 'bottom' | 'left'
export type XfTabsEditAction = 'add' | 'remove'

export interface XfTabItemData {
  name: string
  label?: string
  icon?: string
  disabled?: boolean
  closable?: boolean
  lazy?: boolean
  content?: string
}

export interface XfTabPaneProps {
  name: string
  label?: string
  icon?: string
  disabled?: boolean
  closable?: boolean
  lazy?: boolean
  forceRender?: boolean
}

export interface XfTabsProps {
  modelValue?: string
  type?: XfTabsType
  tabPosition?: XfTabPosition
  closable?: boolean
  addable?: boolean
  editable?: boolean
  hideAdd?: boolean
  stretch?: boolean
  size?: XfSize
  gutter?: number
  centered?: boolean
  animated?: boolean
  destroyOnHide?: boolean
  lazy?: boolean
  beforeLeave?: (active: string, previous: string) => boolean | Promise<boolean>
  items?: XfTabItemData[]
}

export interface XfTabPaneState {
  id: string
  name: ComputedRef<string>
  label: ComputedRef<string>
  icon: ComputedRef<string | undefined>
  disabled: ComputedRef<boolean>
  closable: ComputedRef<boolean | undefined>
  lazy: ComputedRef<boolean>
  forceRender: ComputedRef<boolean>
}

export interface XfTabsContext {
  active: ComputedRef<string>
  animated: ComputedRef<boolean>
  destroyOnHide: ComputedRef<boolean>
  lazy: ComputedRef<boolean>
  register: (pane: XfTabPaneState) => void
  unregister: (id: string) => void
}

export const tabsContextKey: InjectionKey<XfTabsContext> = Symbol('xf-tabs')

export function tabId(name: string) {
  return `xf-tab-${name}`
}

export function panelId(name: string) {
  return `xf-tabpanel-${name}`
}

export function pickNextName(names: string[], current: string) {
  const index = names.indexOf(current)
  if (index < 0) return names[0] ?? ''
  return names[index + 1] ?? names[index - 1] ?? ''
}

export function enabledNames(items: { name: string; disabled?: boolean }[]) {
  return items.filter((item) => !item.disabled).map((item) => item.name)
}

export function neighborName(names: string[], current: string, step: number) {
  if (!names.length) return current
  const index = Math.max(0, names.indexOf(current))
  const next = (index + step + names.length * 10) % names.length
  return names[next] ?? current
}
