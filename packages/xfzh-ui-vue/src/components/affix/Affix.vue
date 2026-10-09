<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type CSSProperties } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import {
  resolveAffixTarget,
  toOffsetPx,
  viewportRect,
  type XfAffixProps,
} from './affix'

defineOptions({ name: 'XfAffix' })

const props = withDefaults(defineProps<XfAffixProps>(), {
  disabled: false,
})

const emit = defineEmits<{
  change: [fixed: boolean]
  scroll: [payload: { scrollTop: number; fixed: boolean }]
}>()

const ns = useNamespace('affix')
const zIndexApi = useZIndex()
const rootRef = ref<HTMLElement | null>(null)
const placeholderRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const fixed = ref(false)
const mode = ref<'top' | 'bottom' | null>(null)
const size = ref({ width: 0, height: 0 })
const position = ref({ top: 0, left: 0, width: 0 })
const fallbackZ = zIndexApi.next()
let container: HTMLElement | Window | null = null

const offsetTop = computed(() => toOffsetPx(props.offsetTop))
const offsetBottom = computed(() => toOffsetPx(props.offsetBottom))
const usesWindow = computed(() => !props.target)

function currentScroll() {
  const el = container
  if (!el || el === window) return window.scrollY || document.documentElement.scrollTop
  return (el as HTMLElement).scrollTop
}

function update() {
  const root = placeholderRef.value ?? rootRef.value
  if (!root || props.disabled) {
    if (fixed.value) {
      fixed.value = false
      mode.value = null
      emit('change', false)
    }
    return
  }
  const target = container ?? window
  const rootRect = root.getBoundingClientRect()
  const view = viewportRect(target)
  const width = rootRect.width
  const height = contentRef.value?.offsetHeight ?? rootRect.height
  size.value = { width, height }

  let nextFixed = false
  let nextMode: 'top' | 'bottom' | null = null
  let top = 0
  const left = rootRect.left

  if (offsetBottom.value != null && offsetTop.value == null) {
    const boundary = view.bottom - offsetBottom.value
    if (rootRect.bottom > boundary) {
      nextFixed = true
      nextMode = 'bottom'
      top = boundary - height
    }
  } else {
    const offset = offsetTop.value ?? 0
    const boundary = view.top + offset
    if (rootRect.top <= boundary) {
      nextFixed = true
      nextMode = 'top'
      top = boundary
    }
  }

  if (nextFixed) {
    if (target === window) {
      position.value = { top, left, width }
    } else {
      const scroller = target as HTMLElement
      const localTop = Math.min(Math.max(top, view.top), view.bottom - height)
      position.value = {
        top: localTop - view.top + scroller.scrollTop,
        left: left - view.left + scroller.scrollLeft,
        width,
      }
    }
  }

  if (nextFixed !== fixed.value) {
    fixed.value = nextFixed
    mode.value = nextMode
    emit('change', nextFixed)
  } else {
    mode.value = nextMode
  }

  emit('scroll', { scrollTop: currentScroll(), fixed: fixed.value })
}

function onScroll() {
  update()
}

function unbind() {
  if (container && container !== window) container.removeEventListener('scroll', onScroll)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  container = null
}

function bind() {
  unbind()
  container = resolveAffixTarget(props.target)
  if (container !== window) container.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  nextTick(update)
}

onMounted(bind)
watch(
  () => [props.target, props.offsetTop, props.offsetBottom, props.disabled],
  () => {
    bind()
  },
)
onBeforeUnmount(unbind)

const placeholderStyle = computed(() =>
  fixed.value ? { width: `${size.value.width}px`, height: `${size.value.height}px` } : undefined,
)

const contentStyle = computed<CSSProperties | undefined>(() => {
  if (!fixed.value) return undefined
  return {
    position: usesWindow.value || container === window ? 'fixed' : 'absolute',
    top: `${position.value.top}px`,
    left: `${position.value.left}px`,
    width: `${position.value.width}px`,
    zIndex: props.zIndex ?? fallbackZ,
  }
})

const classes = computed(() => [ns.b(), ns.is('fixed', fixed.value), ns.is('top', mode.value === 'top'), ns.is('bottom', mode.value === 'bottom')])
</script>

<template>
  <div ref="rootRef" :class="classes">
    <div ref="placeholderRef" :class="ns.e('placeholder')" :style="placeholderStyle">
      <div ref="contentRef" :class="ns.e('content')" :style="contentStyle">
        <slot :fixed="fixed" />
      </div>
    </div>
  </div>
</template>
