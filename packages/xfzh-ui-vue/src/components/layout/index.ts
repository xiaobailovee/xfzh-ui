import XfLayout from './Layout.vue'
import XfHeader from './Header.vue'
import XfFooter from './Footer.vue'
import XfContent from './Content.vue'
import XfSider from './Sider.vue'

export { XfLayout, XfHeader, XfFooter, XfContent, XfSider }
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
} from './layout'
export { siderContextKey } from './layout'
export default XfLayout
