import { nextTick } from 'vue'
import { applyTheme, resolveTheme, syncDocumentTheme } from './useTheme'
import type { XfThemeMode } from './useConfig'

export type XfResolvedTheme = 'light' | 'dark'

export type XfThemeTransition =
  | 'circle-click'
  | 'circle-center'
  | 'wipe-up'
  | 'wipe-down'
  | 'wipe-left'
  | 'wipe-right'
  | 'wipe-diagonal'
  | 'wipe-diagonal-tr'
  | 'wipe-diagonal-bl'
  | 'wipe-diagonal-br'
  | 'grid'
  | 'pinwheel'
  | 'doors'
  | 'doors-y'
  | 'diamond'
  | 'rect'
  | 'cross'
  | 'blinds'
  | 'sweep'
  | 'corners'
  | 'vortex'
  | 'fade'
  | 'none'

export interface XfThemeTransitionMeta {
  mode: XfThemeTransition
  label: string
  desc: string
}

export const XF_THEME_TRANSITION_META: XfThemeTransitionMeta[] = [
  { mode: 'circle-click', label: '点击处扩散', desc: '以鼠标点击位置为圆心，新主题向外铺开' },
  { mode: 'circle-center', label: '屏幕中心扩散', desc: '以屏幕中心为圆心，新主题向外铺开' },
  { mode: 'wipe-down', label: '上 → 下', desc: '新主题从屏幕上方擦到下方' },
  { mode: 'wipe-up', label: '下 → 上', desc: '新主题从屏幕下方擦到上方' },
  { mode: 'wipe-right', label: '左 → 右', desc: '新主题从屏幕左侧擦到右侧' },
  { mode: 'wipe-left', label: '右 → 左', desc: '新主题从屏幕右侧擦到左侧' },
  { mode: 'wipe-diagonal', label: '左上 → 右下', desc: '从左上角斜向右下铺开' },
  { mode: 'wipe-diagonal-tr', label: '右上 → 左下', desc: '从右上角斜向左下铺开' },
  { mode: 'wipe-diagonal-bl', label: '左下 → 右上', desc: '从左下角斜向右上铺开' },
  { mode: 'wipe-diagonal-br', label: '右下 → 左上', desc: '从右下角斜向左上铺开' },
  { mode: 'grid', label: '栅格', desc: '整屏点阵同时放大，直至铺满' },
  { mode: 'pinwheel', label: '风车', desc: '屏幕中心四片扇叶同时旋开' },
  { mode: 'doors', label: '双开门', desc: '从屏幕中缝向左右拉开' },
  { mode: 'doors-y', label: '上下对开', desc: '从屏幕中线向上下拉开' },
  { mode: 'diamond', label: '菱形展开', desc: '中心菱形放大至铺满全屏' },
  { mode: 'rect', label: '矩形展开', desc: '中心矩形放大至铺满全屏' },
  { mode: 'cross', label: '十字展开', desc: '十字从中心向四周撑满' },
  { mode: 'blinds', label: '百叶窗', desc: '水平叶片逐条展开铺满' },
  { mode: 'sweep', label: '扇形扫描', desc: '从 12 点方向顺时针扫过全屏' },
  { mode: 'corners', label: '四角扩散', desc: '四个角同时向外扩散并汇合' },
  { mode: 'vortex', label: '旋涡', desc: '中心圆形扩散，并带旋转' },
  { mode: 'fade', label: '整屏淡入', desc: '旧主题淡出，新主题整屏淡入' },
  { mode: 'none', label: '无过渡', desc: '立即切换，不播放过渡' },
]

export const XF_THEME_TRANSITIONS: XfThemeTransition[] = XF_THEME_TRANSITION_META.map((item) => item.mode)

const BLINDS_FROM =
  'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%, 0% 10%, 100% 10%, 100% 10%, 0% 10%, 0% 20%, 100% 20%, 100% 20%, 0% 20%, 0% 30%, 100% 30%, 100% 30%, 0% 30%, 0% 40%, 100% 40%, 100% 40%, 0% 40%, 0% 50%, 100% 50%, 100% 50%, 0% 50%, 0% 60%, 100% 60%, 100% 60%, 0% 60%, 0% 70%, 100% 70%, 100% 70%, 0% 70%, 0% 80%, 100% 80%, 100% 80%, 0% 80%, 0% 90%, 100% 90%, 100% 90%, 0% 90%)'

