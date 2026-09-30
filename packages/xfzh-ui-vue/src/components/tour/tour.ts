export type XfTourPlacement = 'top' | 'bottom' | 'left' | 'right'

export interface XfTourStep {
  /** 目标元素的选择器或元素。不传时卡片在页面居中展示 */
  target?: string | HTMLElement
  title?: string
  description?: string
  /** 卡片相对目标的位置 */
  placement?: XfTourPlacement
}

export interface XfTourProps {
  /** 是否打开，支持 v-model */
  modelValue?: boolean
  steps: XfTourStep[]
  /** 当前步骤下标，支持 v-model:current */
  current?: number
  /** 显示遮罩并挖出目标高亮区 */
  mask?: boolean
  nextText?: string
  prevText?: string
  finishText?: string
  /** 点击空白处关闭 */
  maskClosable?: boolean
}

export interface XfTourRect {
  top: number
  left: number
  width: number
  height: number
}

export function resolveTarget(target?: string | HTMLElement): HTMLElement | null {
  if (!target) return null
  if (typeof target === 'string') {
    return document.querySelector<HTMLElement>(target)
  }
  return target
}

/** 按 placement 计算卡片的 fixed 定位坐标（含 12px 间距），并夹在视口内 */
export function placeCard(rect: XfTourRect, placement: XfTourPlacement, cardW: number, cardH: number) {
  const gap = 12
  let top = 0
  let left = 0
  if (placement === 'top') {
    top = rect.top - cardH - gap
    left = rect.left + rect.width / 2 - cardW / 2
  } else if (placement === 'left') {
    top = rect.top + rect.height / 2 - cardH / 2
    left = rect.left - cardW - gap
  } else if (placement === 'right') {
    top = rect.top + rect.height / 2 - cardH / 2
    left = rect.left + rect.width + gap
  } else {
    top = rect.top + rect.height + gap
    left = rect.left + rect.width / 2 - cardW / 2
  }
  top = Math.max(12, Math.min(top, window.innerHeight - cardH - 12))
  left = Math.max(12, Math.min(left, window.innerWidth - cardW - 12))
  return { top, left }
}
