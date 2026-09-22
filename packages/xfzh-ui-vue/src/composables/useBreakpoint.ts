import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import { XF_BREAKPOINT_MIN, XF_BREAKPOINTS, type XfBreakpoint } from '../components/grid/grid'

const current = ref<XfBreakpoint>('xs')
let subscribers = 0
let media: MediaQueryList[] = []

function readMin(breakpoint: XfBreakpoint) {
  if (breakpoint === 'xs') return 0
  if (typeof window === 'undefined') return XF_BREAKPOINT_MIN[breakpoint]
  const raw = getComputedStyle(document.documentElement).getPropertyValue(`--xf-screen-${breakpoint}`).trim()
  const value = Number.parseFloat(raw)
  return Number.isFinite(value) ? value : XF_BREAKPOINT_MIN[breakpoint]
}

function update() {
  if (typeof window === 'undefined') return
  const width = window.innerWidth
  let next: XfBreakpoint = 'xs'
  for (const breakpoint of XF_BREAKPOINTS) {
    if (width >= readMin(breakpoint)) next = breakpoint
  }
  current.value = next
}

function bind() {
  if (typeof window === 'undefined') return
  update()
  if (typeof window.matchMedia !== 'function') return
  media = XF_BREAKPOINTS.filter((breakpoint) => breakpoint !== 'xs').map((breakpoint) => {
    const query = window.matchMedia(`(min-width: ${readMin(breakpoint)}px)`)
    query.addEventListener('change', update)
    return query
  })
}

function unbind() {
  for (const query of media) query.removeEventListener('change', update)
  media = []
}

export function useBreakpoint(): Ref<XfBreakpoint> {
  onMounted(() => {
    subscribers += 1
    if (subscribers === 1) bind()
    else update()
  })

  onBeforeUnmount(() => {
    subscribers = Math.max(0, subscribers - 1)
    if (subscribers === 0) unbind()
  })

  return current
}
