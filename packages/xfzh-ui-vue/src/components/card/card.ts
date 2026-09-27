import type { CSSProperties } from 'vue'

export type XfCardShadow = 'always' | 'hover' | 'never'

export interface XfCardProps {
  header?: string
  shadow?: XfCardShadow
  bordered?: boolean
  bodyStyle?: CSSProperties
}
