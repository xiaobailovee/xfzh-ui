<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'

defineOptions({ name: 'XfTooltip' })

const props = withDefaults(
  defineProps<{
    content?: string
    placement?: 'top' | 'bottom' | 'left' | 'right'
    disabled?: boolean
    delay?: number
  }>(),
  {
    placement: 'top',
    delay: 80,
  },
)

const ns = useNamespace('tooltip')
const { next } = useZIndex()
const visible = ref(false)
const triggerRef = ref<HTMLElement | null>(null)
const popperRef = ref<HTMLElement | null>(null)
const pos = ref({ top: '0px', left: '0px', zIndex: 0 })
let timer: number | undefined

function place() {
  const trigger = triggerRef.value
  const popper = popperRef.value
  if (!trigger || !popper) return
  const t = trigger.getBoundingClientRect()
  const p = popper.getBoundingClientRect()
  const gap = 8
  let top = 0
  let left = 0
  if (props.placement === 'bottom') {
    top = t.bottom + gap
    left = t.left + t.width / 2 - p.width / 2
  } else if (props.placement === 'left') {
    top = t.top + t.height / 2 - p.height / 2
    left = t.left - p.width - gap
  } else if (props.placement === 'right') {
    top = t.top + t.height / 2 - p.height / 2
    left = t.right + gap
  } else {
    top = t.top - p.height - gap
    left = t.left + t.width / 2 - p.width / 2
  }
  pos.value = {
    top: `${Math.max(8, top + window.scrollY)}px`,
    left: `${Math.max(8, left + window.scrollX)}px`,
    zIndex: next(),
  }
}

function show() {
  if (props.disabled) return
  window.clearTimeout(timer)
  timer = window.setTimeout(async () => {
    visible.value = true
    await nextTick()
    place()
  }, props.delay)
}

function hide() {
  window.clearTimeout(timer)
  visible.value = false
}

onBeforeUnmount(() => window.clearTimeout(timer))

const popperStyle = computed(() => ({
  top: pos.value.top,
  left: pos.value.left,
  zIndex: pos.value.zIndex,
}))
</script>

<template>
  <span
    ref="triggerRef"
    :class="ns.b()"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
  >
    <slot />
    <Teleport to="body">
      <div
        v-if="visible"
        ref="popperRef"
        :class="[ns.e('popper'), ns.m(placement)]"
        role="tooltip"
        :style="popperStyle"
      >
        <slot name="content">{{ content }}</slot>
      </div>
    </Teleport>
  </span>
</template>
