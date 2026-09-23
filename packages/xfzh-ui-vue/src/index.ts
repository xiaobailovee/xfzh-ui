import type { App, Plugin } from 'vue'
import { XfConfigProvider } from './components/config-provider'
import { XfButton } from './components/button'
import { XfIcon } from './components/icon'
import { XfLink } from './components/link'
import { XfSwitch } from './components/switch'
import { XfSlider } from './components/slider'
import { XfTitle, XfText, XfParagraph } from './components/typography'
import { XfDivider } from './components/divider'
import { XfSpace } from './components/space'
import { XfRow, XfCol } from './components/grid'
import { XfLayout, XfHeader, XfFooter, XfContent, XfSider } from './components/layout'
import { XfMenu, XfMenuItem, XfSubMenu, XfMenuGroup, XfMenuDivider } from './components/menu'
import { XfNavbar } from './components/navbar'
import { XfBreadcrumb, XfBreadcrumbItem } from './components/breadcrumb'
import { XfTabs, XfTabPane } from './components/tabs'
import { XfTimeline, XfTimelineItem } from './components/timeline'
import { XfModal } from './components/modal'
import { XfAlert } from './components/alert'
import { XfTooltip } from './components/tooltip'
import { XfBackTop } from './components/back-top'
import { XfThemeToggle } from './components/theme-toggle'
import { XfPagination } from './components/pagination'
import { XfTable } from './components/table'
import { message, XfMessage } from './components/message'

import 'xfzh-theme/variables.css'
import 'xfzh-theme/scrollbar.css'
import './styles/index.scss'

const components = [
  XfConfigProvider,
  XfButton,
  XfIcon,
  XfLink,
  XfTitle,
  XfText,
  XfParagraph,
  XfDivider,
  XfSpace,
  XfRow,
  XfCol,
  XfLayout,
  XfHeader,
  XfFooter,
  XfContent,
  XfSider,
  XfMenu,
  XfMenuItem,
  XfSubMenu,
  XfMenuGroup,
  XfMenuDivider,
  XfNavbar,
  XfBreadcrumb,
  XfBreadcrumbItem,
  XfTabs,
  XfTabPane,
  XfTimeline,
  XfTimelineItem,
  XfModal,
  XfAlert,
  XfTooltip,
  XfBackTop,
  XfThemeToggle,
  XfPagination,
  XfTable,
  XfSwitch,
  XfSlider,
]

export const XfzhUI: Plugin = {
  install(app: App) {
    for (const component of components) {
      app.component(component.name!, component)
    }
    app.config.globalProperties.$message = message
  },
}

export {
  XfConfigProvider,
  XfButton,
  XfIcon,
  XfLink,
  XfTitle,
  XfText,
  XfParagraph,
  XfDivider,
  XfSpace,
  XfRow,
  XfCol,
  XfLayout,
  XfHeader,
  XfFooter,
  XfContent,
  XfSider,
  XfMenu,
  XfMenuItem,
  XfSubMenu,
  XfMenuGroup,
  XfMenuDivider,
  XfNavbar,
  XfBreadcrumb,
  XfBreadcrumbItem,
  XfTabs,
  XfTabPane,
  XfTimeline,
  XfTimelineItem,
  XfModal,
  XfAlert,
  XfTooltip,
  XfBackTop,
  XfThemeToggle,
  XfPagination,
  XfTable,
  XfSwitch,
  XfSlider,
  message,
  XfMessage,
}

export default XfzhUI

export type { XfConfig, XfSize, XfThemeMode } from './composables/useConfig'
export type { XfButtonProps, XfButtonType } from './components/button/button'
export type { XfLinkProps, XfLinkUnderline } from './components/link/link'
export type { XfSwitchProps } from './components/switch/switch'
export type { XfSliderMarks, XfSliderProps, XfSliderValue } from './components/slider/slider'
export type {
  XfBreakpoint,
  XfColProps,
  XfColSize,
  XfColSizeObject,
  XfGutter,
  XfResponsive,
  XfRowAlign,
  XfRowGutter,
  XfRowJustify,
  XfRowProps,
} from './components/grid/grid'
export { XF_BREAKPOINT_MIN, XF_BREAKPOINTS } from './components/grid/grid'
export type {
  XfContentProps,
  XfFooterProps,
  XfHeaderProps,
  XfLayoutDirection,
  XfLayoutOverflow,
  XfLayoutProps,
  XfSiderCollapseType,
  XfSiderPlacement,
  XfSiderProps,
  XfSiderTheme,
} from './components/layout/layout'
export type {
  XfMenuClickInfo,
  XfMenuGroupProps,
  XfMenuItemData,
  XfMenuItemProps,
  XfMenuItemType,
  XfMenuMode,
  XfMenuProps,
  XfMenuTheme,
  XfMenuTrigger,
  XfSubMenuProps,
} from './components/menu/menu'
export type { XfNavbarProps } from './components/navbar/navbar'
export type {
  XfBreadcrumbClickInfo,
  XfBreadcrumbItemData,
  XfBreadcrumbItemProps,
  XfBreadcrumbProps,
  XfBreadcrumbTo,
} from './components/breadcrumb/breadcrumb'
export type {
  XfTabItemData,
  XfTabPaneProps,
  XfTabPosition,
  XfTabsEditAction,
  XfTabsProps,
  XfTabsType,
} from './components/tabs/tabs'
export type {
  XfTimelineDirection,
  XfTimelineItemData,
  XfTimelineItemProps,
  XfTimelineMode,
  XfTimelinePlacement,
  XfTimelineProps,
  XfTimelineType,
} from './components/timeline/timeline'
export type {
  XfModalAction,
  XfModalAlign,
  XfModalCloseReason,
  XfModalFooterAlign,
  XfModalProps,
  XfModalSize,
} from './components/modal/modal'
export type { XfAlertType } from './components/alert/alert'
export type { XfMessageOptions, XfMessageType } from './components/message/message'
export type { XfBackTopProps } from './components/back-top/back-top'
export type { XfThemeToggleProps } from './components/theme-toggle/theme-toggle'
export type {
  XfThemeTransition,
  XfThemeTransitionMeta,
  XfThemeTransitionOptions,
} from './composables/theme-transition'
export type { XfPaginationProps } from './components/pagination/pagination'
export type {
  XfTableAction,
  XfTableAlign,
  XfTableColumn,
  XfTableFilterOption,
  XfTableKey,
  XfTablePagination,
  XfTableProps,
  XfTableRow,
  XfTableSortOrder,
  XfTableSortState,
} from './components/table/table'
export { useBreakpoint } from './composables/useBreakpoint'
export { useConfig } from './composables/useConfig'
export { useNamespace } from './composables/useNamespace'
export { useZIndex } from './composables/useZIndex'
export { applyTheme, resolveTheme } from './composables/useTheme'
export {
  XF_THEME_TRANSITION_META,
  XF_THEME_TRANSITIONS,
  currentTheme,
  oppositeTheme,
  themeTransitionKeyframes,
  transitionTheme,
} from './composables/theme-transition'
