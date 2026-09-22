import type { ComputedRef, InjectionKey, Ref } from 'vue'

export type XfMenuMode = 'vertical' | 'horizontal' | 'inline'
export type XfMenuTheme = 'light' | 'dark'
export type XfMenuTrigger = 'hover' | 'click'
export type XfMenuItemType = 'item' | 'submenu' | 'group' | 'divider'

export interface XfMenuItemData {
  key: string
  label?: string
  icon?: string
  disabled?: boolean
  danger?: boolean
  href?: string
  target?: string
  title?: string
  type?: XfMenuItemType
  children?: XfMenuItemData[]
}

export interface XfMenuProps {
  mode?: XfMenuMode
  theme?: XfMenuTheme
  collapse?: boolean
  selectedKeys?: string[]
  defaultSelectedKeys?: string[]
  openKeys?: string[]
  defaultOpenKeys?: string[]
  accordion?: boolean
  multiple?: boolean
  selectable?: boolean
  trigger?: XfMenuTrigger
  indent?: number
  items?: XfMenuItemData[]
  tag?: string
  backgroundColor?: string
  submenuColor?: string
  itemColor?: string
  hoverBackgroundColor?: string
  hoverTextColor?: string
  activeBackgroundColor?: string
  activeTextColor?: string
}

export interface XfMenuItemProps {
  index: string
  icon?: string
  disabled?: boolean
  danger?: boolean
  href?: string
  target?: string
  title?: string
}

export interface XfSubMenuProps {
  index: string
  icon?: string
  disabled?: boolean
  title?: string
}

export interface XfMenuGroupProps {
  title?: string
}

export interface XfMenuClickInfo {
  index: string
  path: string[]
  event: Event
}

export interface XfMenuContext {
  mode: ComputedRef<XfMenuMode>
  theme: ComputedRef<XfMenuTheme>
  collapse: ComputedRef<boolean>
  selectedKeys: ComputedRef<string[]>
  openKeys: ComputedRef<string[]>
  accordion: ComputedRef<boolean>
  multiple: ComputedRef<boolean>
  selectable: ComputedRef<boolean>
  trigger: ComputedRef<XfMenuTrigger>
  indent: ComputedRef<number>
  popup: ComputedRef<boolean>
  select: (index: string, event: Event) => void
  toggleOpen: (index: string) => void
  setOpen: (index: string, open: boolean) => void
  isSelected: (index: string) => boolean
  isOpen: (index: string) => boolean
  registerParent: (index: string, parent: string | null) => void
  pathOf: (index: string) => string[]
  colors: ComputedRef<Record<string, string>>
}

export const menuContextKey: InjectionKey<XfMenuContext> = Symbol('xf-menu')
export const menuParentKey: InjectionKey<Ref<string | null>> = Symbol('xf-menu-parent')
export const menuLevelKey: InjectionKey<ComputedRef<number>> = Symbol('xf-menu-level')

export function hasChildren(item: XfMenuItemData): boolean {
  return Boolean(item.children?.length) && item.type !== 'item' && item.type !== 'group'
}

export function isGroup(item: XfMenuItemData): boolean {
  return item.type === 'group'
}

export function isDivider(item: XfMenuItemData): boolean {
  return item.type === 'divider'
}
