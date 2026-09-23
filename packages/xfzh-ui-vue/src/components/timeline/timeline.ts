import type { XfSize } from '../../composables/useConfig'

export type XfTimelineMode = 'left' | 'right' | 'alternate'
export type XfTimelineDirection = 'vertical' | 'horizontal'
export type XfTimelineType = 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type XfTimelinePlacement = 'top' | 'bottom'

export interface XfTimelineItemData {
  key?: string
  time?: string
  title?: string
  content?: string
  type?: XfTimelineType
  color?: string
  icon?: string
  hollow?: boolean
  placement?: XfTimelinePlacement
}

export interface XfTimelineProps {
  mode?: XfTimelineMode
  direction?: XfTimelineDirection
  reverse?: boolean
  pending?: boolean | string
  size?: XfSize
  items?: XfTimelineItemData[]
}

export interface XfTimelineItemProps {
  time?: string
  title?: string
  type?: XfTimelineType
  color?: string
  icon?: string
  hollow?: boolean
  placement?: XfTimelinePlacement
  pending?: boolean
}
