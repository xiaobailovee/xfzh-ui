export interface XfBackTopProps {
  /** 滚动超过该高度后显示，单位 px */
  visibilityHeight?: number
  /** 滚动容器，CSS 选择器或元素。默认监听 window */
  target?: string | HTMLElement
  /** 距离页面右边缘 */
  right?: number
  /** 距离页面底边缘 */
  bottom?: number
}
