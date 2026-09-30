import type { InjectionKey } from 'vue'

export type XfCarouselArrow = 'hover' | 'always' | 'never'

export type XfCarouselEffect = 'slide' | 'fade' | 'cover' | 'card'

export type XfCarouselIndicatorShape = 'bar' | 'dot' | 'number' | 'none'

export interface XfCarouselInject {
  register: () => number
  current: () => number
  count: () => number
  setActive: (index: number) => void
  effect: () => XfCarouselEffect
  radius: () => number
}

export const CAROUSEL_KEY: InjectionKey<XfCarouselInject> = Symbol('XfCarousel')

export interface XfCarouselProps {
  /** 高度。数字按像素计算 */
  height?: string | number
  /** 切换效果：slide 滑动、fade 淡入淡出、cover 画廊聚焦、card 3D 卡片旋转 */
  effect?: XfCarouselEffect
  /** 自动轮播 */
  autoplay?: boolean
  /** 自动轮播的间隔毫秒数 */
  interval?: number
  /** 循环播放 */
  loop?: boolean
  /** 无缝衔接：幻灯片克隆首尾，滑出边缘后瞬时归位。仅 slide 效果且 loop 时生效 */
  seamless?: boolean
  /** 切换箭头的显示时机 */
  arrow?: XfCarouselArrow
  /** 指示器形状 */
  indicatorShape?: XfCarouselIndicatorShape
  /** 指示器的触发方式 */
  trigger?: 'click' | 'hover'
  /** 当前激活的幻灯片下标，支持 v-model:activeIndex */
  activeIndex?: number
}

export function toCssHeight(value?: string | number): string | undefined {
  if (value == null || value === '') return undefined
  return typeof value === 'number' ? `${value}px` : value
}

/** card 效果里幻灯片宽度占容器的比例 */
export const CARD_ITEM_RATIO = 0.62