const BLINDS_TO =
  'polygon(0% 0%, 100% 0%, 100% 10%, 0% 10%, 0% 10%, 100% 10%, 100% 20%, 0% 20%, 0% 20%, 100% 20%, 100% 30%, 0% 30%, 0% 30%, 100% 30%, 100% 40%, 0% 40%, 0% 40%, 100% 40%, 100% 50%, 0% 50%, 0% 50%, 100% 50%, 100% 60%, 0% 60%, 0% 60%, 100% 60%, 100% 70%, 0% 70%, 0% 70%, 100% 70%, 100% 80%, 0% 80%, 0% 80%, 100% 80%, 100% 90%, 0% 90%, 0% 90%, 100% 90%, 100% 100%, 0% 100%)'

const CENTER_ORIGIN_MODES = new Set<XfThemeTransition>([
  'circle-center',
  'grid',
  'pinwheel',
  'doors',
  'doors-y',
  'diamond',
  'rect',
  'cross',
  'blinds',
  'sweep',
  'corners',
  'vortex',
])

export interface XfThemeTransitionOptions {
  mode?: XfThemeTransition
  duration?: number
  origin?: { x: number; y: number }
  update?: () => void | Promise<void>
}

type ViewTransitionLike = {
  ready: Promise<void>
  finished: Promise<void>
  skipTransition: () => void
}

const DEFAULT_DURATION = 2000
const EASING = 'cubic-bezier(0.4, 0, 0.2, 1)'
const VAR_X = '--xf-theme-x'
const VAR_Y = '--xf-theme-y'
const VAR_R = '--xf-theme-r'
const VAR_DURATION = '--xf-theme-duration'
const VAR_EASING = '--xf-theme-easing'

let running: ViewTransitionLike | undefined

export function currentTheme(): XfResolvedTheme {
  return syncDocumentTheme()
}

export function oppositeTheme(theme: XfResolvedTheme = currentTheme()): XfResolvedTheme {
  return theme === 'dark' ? 'light' : 'dark'
}

export function themeCircleRadius(
  origin: { x: number; y: number },
  viewport: { width: number; height: number },
) {
  return Math.hypot(
    Math.max(origin.x, viewport.width - origin.x),
    Math.max(origin.y, viewport.height - origin.y),
  )
}

