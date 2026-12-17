export interface XfInfiniteScrollProps {
  /** 正在加载，底部显示加载中并阻止重复触发 */
  loading?: boolean
  /** 已加载全部，显示结束文案 */
  finished?: boolean
  /** 距离底部多少像素触发加载 */
  threshold?: number
  /** 加载失败提示，显示后点击可重试 */
  error?: string
  /** 滚动容器高度，默认 100% */
  height?: number | string
  /** 加载中文案 */
  loadingText?: string
  /** 加载完成文案 */
  finishedText?: string
  /** 错误文案 */
  errorText?: string
  /** 自定义滚动容器选择器或元素，不传默认监听自身 */
  target?: string | HTMLElement
}

/**
 * 判断容器是否接近底部：scrollTop + clientHeight >= scrollHeight - threshold
 */
export function isNearBottom(
  el: { scrollTop: number; clientHeight: number; scrollHeight: number },
  threshold: number,
): boolean {
  if (el.scrollHeight <= el.clientHeight) return false
  return el.scrollTop + el.clientHeight >= el.scrollHeight - threshold
}

export function toCssHeight(value: number | string | undefined, fallback = '100%'): string {
  if (value == null || value === '') return fallback
  return typeof value === 'number' ? `${value}px` : String(value)
}
