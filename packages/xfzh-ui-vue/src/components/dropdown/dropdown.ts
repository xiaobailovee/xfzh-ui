export type XfDropdownTrigger = 'hover' | 'click' | 'contextmenu'
export type XfDropdownPlacement = 'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end'
export type XfDropdownItemType = 'item' | 'group' | 'divider'

export interface XfDropdownItemData {
  key?: string
  label?: string
  icon?: string
  disabled?: boolean
  divided?: boolean
  danger?: boolean
  type?: XfDropdownItemType
  children?: XfDropdownItemData[]
}

export interface XfDropdownProps {
  trigger?: XfDropdownTrigger
  placement?: XfDropdownPlacement
  disabled?: boolean
  hideOnClick?: boolean
  items?: XfDropdownItemData[]
}

export interface XfDropdownItemProps {
  command?: string | number
  disabled?: boolean
  divided?: boolean
  danger?: boolean
  icon?: string
}

export interface XfDropdownMenuProps {
  items?: XfDropdownItemData[]
}

export function placeDropdown(
  trigger: DOMRect,
  menu: DOMRect,
  placement: XfDropdownPlacement,
  gap = 6,
) {
  const scrollX = window.scrollX
  const scrollY = window.scrollY
  let top = trigger.bottom + gap
  let left = trigger.left

  if (placement.startsWith('top')) top = trigger.top - menu.height - gap
  if (placement.endsWith('end')) left = trigger.right - menu.width
  else if (!placement.endsWith('start') && !placement.includes('-')) {
    left = trigger.left + trigger.width / 2 - menu.width / 2
  }

  return {
    top: `${Math.max(8, top + scrollY)}px`,
    left: `${Math.max(8, left + scrollX)}px`,
  }
}