export function themeTransitionKeyframes(
  mode: XfThemeTransition,
  origin: { x: number; y: number },
  viewport: { width: number; height: number },
): Keyframe[] | null {
  const { x, y } = origin
  const radius = themeCircleRadius(origin, viewport)

  switch (mode) {
    case 'circle-click':
    case 'circle-center':
      return [
        { clipPath: `circle(0px at ${x}px ${y}px)` },
        { clipPath: `circle(${radius}px at ${x}px ${y}px)` },
      ]
    case 'wipe-down':
      return [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }]
    case 'wipe-up':
      return [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }]
    case 'wipe-right':
      return [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }]
    case 'wipe-left':
      return [{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0)' }]
    case 'wipe-diagonal':
      return [
        { clipPath: 'polygon(0 0, 0 0, 0 0)' },
        { clipPath: 'polygon(0 0, 220% 0, 0 220%)' },
      ]
    case 'wipe-diagonal-tr':
      return [
        { clipPath: 'polygon(100% 0, 100% 0, 100% 0)' },
        { clipPath: 'polygon(100% 0, -120% 0, 100% 220%)' },
      ]
    case 'wipe-diagonal-bl':
      return [
        { clipPath: 'polygon(0 100%, 0 100%, 0 100%)' },
        { clipPath: 'polygon(0 100%, 0 -120%, 220% 100%)' },
      ]
    case 'wipe-diagonal-br':
      return [
        { clipPath: 'polygon(100% 100%, 100% 100%, 100% 100%)' },
        { clipPath: 'polygon(100% 100%, -120% 100%, 100% -120%)' },
      ]
    case 'doors':
      return [{ clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0)' }]
    case 'doors-y':
      return [{ clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0)' }]
    case 'diamond':
      return [
        { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)' },
        { clipPath: 'polygon(50% -80%, 180% 50%, 50% 180%, -80% 50%)' },
      ]
    case 'rect':
      return [{ clipPath: 'inset(50%)' }, { clipPath: 'inset(0)' }]
    case 'cross':
      return [
        {
          clipPath:
            'polygon(49.5% 0, 50.5% 0, 50.5% 49.5%, 100% 49.5%, 100% 50.5%, 50.5% 50.5%, 50.5% 100%, 49.5% 100%, 49.5% 50.5%, 0 50.5%, 0 49.5%, 49.5% 49.5%)',
        },
        {
          clipPath:
            'polygon(0 0, 100% 0, 100% 0, 100% 0, 100% 100%, 100% 100%, 100% 100%, 0 100%, 0 100%, 0 100%, 0 0, 0 0)',
        },
      ]
    case 'blinds':
      return [{ clipPath: BLINDS_FROM }, { clipPath: BLINDS_TO }]
    case 'vortex':
      return [
        { clipPath: `circle(0px at ${x}px ${y}px)`, transform: 'rotate(-90deg)' },
        { clipPath: `circle(${radius}px at ${x}px ${y}px)`, transform: 'rotate(0deg)' },
      ]
    case 'fade':
      return [{ opacity: 0 }, { opacity: 1 }]
    default:
      return null
  }
}

function prefersReducedMotion() {
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
}

function canViewTransition() {
  return typeof document.startViewTransition === 'function'
}

function resolveOrigin(
  mode: XfThemeTransition,
  origin?: { x: number; y: number },
): { x: number; y: number } {
  const center = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
  if (CENTER_ORIGIN_MODES.has(mode)) return center
  return origin ?? center
}

function prepareTransitionStyle(
  root: HTMLElement,
  mode: XfThemeTransition,
  origin: { x: number; y: number },
  duration: number,
) {
  const radius = themeCircleRadius(origin, {
    width: window.innerWidth,
    height: window.innerHeight,
  })
  root.style.setProperty(VAR_X, `${origin.x}px`)
  root.style.setProperty(VAR_Y, `${origin.y}px`)
  root.style.setProperty(VAR_R, `${radius}px`)
  root.style.setProperty(VAR_DURATION, `${duration}ms`)
  root.style.setProperty(VAR_EASING, EASING)
  root.classList.add('xf-theme-transitioning')
  root.setAttribute('data-xf-theme-transition', mode)
}

function clearTransitionStyle(root: HTMLElement) {
  root.classList.remove('xf-theme-transitioning')
  root.removeAttribute('data-xf-theme-transition')
  root.style.removeProperty(VAR_X)
  root.style.removeProperty(VAR_Y)
  root.style.removeProperty(VAR_R)
  root.style.removeProperty(VAR_DURATION)
  root.style.removeProperty(VAR_EASING)
}

export async function transitionTheme(
  theme: XfThemeMode,
  options: XfThemeTransitionOptions = {},
): Promise<XfResolvedTheme> {
  const resolved = resolveTheme(theme)
  const mode = options.mode ?? 'fade'
  const duration = options.duration ?? DEFAULT_DURATION

  const apply = async () => {
    applyTheme(theme)
    await options.update?.()
    await nextTick()
  }

  if (
    typeof document === 'undefined' ||
    mode === 'none' ||
    duration <= 0 ||
    !canViewTransition() ||
    prefersReducedMotion()
  ) {
    await apply()
    return resolved
  }

  const origin = resolveOrigin(mode, options.origin)
  const root = document.documentElement
  running?.skipTransition()
  prepareTransitionStyle(root, mode, origin, duration)

  let vt: ViewTransitionLike | undefined
  try {
    vt = document.startViewTransition(apply) as ViewTransitionLike
    running = vt
    await vt.finished
  } catch {
    await apply()
  } finally {
    if (vt && running === vt) running = undefined
    clearTransitionStyle(root)
  }

  return resolved
}
